import { call, checkAddress, standalone } from './api.js';
import { amountToSlider, formatAmount as fmt, parseAmount, roundAmount, sliderToAmount } from './scale.js';

const $ = id => document.getElementById(id);
const shown = sats => (sats / 1e8).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: sats % 1e6 ? 8 : 2 });
const phases = {
  setup: 'Waiting for activation', active: '', settling: 'Goal reached. Paying out…',
  funded: 'Goal reached. Thank you!', expired: 'The campaign ended below its goal. Every pledge can be refunded.',
};
const saved = 'refund-address';
let campaign;
let price;
let amount;
let donor;
let watched;
let busy = false;

const unit = () => campaign.network.unit;
const remaining = () => Math.max(campaign.minimum, campaign.goal - campaign.total - campaign.waiting);
const fiat = sats => price ? (sats / 1e8 * price).toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: sats * price < 1e10 ? 2 : 0 }) : '';

function notify(id, message, error = false) {
  $(id).textContent = message;
  $(id).classList.toggle('error', error);
  $(id).hidden = !message;
}

function step(name) {
  for (const id of ['step-amount', 'step-address', 'step-payment']) $(id).hidden = id !== name;
}

// The amount. Slider, buttons and field always show the same figure.
function setAmount(sats, source) {
  amount = sats;
  const valid = Number.isSafeInteger(sats) && sats >= campaign.minimum;
  if (source !== 'field') $('amount').value = fmt(sats);
  if (source !== 'slider' && valid) $('slider').value = amountToSlider(sats, campaign.minimum, remaining());
  $('slider').style.setProperty('--at', $('slider').value / 10 + '%');
  $('pledge-button').disabled = !valid;
  $('pledge-button').textContent = !valid ? 'Pledge' : sats >= remaining() ? `Complete the goal with ${fmt(sats)} ${unit()}` : `Pledge ${fmt(sats)} ${unit()}`;
  $('fiat').textContent = valid && price ? `≈ ${fiat(sats)}` + (campaign.network.name === 'mainnet' ? '' : ' if it were real BCH') : '';
  notify('amount-error', valid || !$('amount').value ? '' : `Enter at least ${fmt(campaign.minimum)} ${unit()}.`, true);
  const before = Math.min(1, campaign.total / campaign.goal);
  $('bar-mine').style.left = before * 100 + '%';
  $('bar-mine').style.width = (valid ? Math.min(1 - before, sats / campaign.goal) : 0) * 100 + '%';
}

function nudge(direction) {
  let position = Number($('slider').value);
  let next = amount;
  while (next === amount && position >= 0 && position <= 1000) next = sliderToAmount(position += direction, campaign.minimum, remaining());
  setAmount(next);
}

$('slider').addEventListener('input', event => setAmount(sliderToAmount(Number(event.target.value), campaign.minimum, remaining()), 'slider'));
$('amount').addEventListener('input', event => setAmount(parseAmount(event.target.value), 'field'));
$('less').addEventListener('click', () => nudge(-1));
$('more').addEventListener('click', () => nudge(1));
$('step-amount').addEventListener('submit', event => {
  event.preventDefault();
  if ($('pledge-button').disabled) return;
  $('chosen').textContent = `${fmt(amount)} ${unit()}` + (price ? ` · ${fiat(amount)}` : '');
  step('step-address');
  if (!$('donor').value) {
    try { $('donor').value = localStorage.getItem(saved) ?? ''; } catch { /* Private browsing. */ }
  }
  void validate();
  $('donor').focus();
});

// The refund address. Its checksum catches typing errors, and the answer names
// the end of the address so that it can be compared with the wallet.
async function validate() {
  const text = $('donor').value.trim();
  donor = undefined;
  let message = '';
  if (text) {
    try {
      const address = await checkAddress(text);
      if ($('donor').value.trim() !== text) return;
      donor = address;
      message = `✓ Valid address, ending in ${address.slice(-6)}`;
    } catch (error) { message = error.message; }
  }
  $('donor-check').textContent = message;
  $('donor-check').classList.toggle('bad', Boolean(text) && !donor);
  $('pay-button').disabled = busy || !donor || !$('mine').checked;
}
$('donor').addEventListener('input', validate);
$('mine').addEventListener('change', validate);
$('paste').addEventListener('click', async () => {
  try {
    $('donor').value = (await navigator.clipboard.readText()).trim();
    await validate();
  } catch { $('donor').focus(); }
});
$('back-to-amount').addEventListener('click', () => step('step-amount'));
$('back-to-address').addEventListener('click', () => { watched = undefined; step('step-amount'); });

