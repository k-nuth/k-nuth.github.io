// Tells what became of the payment the visitor is about to make. An address can
// have earlier payments, so counting is not enough: every new receipt is matched
// with the earlier payment it belongs to, and only what is left is new.
export function startFollowing(status) {
  return { pending: status.pending, receipts: status.credited.map(({ id }) => id), seen: new Set() };
}

export function follow(start, status, { minimum, cost }) {
  const receipts = status.credited.filter(({ id }) => !start.receipts.includes(id));
  const still = status.pending.map(({ id }) => id);
  for (const { id, amount } of start.pending) {
    if (still.includes(id)) continue;
    const own = receipts.findIndex(receipt => receipt.amount === amount - cost);
    if (own >= 0) receipts.splice(own, 1);
  }
  const sum = list => list.reduce((total, { amount }) => total + amount, 0);
  const fresh = status.pending.filter(({ id }) => !start.pending.some(coin => coin.id === id));
  // Each payment has to reach the minimum by itself.
  const [joining, small] = [fresh.filter(({ amount }) => amount >= minimum + cost), fresh.filter(({ amount }) => amount < minimum + cost)];
  // One that was here and left no receipt went back to its wallet.
  const gone = [...start.seen].filter(id => !still.includes(id)).length > receipts.length;
  for (const { id } of joining) start.seen.add(id);
  return { credited: sum(receipts), returned: gone && !joining.length, joining: sum(joining) - joining.length * cost, small: sum(small) };
}
