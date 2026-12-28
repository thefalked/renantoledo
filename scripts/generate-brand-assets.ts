import { mkdtemp, mkdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import sharp from "sharp";

const LOGO_SOURCE = "imgs/logo.jpeg";
const LOGO_PUBLIC = "public/photos/renan-logo.png";
const MARK_PUBLIC = "public/photos/renan-mark.png";
const OG_OUTPUT = "public/og-card-v2.jpg";
const SURFACE = { r: 13, g: 22, b: 18, alpha: 1 };
const ACCENT = "#c6a56a";
const OG_WIDTH = 1200;
const OG_HEIGHT = 630;
const PLACEHOLDER_WIDTH = 900;
const PLACEHOLDER_HEIGHT = 1120;
const FAVICON_SIZES = [16, 32, 180, 192, 512] as const;
const LOCKUP_PAD = 28;
const FONT_CSS =
  "https://fonts.googleapis.com/css2?family=Bodoni+Moda+SC:wght@400;500;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap";
const CHROME_CANDIDATES = [
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
];

type Bounds = {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
};

type CdpMessage = {
  id?: number;
  method?: string;
  result?: unknown;
  error?: { message: string };
};

type CdpClient = {
  send: (method: string, params?: Record<string, unknown>) => Promise<unknown>;
  waitFor: (method: string) => Promise<void>;
  close: () => void;
};

function paperLead(r: number, g: number): number {
  return g - r;
}

function logoAlpha(r: number, g: number, b: number): number {
  const lead = paperLead(r, g);
  if (lead >= 4) {
    return 0;
  }
  if (lead >= 0) {
    return Math.round(((4 - lead) / 4) * 200);
  }
  if (g > r && g > b && g - b < 18 && lead >= 2) {
    return 40;
  }
  return 255;
}

async function loadSourceRaw() {
  return sharp(LOGO_SOURCE).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
}

function findLogoBounds(data: Buffer, width: number, height: number): Bounds {
  let minX = width;
  let minY = height;
  let maxX = 0;
  let maxY = 0;

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const i = (y * width + x) * 4;
      if (logoAlpha(data[i]!, data[i + 1]!, data[i + 2]!) < 90) {
        continue;
      }
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    }
  }

  return {
    minX: Math.max(0, minX - LOCKUP_PAD),
    minY: Math.max(0, minY - LOCKUP_PAD),
    maxX: Math.min(width - 1, maxX + LOCKUP_PAD),
    maxY: Math.min(height - 1, maxY + LOCKUP_PAD),
  };
}

function applyLogoMask(data: Buffer): Buffer {
  const out = Buffer.from(data);
  for (let i = 0; i < out.length; i += 4) {
    const r = out[i]!;
    const g = out[i + 1]!;
    const b = out[i + 2]!;
    let alpha = logoAlpha(r, g, b);
    if (g > r + 1) {
      alpha = Math.min(alpha, 24);
    }
    out[i + 3] = alpha;
  }
  return out;
}

