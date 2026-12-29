// Розыгрыш 30 декабря в 12:00 по Москве. До полуночи — «учёт продаж закончен», в сам день — «сегодня»,
// с 14:00 — «закончен».
const DAY = Date.parse('2026-12-30T00:00:00+03:00');
const DONE = Date.parse('2026-12-30T14:00:00+03:00');

export const drawPhase = (now = Date.now()) => now < DAY ? 'before' : now < DONE ? 'today' : 'done';
