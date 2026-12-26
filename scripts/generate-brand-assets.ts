import { mkdir } from "node:fs/promises";

import sharp from "sharp";

const LOGO_SOURCE = "imgs/logo.jpeg";
const LOGO_PUBLIC = "public/photos/renan-logo.png";
const MARK_PUBLIC = "public/photos/renan-mark.png";
const OG_OUTPUT = "public/og-card-v2.jpg";
const SURFACE = { r: 13, g: 22, b: 18, alpha: 1 };
const ACCENT = "#c6a56a";
const OG_WIDTH = 1200;
const OG_HEIGHT = 630;
const FAVICON_SIZES = [16, 32, 180, 192, 512] as const;
const LOCKUP_PAD = 28;

type Bounds = {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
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

function ogOverlaySvg(): Buffer {
  const svg = `
<svg width="${OG_WIDTH}" height="${OG_HEIGHT}" viewBox="0 0 ${OG_WIDTH} ${OG_HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="wash" cx="72%" cy="18%" r="58%">
      <stop offset="0%" stop-color="rgb(198,165,106)" stop-opacity="0.22"/>
      <stop offset="62%" stop-color="rgb(198,165,106)" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="scrim" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="rgb(13,22,18)" stop-opacity="0.08"/>
      <stop offset="55%" stop-color="rgb(13,22,18)" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="rgb(13,22,18)" stop-opacity="0.72"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#wash)"/>
  <rect width="100%" height="100%" fill="url(#scrim)"/>
  <text x="64" y="548" fill="${ACCENT}" font-family="Georgia, Times New Roman, serif" font-size="28" letter-spacing="4">OAB/MS 23.015</text>
  <text x="64" y="592" fill="#f4efe4" font-family="Georgia, Times New Roman, serif" font-size="22">Nova Andradina</text>
</svg>`;
  return Buffer.from(svg);
}

async function buildOgCard(cleanedPhoto: Buffer): Promise<Buffer> {
  const background = await sharp(cleanedPhoto)
    .resize(OG_WIDTH, OG_HEIGHT, { fit: "cover", position: "centre" })
    .png()
    .toBuffer();

  return sharp(background)
    .composite([{ input: ogOverlaySvg(), top: 0, left: 0 }])
    .jpeg({ quality: 92, mozjpeg: true, chromaSubsampling: "4:4:4" })
    .toBuffer();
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

async function writePlaceholderPortrait(path: string, label: string) {
  const svg = `
<svg width="900" height="1120" viewBox="0 0 900 1120" xmlns="http://www.w3.org/2000/svg">
  <rect width="900" height="1120" fill="#0d1612"/>
  <rect x="36" y="36" width="828" height="1048" fill="none" stroke="#c6a56a" stroke-opacity="0.35"/>
  <rect x="330" y="300" width="240" height="240" rx="8" fill="#c6a56a"/>
  <text x="450" y="450" text-anchor="middle" fill="#1a140c" font-family="Georgia, Times New Roman, serif" font-size="92">RT</text>
  <text x="450" y="620" text-anchor="middle" fill="#f4efe4" font-family="Georgia, Times New Roman, serif" font-size="42">${label}</text>
  <text x="450" y="676" text-anchor="middle" fill="#c6a56a" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="22" letter-spacing="3">ADVOGADO</text>
</svg>`;

  await sharp(Buffer.from(svg)).png().toFile(path);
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

  await writePlaceholderPortrait("public/photos/retrato-placeholder.png", "Renan Toledo");
  await writePlaceholderPortrait("public/photos/retrato-placeholder-2.png", "Nova Andradina");
  await writePlaceholderPortrait("public/photos/retrato-placeholder-3.png", "OAB/MS");

  console.log(
    `Generated ${LOGO_PUBLIC}, ${MARK_PUBLIC}, favicons, ${OG_OUTPUT}, and portrait placeholders`,
  );
}

main().catch((error: unknown) => {
  console.error(error);
  throw error;
});
