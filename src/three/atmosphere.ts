import * as THREE from 'three';

/** Radial glow sprite texture, generated once and shared. */
export function glowTexture(inner = 'rgba(255,255,255,1)'): THREE.Texture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, inner);
  g.addColorStop(0.22, 'rgba(255,255,255,0.42)');
  g.addColorStop(0.55, 'rgba(255,255,255,0.09)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Procedural nebula texture — soft clouds, no external assets. */
export function nebulaTexture(a: string, b: string): THREE.Texture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.globalCompositeOperation = 'lighter';

  const blobs = [
    { x: 0.34, y: 0.42, r: 0.46, c: a, o: 0.5 },
    { x: 0.66, y: 0.55, r: 0.4, c: b, o: 0.42 },
    { x: 0.5, y: 0.3, r: 0.3, c: a, o: 0.3 },
    { x: 0.72, y: 0.28, r: 0.22, c: '#ffffff', o: 0.08 },
  ];

  for (const blob of blobs) {
    const g = ctx.createRadialGradient(
      blob.x * size,
      blob.y * size,
      0,
      blob.x * size,
      blob.y * size,
      blob.r * size,
    );
    g.addColorStop(0, hexToRgba(blob.c, blob.o));
    g.addColorStop(0.55, hexToRgba(blob.c, blob.o * 0.32));
    g.addColorStop(1, hexToRgba(blob.c, 0));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }

  // fine structure
  ctx.globalCompositeOperation = 'overlay';
  for (let i = 0; i < 1400; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = Math.random() * 2.2;
    ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.06})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fade to fully transparent before the border, so the plane never shows its edges.
  ctx.globalCompositeOperation = 'destination-in';
  const mask = ctx.createRadialGradient(size / 2, size / 2, size * 0.1, size / 2, size / 2, size / 2);
  mask.addColorStop(0, 'rgba(0,0,0,1)');
  mask.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = mask;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function hexToRgba(hex: string, alpha: number): string {
  const c = new THREE.Color(hex);
  return `rgba(${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)},${alpha})`;
}

/** Soft round sprite for point clouds — squares would read as pixels, not stars. */
let starSpriteTexture: THREE.Texture | null = null;
export function starSprite(): THREE.Texture {
  if (starSpriteTexture) return starSpriteTexture;
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.28, 'rgba(255,255,255,0.85)');
  g.addColorStop(0.6, 'rgba(255,255,255,0.18)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  starSpriteTexture = new THREE.CanvasTexture(canvas);
  starSpriteTexture.colorSpace = THREE.SRGBColorSpace;
  return starSpriteTexture;
}

/** Point cloud helper with per-star colour variation. */
export function starField(count: number, radius: number, spread: number): THREE.Points {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const palette = [
    new THREE.Color('#ffffff'),
    new THREE.Color('#cfe0ff'),
    new THREE.Color('#8fb4f0'),
    new THREE.Color('#f0c978'),
    new THREE.Color('#40d9d0'),
  ];

  for (let i = 0; i < count; i++) {
    const u = Math.random();
    const v = Math.random();
    const theta = u * Math.PI * 2;
    const phi = Math.acos(2 * v - 1);
    const r = radius + Math.random() * spread;
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
    positions[i * 3 + 2] = r * Math.cos(phi);

    const c = palette[Math.floor(Math.random() * palette.length)];
    const dim = 0.45 + Math.random() * 0.55;
    colors[i * 3] = c.r * dim;
    colors[i * 3 + 1] = c.g * dim;
    colors[i * 3 + 2] = c.b * dim;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size: 0.62,
    sizeAttenuation: true,
    vertexColors: true,
    map: starSprite(),
    alphaTest: 0.02,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  return new THREE.Points(geometry, material);
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function isSmallScreen(): boolean {
  return typeof window !== 'undefined' && window.innerWidth < 700;
}
