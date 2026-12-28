import * as THREE from "three";

function seededRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

function paint(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D) => void,
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    draw(ctx);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function createDocumentTexture(seed: number): THREE.CanvasTexture {
  return paint(384, 512, (ctx) => {
    const random = seededRandom(seed);
    const paper = ctx.createLinearGradient(0, 0, 384, 512);
    paper.addColorStop(0, "#eadcb6");
    paper.addColorStop(1, "#bfae85");
    ctx.fillStyle = paper;
    ctx.fillRect(0, 0, 384, 512);

    ctx.strokeStyle = "#6f5a2e";
    ctx.lineWidth = 5;
    ctx.strokeRect(18, 18, 348, 476);
    ctx.lineWidth = 2;
    ctx.strokeRect(28, 28, 328, 456);

    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(192, 66, 22, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#1e2b22";
    ctx.fillRect(84, 104, 216, 17);
    ctx.fillRect(132, 132, 120, 7);

    let y = 168;
    for (let paragraph = 0; paragraph < 3; paragraph += 1) {
      ctx.fillRect(52, y, 70 + random() * 60, 10);
      y += 24;
      for (let line = 0; line < 4; line += 1) {
        ctx.fillRect(52, y, line === 3 ? 90 + random() * 120 : 264 + random() * 16, 6);
        y += 16;
      }
      y += 12;
    }

    ctx.fillRect(52, 456, 160, 3);
    ctx.strokeStyle = "#1e2b22";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(66, 448);
    ctx.bezierCurveTo(96, 405, 108, 470, 134, 438);
    ctx.bezierCurveTo(150, 420, 158, 456, 198, 430);
    ctx.stroke();

    ctx.fillStyle = "#8a6a30";
    ctx.beginPath();
    ctx.arc(302, 442, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#eadcb6";
    ctx.beginPath();
    ctx.arc(302, 442, 20, 0, Math.PI * 2);
    ctx.stroke();
  });
}

export function createMarbleTexture(): THREE.CanvasTexture {
  const texture = paint(256, 512, (ctx) => {
    const random = seededRandom(7);
    ctx.fillStyle = "#c4ccc6";
    ctx.fillRect(0, 0, 256, 512);

    for (let vein = 0; vein < 26; vein += 1) {
      let x = random() * 256;
      let y = random() * 512;
      ctx.strokeStyle = random() > 0.4 ? "rgb(255 255 248 / 0.55)" : "rgb(40 56 48 / 0.4)";
      ctx.lineWidth = 0.6 + random() * 1.8;
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let step = 0; step < 14; step += 1) {
        x += (random() - 0.4) * 22;
        y += random() * 24;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  });
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

/** Small painted room that gives the brass something to reflect. */
export function createBrassReflection(): THREE.CanvasTexture {
  const texture = paint(256, 128, (ctx) => {
    const sky = ctx.createLinearGradient(0, 0, 0, 128);
    sky.addColorStop(0, "#5c5a44");
    sky.addColorStop(0.5, "#1d2b22");
    sky.addColorStop(1, "#070d0a");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 256, 128);

    ctx.fillStyle = "#e8d7b0";
    ctx.fillRect(30, 22, 34, 46);
    ctx.fillRect(150, 30, 14, 52);
    ctx.fillStyle = "#c6a56a";
    ctx.fillRect(92, 8, 72, 12);
    ctx.fillRect(214, 40, 22, 34);
  });
  texture.mapping = THREE.EquirectangularReflectionMapping;
  return texture;
}