$('step-address').addEventListener('submit', async event => {
  event.preventDefault();
  if (busy || !donor || !$('mine').checked) return;
  busy = true;
  $('pay-button').disabled = true;
  $('pay-button').textContent = 'Preparing…';
  notify('address-error', '');
  try {
    const before = await call('inspect', { donor });
    const data = await call('prepare', { donor, amount });
    try { localStorage.setItem(saved, data.donor); } catch { /* Private browsing. */ }
    $('payment').textContent = fmt(data.payment);
    $('payment-detail').textContent = `${fmt(amount)} pledge + ${fmt(data.payment - amount)} network costs`;
    $('deposit').value = data.deposit;
    $('wallet-link').href = data.uri;
    $('qr').replaceChildren(new DOMParser().parseFromString(data.qr, 'image/svg+xml').documentElement);
    $('refund-to').textContent = `Refunds go to the address ending in ${data.donor.slice(-6)}.`;
    $('payment-status').textContent = 'Waiting for your payment…';
    $('lookup-address').value = data.donor;
    watched = { donor: data.donor, credited: before.credited.length, known: before.pending.map(coin => coin.id) };
    step('step-payment');
  } catch (error) { notify('address-error', error.message, true); }
  finally {
    busy = false;
    $('pay-button').textContent = 'Continue to payment';
    $('pay-button').disabled = !donor;
  }
});

// Follows the payment that was just prepared until it counts. Whatever amount
// arrives is the pledge, so the page reports what it saw.
async function watch() {
  if (!watched || busy || document.hidden) return;
  const current = watched;
  try {
    const status = await call('inspect', { donor: current.donor });
    if (watched !== current) return;
    const fresh = status.pending.filter(coin => !current.known.includes(coin.id));
    if (status.credited.length > current.credited) {
      $('payment-status').textContent = 'Your pledge is in the campaign. Thank you!';
      watched = undefined;
      void refresh();
    } else if (fresh.length) {
      const sum = fresh.reduce((total, coin) => total + coin.amount, 0);
      $('payment-status').textContent = sum < campaign.minimum + campaign.cost
        ? `Received ${fmt(sum)} ${unit()}, below the minimum. It does not count as a pledge, and you can get it back after the campaign ends.`
        : `Received ${fmt(sum)} ${unit()}. It joins the campaign after the next block, usually within 10 minutes. ` +
          (standalone ? 'Leave this page open, or open it again later on this device.' : 'You can close this page.');
    }
  } catch { /* The next round tries again. */ }
}

async function copy(button, text, field) {
  const label = button.textContent;
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = 'Copied ✓';
    setTimeout(() => { button.textContent = label; }, 1500);
  } catch { field?.select(); }
}
$('copy').addEventListener('click', event => copy(event.target, $('deposit').value, $('deposit')));
$('copy-amount').addEventListener('click', event => copy(event.target, $('payment').textContent));

function timeLeft(deadline) {
  const seconds = deadline - Date.now() / 1000;
  if (seconds <= 0) return 'Ended';
  const [size, name] = seconds > 172800 ? [86400, 'days'] : seconds > 7200 ? [3600, 'hours'] : [60, 'minutes'];
  return `Expires in ${Math.ceil(seconds / size)} ${name}`;
}

