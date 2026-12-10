export const waveDuration = 510;

export type Wave = { x: number; y: number; start: number; strength: number };

export function prepareCanvas(canvas: HTMLCanvasElement, context: CanvasRenderingContext2D, width: number, height: number) {
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  const pixelWidth = Math.round(width * scale);
  const pixelHeight = Math.round(height * scale);
  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
  }

  context.setTransform(scale, 0, 0, scale, 0, 0);
  context.clearRect(0, 0, width, height);
  context.globalAlpha = 1;
}

export function drawBackgroundWaves(canvas: HTMLCanvasElement, waves: Wave[], now: number, dark: boolean) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const rect = canvas.getBoundingClientRect();
  prepareCanvas(canvas, ctx, rect.width, rect.height);

  const grid = canvas.dataset.liquidPattern === "grid";
  const dither = canvas.dataset.liquidPattern === "dither";
  const step = grid ? 24 : dither ? 6 : 16;
  const offset = grid ? 0.5 : dither ? 1 : 8;
  const ink = dark ? "#c6f650" : "#000000";
  const base = dark ? "#000000" : "#ffffff";
  const darkDither = dark ? "#ffffff" : ink;
  const points = new Map<number, { x: number; y: number; dx: number; dy: number; opacity: number }>();
  const columns = Math.ceil(rect.width / step);

  for (const wave of waves) {
    const age = (now - wave.start) / waveDuration;
    const cx = wave.x - rect.left;
    const cy = wave.y - rect.top;
    const radius = 8 + (43 + 16 * wave.strength) * age;
    const reach = radius + 11;
    const minCol = Math.max(0, Math.ceil((cx - reach - offset) / step));
    const maxCol = Math.min(columns - 1, Math.floor((cx + reach - offset) / step));
    const minRow = Math.max(0, Math.ceil((cy - reach - offset) / step));
    const maxRow = Math.min(Math.floor((rect.height - offset) / step), Math.floor((cy + reach - offset) / step));
    for (let row = minRow; row <= maxRow; row++) {
      for (let col = minCol; col <= maxCol; col++) {
        const x = col * step + offset;
        const y = row * step + offset;
        const distance = Math.hypot(x - cx, y - cy);
        const phase = (distance - radius) / 11;
        if (!distance || Math.abs(phase) >= 1) continue;
        const amplitude = (1 - Math.abs(phase)) * (1 - age) * (.55 + wave.strength * .45);
        const displacement = Math.cos(phase * Math.PI) * amplitude * 3.6;
        const key = row * columns + col;
        const point = points.get(key) ?? { x, y, dx: 0, dy: 0, opacity: 0 };
        point.dx += (x - cx) / distance * displacement;
        point.dy += (y - cy) / distance * displacement;
        point.opacity = Math.max(point.opacity, amplitude);
        points.set(key, point);
      }
    }
  }

  for (const { x, y, dx, dy, opacity } of points.values()) {
    if (grid) {
      ctx.globalAlpha = opacity * .19;
      ctx.strokeStyle = ink;
      ctx.beginPath();
      ctx.moveTo(x - 4, y);
      ctx.lineTo(x + dx, y + dy);
      ctx.lineTo(x + 4, y);
      ctx.moveTo(x, y - 4);
      ctx.lineTo(x + dx, y + dy);
      ctx.lineTo(x, y + 4);
      ctx.stroke();
      continue;
    }
    ctx.globalAlpha = Math.min(1, opacity * 2);
    ctx.fillStyle = base;
    ctx.fillRect(x - 1.1, y - 1.1, 2.2, 2.2);
    ctx.globalAlpha = .16 + opacity * .24;
    ctx.fillStyle = dither ? darkDither : ink;
    ctx.beginPath();
    ctx.arc(x + dx, y + dy, dither ? .6 : .95, 0, Math.PI * 2);
    ctx.fill();
  }
}
