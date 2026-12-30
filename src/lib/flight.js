export const FLIGHT_MS = 1700;

// Builds a swooping route from the send button to beyond the right edge of the screen.
export function createFlight(button) {
  if (!button || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
  const { left, top, height } = button.getBoundingClientRect();
  const width = document.documentElement.clientWidth;
  const x = left + 30;
  const y = top + height / 2;
  const span = Math.min(width - x, 620);
  return `M${x} ${y} C${x + span * 0.5} ${y + 20} ${x + span * 0.98} ${y - 40} ${x + span * 0.72} ${y - 170} S${x + span * 0.02} ${y - 230} ${x + span * 0.22} ${y - 320} S${x + span * 0.8} ${y - 380} ${width + 80} ${y - 470}`;
}
