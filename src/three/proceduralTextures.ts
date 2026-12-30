import * as THREE from 'three';

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function createMarbleTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Warm cream travertine base
    const grad = ctx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, '#ebe3d5');
    grad.addColorStop(0.5, '#e2d7c5');
    grad.addColorStop(1, '#d9cbb4');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    const rand = seededRandom(42);
    // Subtle mineral wash patches
    for (let i = 0; i < 18; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 45 + rand() * 110;
      const patch = ctx.createRadialGradient(x, y, 0, x, y, r);
      patch.addColorStop(0, rand() > 0.5 ? 'rgba(255,250,240,0.28)' : 'rgba(166,144,116,0.16)');
      patch.addColorStop(1, 'rgba(235,227,213,0)');
      ctx.fillStyle = patch;
      ctx.fillRect(0, 0, size, size);
    }

    // Organic marble veining
    ctx.lineCap = 'round';
    for (let v = 0; v < 14; v++) {
      ctx.beginPath();
      let x = rand() * size;
      let y = rand() * size;
      ctx.moveTo(x, y);
      const steps = 16;
      const angleBase = -0.65 + (rand() - 0.5) * 0.5;
      for (let s = 0; s < steps; s++) {
        x += Math.cos(angleBase + (rand() - 0.5) * 0.7) * 32;
        y += Math.sin(angleBase + (rand() - 0.5) * 0.7) * 32;
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle =
        v % 3 === 0 ? 'rgba(128, 108, 82, 0.22)' : 'rgba(160, 140, 114, 0.14)';
      ctx.lineWidth = v % 4 === 0 ? 2.2 : 1.1;
      ctx.stroke();
    }

    // Subtle tile seam lines
    ctx.strokeStyle = 'rgba(110, 96, 78, 0.12)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(size * 0.33, 0);
    ctx.lineTo(size * 0.33, size);
    ctx.moveTo(size * 0.66, 0);
    ctx.lineTo(size * 0.66, size);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = Math.min(maxAnisotropy, 8);
  return texture;
}

export function createWalnutTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#4e3525';
    ctx.fillRect(0, 0, size, size);

    const rand = seededRandom(108);
    for (let x = 0; x < size; x += 2) {
      const shade = rand();
      ctx.fillStyle =
        shade > 0.65
          ? 'rgba(116, 79, 53, 0.32)'
          : shade > 0.3
            ? 'rgba(56, 36, 24, 0.35)'
            : 'rgba(88, 59, 40, 0.2)';
      ctx.fillRect(x, 0, 2, size);
    }

    // Gentle cathedral wood grain waves
    ctx.strokeStyle = 'rgba(34, 21, 13, 0.28)';
    for (let i = 0; i < 16; i++) {
      ctx.beginPath();
      const baseX = (i / 16) * size;
      ctx.moveTo(baseX, 0);
      for (let y = 0; y <= size; y += 16) {
        ctx.lineTo(baseX + Math.sin(y * 0.03 + i) * 4, y);
      }
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = Math.min(maxAnisotropy, 8);
  return texture;
}

export function createSoftGlowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.05,
      size / 2,
      size / 2,
      size * 0.48
    );
    grad.addColorStop(0, 'rgba(222, 188, 128, 0.58)');
    grad.addColorStop(0.35, 'rgba(182, 146, 94, 0.24)');
    grad.addColorStop(0.7, 'rgba(46, 125, 130, 0.08)');
    grad.addColorStop(1, 'rgba(14, 13, 12, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createFloorplanGridTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, size, size);

    // Subtle fine CAD grid
    ctx.strokeStyle = 'rgba(200, 169, 119, 0.22)';
    ctx.lineWidth = 1;
    const step = 32;
    for (let i = 0; i <= size; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, size);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(size, i);
      ctx.stroke();
    }

    // Major architectural room lines
    ctx.strokeStyle = 'rgba(223, 195, 149, 0.55)';
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 48, size - 96, size - 96);

    ctx.beginPath();
    ctx.moveTo(48, 224);
    ctx.lineTo(320, 224);
    ctx.moveTo(320, 48);
    ctx.lineTo(320, 352);
    ctx.moveTo(192, 224);
    ctx.lineTo(192, 464);
    ctx.stroke();

    // Door swing arc hint
    ctx.strokeStyle = 'rgba(72, 168, 173, 0.5)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(320, 288, 44, Math.PI * 0.5, Math.PI);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(192, 340, 36, 0, Math.PI * 0.5);
    ctx.stroke();

    // Outer dimension ticks
    ctx.strokeStyle = 'rgba(200, 169, 119, 0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(48, 24);
    ctx.lineTo(size - 48, 24);
    ctx.moveTo(48, 18);
    ctx.lineTo(48, 30);
    ctx.moveTo(size - 48, 18);
    ctx.lineTo(size - 48, 30);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(maxAnisotropy, 8);
  return texture;
}
