// Coordinates are percentages of a 9:10 stage. The width is the entire
// ornament box, including its hanging loop, so adjacent boxes stay clear.
export function treeLayout(count) {
  let rows = 4;
  while (rows * (rows + 3) / 2 < count) rows += 1;
  const slots = [];
  const topBranch = 34;
  const bottomBranch = 86;
  const verticalGap = (bottomBranch - topBranch) / (rows - 1);
  let horizontalGap = Infinity;
  for (let row = 0; row < rows; row++) {
    const fraction = row / (rows - 1);
    const columns = row + 2;
    const width = 17 + 56 * fraction;
    const gap = width / (columns - 1);
    horizontalGap = Math.min(horizontalGap, gap);
    for (let column = 0; column < columns; column++) {
      slots.push({
        left: 50 + column * gap - width / 2,
        top: topBranch + row * verticalGap,
      });
    }
  }
  let seed = 614;
  for (let index = slots.length - 1; index > 0; index--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const swap = seed % (index + 1);
    [slots[index], slots[swap]] = [slots[swap], slots[index]];
  }
  const width = Math.min(18, horizontalGap * .94, verticalGap * (10 / 9) * (64 / 68) * .94);
  return {slots, width};
}
