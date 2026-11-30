// 绝对正文帧，30fps。源2174为横向矩形点阵体，2182左端外散后向右侧截图收束。
// 固定格点与固定种子随帧求值；不使用极坐标公转，也不依赖系统时间。
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const noise = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123; return x - Math.floor(x); };
function key(keys, frame) {
  if (frame <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [b, y] = keys[i], [a, x] = keys[i - 1];
    if (frame <= b) return x + (y - x) * (frame - a) / (b - a);
  }
  return keys.at(-1)[1];
}

export function handoffParticleState(f, index, count = 384) {
  if (!Number.isFinite(f) || !Number.isInteger(index) || !Number.isInteger(count) || count < 1 || index < 0 || index >= count) {
    throw new RangeError('粒子帧、索引或数量无效');
  }
  const columns = Math.max(1, Math.round(32 * Math.sqrt(count / 384)));
  const rows = Math.ceil(count / columns), column = index % columns, row = Math.floor(index / columns);
  const u = (column + .5) / columns, v = (row + .5) / rows;
  const left = key([[2171, 680], [2174, 660], [2182, 800], [2188, 1060], [2192, 1180]], f);
  const right = key([[2171, 1160], [2174, 1280], [2182, 1200], [2188, 1250], [2192, 1260]], f);
  const height = key([[2171, 90], [2174, 180], [2182, 180], [2188, 120], [2192, 30]], f);
  // 左端先解网格；右端仍保持定向矩形体，最后穿入截图区。
  const loosen = key([[2171, .08], [2174, .2], [2182, .95], [2188, 1]], f);
  const tail = Math.pow(1 - u, 2), spread = loosen * tail;
  const nx = noise(index + 1), ny = noise(index + 613), nz = noise(index + 1291);
  const x = left + u * (right - left) + (nx - .65) * 125 * spread + (nx - .5) * 2;
  const y = 495 + (v - .5) * height + (ny - .5) * 195 * spread + (ny - .5) * 2;
  // 同一颗粒保持自己的明暗和到达时刻，不以整束统一淡出冒充收束。
  const appear = clamp((f - 2170.6 - nx * .75) / 1.4);
  const arrival = 2188.8 + (1 - u) * 2.2 + nz * .8;
  const leave = 1 - clamp((f - arrival) / 1.2);
  const opacity = f < 2171 || f >= 2192 ? 0 : appear * leave * (.5 + nz * .5);
  return {x, y, opacity, size: 1.6 + noise(index + 2593) * 1.6};
}