async function cropTransparentLogo(): Promise<{
  lockup: Buffer;
  mark: Buffer;
  cleanedPhoto: Buffer;
}> {
  const { data, info } = await loadSourceRaw();
  const bounds = findLogoBounds(data, info.width, info.height);
  const masked = applyLogoMask(data);
  const width = bounds.maxX - bounds.minX + 1;
  const height = bounds.maxY - bounds.minY + 1;

  const lockup = await sharp(masked, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .extract({ left: bounds.minX, top: bounds.minY, width, height })
    .png()
    .toBuffer();

  const mark = await sharp(LOGO_SOURCE)
    .extract({
      left: 448,
      top: 182,
      width: 180,
      height: 222,
    })
    .resize(512, 512, {
      fit: "contain",
      background: SURFACE,
    })
    .png()
    .toBuffer();

  const cleanedPhoto = await sharp(LOGO_SOURCE)
    .median(1)
    .modulate({ brightness: 1.02, saturation: 0.96 })
    .jpeg({ quality: 92, mozjpeg: true, chromaSubsampling: "4:4:4" })
    .toBuffer();

  return { lockup, mark, cleanedPhoto };
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function cardDocument(title: string, css: string, body: string): string {
  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <title>${escapeHtml(title)}</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="${FONT_CSS}" rel="stylesheet" />
    <style>
      * { box-sizing: border-box; margin: 0; padding: 0; }
      html, body { overflow: hidden; background: #0d1612; }
      ${css}
    </style>
  </head>
  <body>${body}</body>
</html>`;
}

function ogCardHtml(): string {
  return cardDocument(
    "Open Graph card",
    `
      html, body, .card { width: ${OG_WIDTH}px; height: ${OG_HEIGHT}px; }
      .card {
        position: relative;
        background: #0d1612 url("/og-bg.jpg") center / cover no-repeat;
      }
      .wash, .scrim { position: absolute; inset: 0; }
      .wash {
        background: radial-gradient(ellipse 58% 58% at 72% 18%, rgb(198 165 106 / 0.22), transparent 62%);
      }
      .scrim {
        background: linear-gradient(to bottom, rgb(13 22 18 / 0.08), rgb(13 22 18 / 0.28) 55%, rgb(13 22 18 / 0.72));
      }
      .copy { position: absolute; left: 64px; bottom: 36px; }
      .oab {
        color: ${ACCENT};
        font-family: "Bodoni Moda SC", ui-serif, Georgia, serif;
        font-size: 28px;
        font-weight: 500;
        letter-spacing: 4px;
        line-height: 1;
      }
      .city {
        margin-top: 16px;
        color: #f4efe4;
        font-family: "Bodoni Moda SC", ui-serif, Georgia, serif;
        font-size: 22px;
        font-weight: 400;
        line-height: 1;
      }
    `,
    `<div class="card">
      <div class="wash"></div>
      <div class="scrim"></div>
      <div class="copy">
        <div class="oab">OAB/MS 23.015</div>
        <div class="city">Nova Andradina</div>
      </div>
    </div>`,
  );
}

function placeholderHtml(label: string): string {
  return cardDocument(
    "Portrait placeholder",
    `
      html, body, .card { width: ${PLACEHOLDER_WIDTH}px; height: ${PLACEHOLDER_HEIGHT}px; }
      .card {
        position: relative;
        background: #0d1612;
      }
      .frame {
        position: absolute;
        inset: 36px;
        border: 1px solid rgb(198 165 106 / 0.35);
      }
      .stack {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding-bottom: 48px;
      }
      .mark {
        display: grid;
        place-items: center;
        width: 240px;
        height: 240px;
        border-radius: 8px;
        background: ${ACCENT};
        color: #1a140c;
        font-family: "Bodoni Moda SC", ui-serif, Georgia, serif;
        font-size: 92px;
        font-weight: 700;
        line-height: 1;
      }
      .label {
        margin-top: 48px;
        color: #f4efe4;
        font-family: "Bodoni Moda SC", ui-serif, Georgia, serif;
        font-size: 42px;
        font-weight: 500;
        line-height: 1;
      }
      .role {
        margin-top: 18px;
        color: ${ACCENT};
        font-family: "IBM Plex Sans", ui-sans-serif, system-ui, sans-serif;
        font-size: 22px;
        font-weight: 500;
        letter-spacing: 3px;
        line-height: 1;
      }
    `,
    `<div class="card">
      <div class="frame"></div>
      <div class="stack">
        <div class="mark">RT</div>
        <div class="label">${escapeHtml(label)}</div>
        <div class="role">ADVOGADO</div>
      </div>
    </div>`,
  );
}

async function findChrome(): Promise<string> {
  for (const path of CHROME_CANDIDATES) {
    if (await Bun.file(path).exists()) {
      return path;
    }
  }
  throw new Error("Chrome is required to render the brand cards with the site fonts.");
}

async function waitForJson(url: string): Promise<unknown> {
  let lastError: unknown;
  for (let attempt = 0; attempt < 50; attempt += 1) {
    try {
      const response = await fetch(url);
      if (response.ok) {
        return response.json();
      }
    } catch (error) {
      lastError = error;
    }
    await Bun.sleep(100);
  }
  throw lastError instanceof Error ? lastError : new Error(`Timed out waiting for ${url}`);
}

async function connectCdp(wsUrl: string): Promise<CdpClient> {
  const socket = new WebSocket(wsUrl);
  await new Promise<void>((resolve, reject) => {
    socket.addEventListener("open", () => resolve());
    socket.addEventListener("error", () => reject(new Error("Chrome debugger connection failed")));
  });

  let nextId = 1;
  const pending = new Map<
    number,
    { resolve: (value: unknown) => void; reject: (error: Error) => void }
  >();
  const waiters = new Map<string, Array<() => void>>();

  socket.addEventListener("message", (event) => {
    const message = JSON.parse(String(event.data)) as CdpMessage;
    if (message.id != null) {
      const waiter = pending.get(message.id);
      if (!waiter) {
        return;
      }
      pending.delete(message.id);
      if (message.error) {
        waiter.reject(new Error(message.error.message));
      } else {
        waiter.resolve(message.result);
      }
      return;
    }
    if (!message.method) {
      return;
    }
    const listeners = waiters.get(message.method);
    if (!listeners) {
      return;
    }
    waiters.delete(message.method);
    for (const listener of listeners) {
      listener();
    }
  });

  return {
    send(method, params) {
      const id = nextId;
      nextId += 1;
      socket.send(JSON.stringify({ id, method, params }));
      return new Promise((resolve, reject) => {
        pending.set(id, { resolve, reject });
      });
    },
    waitFor(method) {
      return new Promise((resolve) => {
        const listeners = waiters.get(method) ?? [];
        listeners.push(resolve);
        waiters.set(method, listeners);
      });
    },
    close() {
      socket.close();
    },
  };
}

async function freePort(): Promise<number> {
  const server = Bun.serve({
    port: 0,
    fetch() {
      return new Response("ok");
    },
  });
  const { port } = server;
  server.stop(true);
  return port;
}

async function captureCards(
  pages: Array<{ path: string; width: number; height: number }>,
  files: Map<string, { body: string | Uint8Array; type: string }>,
): Promise<Map<string, Buffer>> {
  const chromePath = await findChrome();
  const userDataDir = await mkdtemp(join(tmpdir(), "renan-brand-chrome-"));
  const debugPort = await freePort();
  const server = Bun.serve({
    port: 0,
    fetch(request) {
      const path = new URL(request.url).pathname;
      const file = files.get(path);
      if (!file) {
        return new Response("Not found", { status: 404 });
      }
      return new Response(file.body, { headers: { "content-type": file.type } });
    },
  });

  const chrome = Bun.spawn(
    [
      chromePath,
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--no-first-run",
      "--no-default-browser-check",
      `--remote-debugging-port=${debugPort}`,
      `--user-data-dir=${userDataDir}`,
      "about:blank",
    ],
    { stdout: "ignore", stderr: "ignore" },
  );

  const shots = new Map<string, Buffer>();

  try {
    await waitForJson(`http://127.0.0.1:${debugPort}/json/version`);
    const targets = (await waitForJson(`http://127.0.0.1:${debugPort}/json/list`)) as Array<{
      type: string;
      webSocketDebuggerUrl?: string;
    }>;
    const pageTarget = targets.find((target) => target.type === "page" && target.webSocketDebuggerUrl);
    if (!pageTarget?.webSocketDebuggerUrl) {
      throw new Error("Chrome did not expose a page target.");
    }

    const cdp = await connectCdp(pageTarget.webSocketDebuggerUrl);
    try {
      await cdp.send("Page.enable");
      await cdp.send("Runtime.enable");

      for (const page of pages) {
        await cdp.send("Emulation.setDeviceMetricsOverride", {
          width: page.width,
          height: page.height,
          deviceScaleFactor: 2,
          mobile: false,
        });
        const loaded = cdp.waitFor("Page.loadEventFired");
        await cdp.send("Page.navigate", {
          url: `http://127.0.0.1:${server.port}${page.path}`,
        });
        await loaded;
        await cdp.send("Runtime.evaluate", {
          expression: `document.fonts.ready.then(() => Promise.all([
            document.fonts.load('700 92px "Bodoni Moda SC"'),
            document.fonts.load('500 42px "Bodoni Moda SC"'),
            document.fonts.load('500 22px "IBM Plex Sans"'),
            ...Array.from(document.images).map((image) => image.decode())
          ])).then(() => true)`,
          awaitPromise: true,
        });
        const fontsReady = (await cdp.send("Runtime.evaluate", {
          expression: `document.fonts.check('500 42px "Bodoni Moda SC"') && document.fonts.check('500 22px "IBM Plex Sans"')`,
          returnByValue: true,
        })) as { result?: { value?: boolean } };
        if (!fontsReady.result?.value) {
          throw new Error("The site fonts did not load before the brand card capture.");
        }

        const shot = (await cdp.send("Page.captureScreenshot", {
          format: "png",
          fromSurface: true,
          clip: { x: 0, y: 0, width: page.width, height: page.height, scale: 2 },
        })) as { data: string };

        const png = Buffer.from(shot.data, "base64");
        shots.set(
          page.path,
          await sharp(png).resize(page.width, page.height).png().toBuffer(),
        );
      }
    } finally {
      cdp.close();
    }
  } finally {
    chrome.kill();
    server.stop(true);
    await rm(userDataDir, { recursive: true, force: true });
  }

  return shots;
}

async function buildOgCard(cleanedPhoto: Buffer): Promise<Buffer> {
  const background = await sharp(cleanedPhoto)
    .resize(OG_WIDTH, OG_HEIGHT, { fit: "cover", position: "centre" })
    .jpeg({ quality: 92, mozjpeg: true, chromaSubsampling: "4:4:4" })
    .toBuffer();

  const shots = await captureCards(
    [{ path: "/og.html", width: OG_WIDTH, height: OG_HEIGHT }],
    new Map([
      ["/og.html", { body: ogCardHtml(), type: "text/html; charset=utf-8" }],
      ["/og-bg.jpg", { body: background, type: "image/jpeg" }],
    ]),
  );

  const png = shots.get("/og.html");
  if (!png) {
    throw new Error("Open Graph card capture failed.");
  }

  return sharp(png).jpeg({ quality: 92, mozjpeg: true, chromaSubsampling: "4:4:4" }).toBuffer();
}

async function writePlaceholderPortraits(): Promise<void> {
  const placeholders = [
    { path: "/placeholder-1.html", output: "public/photos/retrato-placeholder.png", label: "Renan Toledo" },
    {
      path: "/placeholder-2.html",
      output: "public/photos/retrato-placeholder-2.png",
      label: "Nova Andradina",
    },
    { path: "/placeholder-3.html", output: "public/photos/retrato-placeholder-3.png", label: "OAB/MS" },
  ] as const;

  const files = new Map<string, { body: string | Uint8Array; type: string }>();
  for (const placeholder of placeholders) {
    files.set(placeholder.path, {
      body: placeholderHtml(placeholder.label),
      type: "text/html; charset=utf-8",
    });
  }

  const shots = await captureCards(
    placeholders.map((placeholder) => ({
      path: placeholder.path,
      width: PLACEHOLDER_WIDTH,
      height: PLACEHOLDER_HEIGHT,
    })),
    files,
  );

  for (const placeholder of placeholders) {
    const png = shots.get(placeholder.path);
    if (!png) {
      throw new Error(`Placeholder capture failed for ${placeholder.label}.`);
    }
    await sharp(png).png().toFile(placeholder.output);
  }
}

async function faviconSquare(mark: Buffer, size: number): Promise<Buffer> {
  const inset = Math.round(size * 0.12);
  const plaque = await sharp(mark)
    .resize(size - inset * 2, size - inset * 2, {
      fit: "contain",
      background: SURFACE,
    })
    .png()
    .toBuffer();

  return sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: SURFACE,
    },
  })
    .composite([{ input: plaque, gravity: "center" }])
    .png()
    .toBuffer();
}

async function main() {
  await mkdir("public/photos", { recursive: true });

  const { lockup, mark, cleanedPhoto } = await cropTransparentLogo();
  await sharp(lockup).toFile(LOGO_PUBLIC);
  await sharp(mark).toFile(MARK_PUBLIC);
  await sharp(cleanedPhoto).toFile("public/photos/renan-logo-paper.jpg");

  const ogBuffer = await buildOgCard(cleanedPhoto);
  await sharp(ogBuffer).toFile(OG_OUTPUT);

  const squareBuffer = await faviconSquare(mark, 512);
  for (const size of FAVICON_SIZES) {
    const out =
      size === 180
        ? "public/apple-touch-icon.png"
        : size === 32
          ? "public/favicon.png"
          : `public/favicon-${size}x${size}.png`;
    await sharp(squareBuffer).resize(size, size).png().toFile(out);
  }
  await sharp(squareBuffer).resize(32, 32).toFile("public/favicon.ico");

  await writePlaceholderPortraits();

  console.log(
    `Generated ${LOGO_PUBLIC}, ${MARK_PUBLIC}, favicons, ${OG_OUTPUT}, and portrait placeholders`,
  );
}

main().catch((error: unknown) => {
  console.error(error);
  throw error;
});
