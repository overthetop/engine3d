import { DataTexture, LinearFilter, LinearMipmapLinearFilter, RepeatWrapping } from 'three';

/** One layer of noise: cells across, cells down, strength. */
export type NoiseLayer = readonly [across: number, down: number, strength: number];

/** Tiling value noise on an n × n grid. */
export function noise(n: number, layers: readonly NoiseLayer[], seed = 7): Float32Array {
  const heights = new Float32Array(n * n);
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (const [cx, cy, strength] of layers) {
    const cells = Float32Array.from({ length: cx * cy }, random);
    const cell = (x: number, y: number) => cells[(y % cy) * cx + (x % cx)];
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        const fx = (x * cx) / n;
        const fy = (y * cy) / n;
        const ix = fx | 0;
        const iy = fy | 0;
        const u = fx - ix;
        const v = fy - iy;
        const sx = u * u * (3 - 2 * u);
        const sy = v * v * (3 - 2 * v);
        heights[y * n + x] +=
          strength *
          ((cell(ix, iy) * (1 - sx) + cell(ix + 1, iy) * sx) * (1 - sy) +
            (cell(ix, iy + 1) * (1 - sx) + cell(ix + 1, iy + 1) * sx) * sy);
      }
    }
  }
  return heights;
}

/** Gray texture stretched over the range of the noise. */
export function heightTexture(n: number, heights: Float32Array): DataTexture {
  const sample = heights.subarray(0, 4000);
  const low = Math.min(...sample);
  const high = Math.max(...sample);
  const data = new Uint8Array(n * n * 4);
  for (let i = 0; i < n * n; i++) {
    data[i * 4] = Math.min(255, Math.max(0, ((heights[i] - low) / (high - low)) * 255));
    data[i * 4 + 3] = 255;
  }
  return tiled(n, data);
}

/** Normal map of the noise. */
export function normalTexture(n: number, heights: Float32Array, strength: number): DataTexture {
  const data = new Uint8Array(n * n * 4);
  const at = (x: number, y: number) => heights[((y + n) % n) * n + ((x + n) % n)];
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const dx = (at(x - 1, y) - at(x + 1, y)) * strength;
      const dy = (at(x, y - 1) - at(x, y + 1)) * strength;
      const l = Math.hypot(dx, dy, 1);
      const o = (y * n + x) * 4;
      data[o] = ((dx / l) * 0.5 + 0.5) * 255;
      data[o + 1] = ((dy / l) * 0.5 + 0.5) * 255;
      data[o + 2] = (0.5 / l + 0.5) * 255;
      data[o + 3] = 255;
    }
  }
  return tiled(n, data);
}

function tiled(n: number, data: Uint8Array): DataTexture {
  const texture = new DataTexture(data, n, n);
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.magFilter = LinearFilter;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}
