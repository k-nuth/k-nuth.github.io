// The slider has more resolution for small amounts: each step multiplies the
// amount, and the result is rounded to a figure a person would type.
const oneBch = 100_000_000;
const lowest = 0.01 * oneBch;

export function roundAmount(sats) {
  const bch = sats / oneBch;
  const step = bch < 0.1 ? 0.005 : bch < 1 ? 0.01 : bch < 10 ? 0.1 : bch < 50 ? 0.5 : 1;
  return Math.round(Math.round(bch / step) * step * oneBch);
}

// From 0 to 1000. The last position is exactly what is missing.
export function sliderToAmount(position, minimum, remaining) {
  const low = Math.min(Math.max(minimum, lowest), remaining);
  if (position >= 1000) return remaining;
  if (position <= 0) return low;
  const amount = roundAmount(low * (remaining / low) ** (position / 1000));
  return Math.min(remaining, Math.max(low, amount));
}

export function amountToSlider(amount, minimum, remaining) {
  const low = Math.min(Math.max(minimum, lowest), remaining);
  if (amount >= remaining) return 1000;
  if (amount <= low) return 0;
  return Math.min(999, Math.round(1000 * Math.log(amount / low) / Math.log(remaining / low)));
}

export function parseAmount(text) {
  const match = text.trim().replace(',', '.').match(/^(\d{1,8})?(?:\.(\d{0,8}))?$/);
  if (!match || (!match[1] && !match[2])) return NaN;
  return Number(match[1] ?? 0) * oneBch + Number((match[2] ?? '').padEnd(8, '0'));
}

export const formatAmount = sats => (sats / oneBch).toLocaleString('en-US', { maximumFractionDigits: 8, useGrouping: false });
