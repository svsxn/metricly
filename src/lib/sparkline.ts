// Three horizontal units per sample give each cubic segment two control
// points. Limit each tangent to the smaller slope and flatten at extrema.
export function sparkline(values: number[]) {
  if (values.length < 2) return null;
  const min = Math.min(...values);
  const span = Math.max(...values) - min;
  const heights = values.map((value) =>
    span ? Math.round((1 - (value - min) / span) * 100) : 50,
  );
  const slopes = heights.map((y, i) => {
    if (i === 0) return heights[1] - y;
    if (i === heights.length - 1) return y - heights[i - 1];
    const left = y - heights[i - 1];
    const right = heights[i + 1] - y;
    return left * right > 0
      ? Math.sign(left) * Math.min(Math.abs(left), Math.abs(right))
      : 0;
  });
  let path = `M0 ${heights[0]}`;
  for (let i = 1; i < heights.length; i++) {
    const x = i * 3;
    const a = heights[i - 1] + Math.round(slopes[i - 1] / 3);
    const b = heights[i] - Math.round(slopes[i] / 3);
    path += `C${x - 2} ${a} ${x - 1} ${b} ${x} ${heights[i]}`;
  }
  return {
    path,
    width: (heights.length - 1) * 3,
    end: heights[heights.length - 1],
  };
}
