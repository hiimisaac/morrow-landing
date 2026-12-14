// A single illustrative day. The chart and displayed value always share the same data.
const temperatures = [
  51, 52, 55, 59, 63, 67, 69, 71, 72, 73, 72, 69, 65, 62, 59, 57, 56, 55, 54,
];
export const lastHour = temperatures.length - 1;
export const afternoon = 9;
export const evening = 15;

export function sample(hour: number) {
  const clock = hour + 6;
  const temperature = temperatures[hour];
  const night = clock < 7 || clock >= 18;
  const time =
    String(clock % 12 || 12) + (clock >= 12 && clock < 24 ? ' PM' : ' AM');
  const condition = night ? 'Mostly clear' : 'Mostly sunny';
  return { temperature, time, condition, night };
}

export function point(hour: number) {
  return {
    x: (hour / lastHour) * 100,
    y: 86 - (temperatures[hour] - 51) * 3.1,
  };
}

// Ease between readings. Endpoints coincide with the active marker at every hour.
export function chartPath() {
  const start = point(0);
  let path = 'M' + start.x + ',' + start.y;
  for (let hour = 1; hour <= lastHour; hour++) {
    const a = point(hour - 1);
    const b = point(hour);
    const before = point(Math.max(0, hour - 2));
    const after = point(Math.min(lastHour, hour + 1));
    const dx = (b.x - a.x) / 3;
    const y1 = a.y + (b.y - before.y) / 6;
    const y2 = b.y - (after.y - a.y) / 6;
    path +=
      ' C' +
      (a.x + dx) +
      ',' +
      y1 +
      ' ' +
      (b.x - dx) +
      ',' +
      y2 +
      ' ' +
      b.x +
      ',' +
      b.y;
  }
  return path;
}
