export const ROUND_MS = 30000;
const SENSOR_COUNT = 6;
const lerp = (from, to, amount) => from + (to - from) * amount;

export const createGame = () => ({
  elapsed: 0,
  nextDrop: 700,
  score: 0,
  missed: 0,
  done: false,
  // left/total: milliseconds until a dropped sensor loses its data. 0 means connected.
  sensors: Array.from({ length: SENSOR_COUNT }, () => ({ left: 0, total: 0, event: "", hits: 0 })),
});

export function gameReducer(state, action) {
  if (action.type === "reset") return createGame();
  if (state.done) return state;

  if (action.type === "tap") {
    const dropped = state.sensors[action.index].left > 0;
    return {
      ...state,
      score: dropped ? state.score + 1 : Math.max(0, state.score - 1),
      sensors: state.sensors.map((sensor, index) => index === action.index
        ? { left: 0, total: 0, event: dropped ? "saved" : "wrong", hits: sensor.hits + 1 } : sensor),
    };
  }

  // action.random is passed in so the reducer stays pure.
  const elapsed = Math.min(ROUND_MS, state.elapsed + action.delta);
  const progress = elapsed / ROUND_MS;
  let { missed, nextDrop } = state;
  const sensors = state.sensors.map((sensor) => {
    if (!sensor.left) return sensor;
    const left = sensor.left - action.delta;
    if (left > 0) return { ...sensor, left };
    missed += 1;
    return { left: 0, total: 0, event: "missed", hits: sensor.hits + 1 };
  });

  if (elapsed >= nextDrop) {
    const connected = sensors.flatMap((sensor, index) => (sensor.left ? [] : [index]));
    if (connected.length) {
      const index = connected[Math.floor(action.random * connected.length)];
      const total = lerp(2200, 1050, progress);
      sensors[index] = { ...sensors[index], left: total, total, event: "" };
    }
    nextDrop = elapsed + lerp(950, 380, progress);
  }

  return { elapsed, nextDrop, missed, sensors, score: state.score, done: elapsed >= ROUND_MS };
}
