// QR Model 2, version 4, error correction L, byte mode, mask 0.
export function qrSvg(value) {
  const bytes = new TextEncoder().encode(value);
  if (bytes.length > 78) throw new RangeError('QR URL exceeds 78 bytes');
  const bits = [];
  function push(value, length) {
    for (let bit = length - 1; bit >= 0; bit--) bits.push((value >>> bit) & 1);
  }
  push(4, 4);
  push(bytes.length, 8);
  bytes.forEach((byte) => push(byte, 8));
  push(0, 4);
  while (bits.length % 8) bits.push(0);
  const data = [];
  for (let start = 0; start < bits.length; start += 8) {
    data.push(bits.slice(start, start + 8).reduce((byte, bit) => byte * 2 + bit, 0));
  }
  for (let pad = 0; data.length < 80; pad++) data.push(pad % 2 ? 17 : 236);

  function multiply(a, b) {
    let result = 0;
    for (; b; b >>>= 1) {
      if (b & 1) result ^= a;
      a = (a << 1) ^ ((a & 128) ? 285 : 0);
    }
    return result;
  }
  const divisor = Array(20).fill(0);
  divisor[19] = 1;
  for (let index = 0, root = 1; index < 20; index++, root = multiply(root, 2)) {
    for (let coefficient = 0; coefficient < divisor.length; coefficient++) {
      divisor[coefficient] = multiply(divisor[coefficient], root) ^ (divisor[coefficient + 1] ?? 0);
    }
  }
  const correction = Array(20).fill(0);
  for (const byte of data) {
    const factor = byte ^ correction.shift();
    correction.push(0);
    divisor.forEach((coefficient, index) => { correction[index] ^= multiply(coefficient, factor); });
  }
  const code = [...data, ...correction];

  const size = 33;
  const cells = Array.from({length: size}, () => Array(size).fill(null));
  function put(x, y, black) {
    if (x >= 0 && x < size && y >= 0 && y < size) cells[y][x] = Number(black);
  }
  for (let index = 0; index < size; index++) {
    put(index, 6, index % 2 === 0);
    put(6, index, index % 2 === 0);
  }
  for (const [x, y] of [[3,3],[size-4,3],[3,size-4]]) {
    for (let dy = -4; dy <= 4; dy++) {
      for (let dx = -4; dx <= 4; dx++) {
        const distance = Math.max(Math.abs(dx), Math.abs(dy));
        put(x + dx, y + dy, distance !== 2 && distance !== 4);
      }
    }
  }
  for (let dy = -2; dy <= 2; dy++) {
    for (let dx = -2; dx <= 2; dx++) {
      put(26 + dx, 26 + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }
  }
  const formatBit = (index) => (0x77c4 >>> index) & 1;
  for (let index = 0; index <= 5; index++) put(8, index, formatBit(index));
  put(8, 7, formatBit(6));
  put(8, 8, formatBit(7));
  put(7, 8, formatBit(8));
  for (let index = 9; index < 15; index++) put(14 - index, 8, formatBit(index));
  for (let index = 0; index < 8; index++) put(size - 1 - index, 8, formatBit(index));
  for (let index = 8; index < 15; index++) put(8, size - 15 + index, formatBit(index));
  put(8, size - 8, true);

  let bit = 0;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    const upwards = ((right + 1) & 2) === 0;
    for (let step = 0; step < size; step++) {
      const y = upwards ? size - 1 - step : step;
      for (const x of [right, right - 1]) {
        if (cells[y][x] !== null) continue;
        const raw = ((code[bit >>> 3] ?? 0) >>> (7 - (bit & 7))) & 1;
        put(x, y, raw ^ Number((x + y) % 2 === 0));
        bit++;
      }
    }
  }
  if (bit !== 807) throw new Error('Invalid QR module count');
  const path = cells.flatMap((row, y) => row.map((dark, x) => dark ? `M${x+4} ${y+4}h1v1h-1z` : '')).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 41 41" shape-rendering="crispEdges"><rect width="41" height="41" fill="#fff"/><path fill="#102b24" d="${path}"/></svg>`;
}
