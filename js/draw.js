// Розыгрыш 30 декабря в 12:00 по Москве. До этого дня — счётчик, в сам день — надпись, с 14:00 — «закончен».
export const DRAW = Date.parse('2026-12-30T12:00:00+03:00');
const DAY = Date.parse('2026-12-30T00:00:00+03:00');
const DONE = Date.parse('2026-12-30T14:00:00+03:00');

export const drawPhase = (now = Date.now()) => now < DAY ? 'before' : now < DONE ? 'today' : 'done';

export function timeLeft(now = Date.now()) {
  const ms = Math.max(0, DRAW - now);
  return { d: Math.floor(ms / 864e5), h: Math.floor(ms / 36e5) % 24, m: Math.floor(ms / 6e4) % 60 };
}