function show() {
  const { network, config, phase, total, goal, waiting, pledges, txid, seedAddress } = campaign;
  document.querySelectorAll('[data-unit]').forEach(elem => { elem.textContent = network.unit; });
  $('network').textContent = network.label + ' · test coins';
  $('network').hidden = network.name === 'mainnet';
  $('donor').placeholder = $('lookup-address').placeholder = network.prefix + ':q…';
  $('total').textContent = shown(total);
  $('goal').textContent = shown(goal);
  $('bar').style.width = Math.min(100, total / goal * 100) + '%';
  $('progress').setAttribute('aria-valuenow', Math.floor(total / goal * 100));
  $('deadline').textContent = phase === 'active' ? timeLeft(config.deadline) : phase === 'expired' ? 'Ended' : '';
  $('phase').textContent = phase === 'active' && waiting ? `${fmt(waiting)} ${network.unit} more received, waiting for a block` : phases[phase];
  $('pledge').hidden = phase !== 'active';
  $('settlement').hidden = !txid;
  if (txid) $('settlement').href = network.explorer + encodeURIComponent(txid);
  $('setup').hidden = Boolean(config);
  $('seed').textContent = seedAddress ?? '';
  $('config').hidden = !config;
  $('manifest').textContent = config ? JSON.stringify(config, null, 2) : '';

  $('count').textContent = pledges.length;
  $('count-label').textContent = pledges.length === 1 ? 'Contributor' : 'Contributors';
  $('empty').hidden = pledges.length > 0;
  $('contributors').replaceChildren(...pledges.toSorted((a, b) => b.amount - a.amount).map(pledge => {
    const item = document.createElement('li');
    for (const [className, text] of [
      ['percent', Math.round(pledge.amount / goal * 100) + '%'],
      ['name', '…' + pledge.donor.slice(-6)],
      ['sum', `${shown(pledge.amount)} ${network.unit}`],
    ]) {
      const part = document.createElement('span');
      part.className = className;
      part.textContent = text;
      item.append(part);
    }
    return item;
  }));
}

async function refresh() {
  try {
    const first = !campaign;
    campaign = await call('campaign');
    show();
    if (!campaign.chainReady) $('phase').textContent = 'Connecting to the network…';
    if (first) setAmount(Math.min(roundAmount(1e8), remaining()));
    else if (!$('step-amount').hidden && document.activeElement !== $('amount')) setAmount(amount);
  } catch {
    $('phase').textContent = 'The network did not answer. Trying again…';
  }
}

async function lookup(action) {
  if (busy) return;
  busy = true;
  $('inspect').disabled = $('refund').disabled = true;
  $('refund-link').hidden = true;
  try {
    const address = await checkAddress($('lookup-address').value);
    const status = await call(action, { donor: address });
    if (status.txid) {
      $('refund-link').href = campaign.network.explorer + encodeURIComponent(status.txid);
      $('refund-link').hidden = false;
      notify('lookup-message', 'Sent to your address. If you made several pledges, check again for the next one.');
      $('refund').hidden = true;
    } else {
      const sum = list => fmt(list.reduce((total, value) => total + value, 0));
      const parts = [];
      if (status.credited.length) parts.push(`In the campaign: ${sum(status.credited)} ${unit()}.`);
      if (status.pending.length) parts.push(`Received, not added yet: ${sum(status.pending.map(coin => coin.amount))} ${unit()}.`);
      notify('lookup-message', parts.join(' ') || 'No pledge was found for this address.');
      $('refund').hidden = !status.refundable;
      $('refund').textContent = status.paid ? 'Return the leftover network costs' : 'Send the refund to my address';
    }
  } catch (error) { notify('lookup-message', error.message, true); }
  finally {
    busy = false;
    $('inspect').disabled = $('refund').disabled = false;
  }
}
$('lookup').addEventListener('submit', event => { event.preventDefault(); void lookup('inspect'); });
$('refund').addEventListener('click', () => void lookup('refund'));
$('lookup-address').addEventListener('input', () => {
  $('refund').hidden = $('refund-link').hidden = true;
  notify('lookup-message', '');
});

// Only a reference next to the amount. The page works without it.
async function updatePrice() {
  try {
    const rates = await (await fetch('https://bitpay.com/api/rates/BCH')).json();
    price = rates.find(({ code }) => code === 'USD')?.rate;
    if (campaign && !$('step-amount').hidden) setAmount(amount, 'field');
  } catch { /* No reference. */ }
}

void updatePrice();
await refresh();
setInterval(refresh, 10000);
setInterval(watch, 10000);
setInterval(updatePrice, 600000);
