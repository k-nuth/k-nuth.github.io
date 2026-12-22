import { call, checkAddress, standalone } from './api.js';
import { follow, startFollowing } from './follow.js';
import { amountToSlider, formatAmount as fmt, parseAmount, roundAmount, sliderToAmount } from './scale.js';

const $ = id => document.getElementById(id);
const shown = sats => (sats / 1e8).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: sats % 1e6 ? 8 : 2 });
const phases = {
  setup: 'Waiting for activation', active: '', closing: 'The campaign has ended. Counting the last payments…', settling: 'Goal reached. Paying out…',
  funded: 'Goal reached. Thank you!', expired: 'The campaign ended below its goal. Every pledge can go back to its wallet.',
};
let campaign;
let price;
let amount;
let watched;
let busy = false;
// The pledge on the screen, with everything it was prepared with: wallet, terms,
// amount and address. A step that finishes after the visitor has moved on finds
// another pledge here and changes nothing.
let pledge;
let walletCode;
const loadWallet = () => walletCode ??= import('./wallet.js').catch(error => { walletCode = undefined; throw error; });

const unit = () => campaign.network.unit;
const remaining = () => Math.max(campaign.minimum, campaign.goal - campaign.total - campaign.waiting);
const fiat = sats => price ? (sats / 1e8 * price).toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: sats * price < 1e10 ? 2 : 0 }) : '';

function notify(id, message, error = false) {
  $(id).textContent = message;
  $(id).classList.toggle('error', error);
  $(id).hidden = !message;
}

function step(name) {
  for (const id of ['step-amount', 'step-connect', 'step-payment']) $(id).hidden = id !== name;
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
const svg = text => new DOMParser().parseFromString(text, 'image/svg+xml').documentElement;

$('step-amount').addEventListener('submit', event => {
  event.preventDefault();
  if ($('pledge-button').disabled) return;
  void begin({ amount });
});
document.querySelectorAll('[data-back]').forEach(button => button.addEventListener('click', () => {
  pledge = watched = undefined;
  step('step-amount');
}));

// Connects the wallet if none is connected, then shows the pledge to approve.
async function begin(current) {
  pledge = current;
  const stale = () => pledge !== current;
  $('connect-qr').replaceChildren();
  $('connect-buttons').hidden = true;
  $('connect-status').textContent = 'Preparing the connection…';
  step('step-connect');
  try {
    const code = await loadWallet();
    const { config } = campaign;
    let wallet = await code.connected();
    if (stale()) return;
    if (!wallet) {
      wallet = await code.connect(({ uri, qr }) => {
        if (stale()) return;
        $('connect-qr').replaceChildren(svg(qr));
        $('open-wallet').href = uri;
        $('connect-buttons').hidden = false;
        $('connect-status').textContent = 'Waiting for your wallet…';
      });
      if (stale()) return;
    }
    const [before, data] = [await call('inspect', { donor: wallet.address }), await call('prepare', { donor: wallet.address, amount: current.amount })];
    if (stale()) return;
    if (!before.complete) throw new Error('The network did not answer. Go back to try again.');
    Object.assign(current, { wallet, config, deposit: data.deposit, payment: data.payment });
    $('chosen').textContent = `${fmt(current.amount)} ${unit()}` + (price ? ` · ${fiat(current.amount)}` : '');
    $('payment-detail').textContent = `Plus ${fmt(data.payment - current.amount)} ${unit()} of network costs`;
    $('wallet-name').textContent = wallet.name;
    $('refund-to').textContent = data.donor;
    $('pay-button').textContent = `Approve in ${wallet.name}`;
    $('pay-button').hidden = $('pay-button').disabled = false;
    $('payment').textContent = `${fmt(data.payment)} ${unit()}`;
    $('deposit').value = data.deposit;
    $('qr').replaceChildren(svg(data.qr));
    $('by-hand').hidden = $('by-hand').open = false;
    notify('payment-status', '');
    $('lookup-address').value = data.donor;
    watched = { donor: data.donor, start: startFollowing(before) };
    step('step-payment');
  } catch (error) {
    if (stale()) return;
    $('connect-qr').replaceChildren();
    $('connect-buttons').hidden = true;
    $('connect-status').textContent = /reject/i.test(error.message) ? 'The wallet rejected the connection. Go back to try again.'
      : /expire/i.test(error.message) ? 'The code expired. Go back to get a new one.' : error.message;
  }
}

$('pay-button').addEventListener('click', async () => {
  const current = pledge;
  $('pay-button').disabled = true;
  $('by-hand').hidden = true;
  notify('payment-status', `Approve the payment in ${current.wallet.name}…`);
  try {
    const payment = await (await loadWallet()).pay(current.wallet, current.config, current.amount, current.deposit,
      () => pledge === current && campaign.phase === 'active');
    if (pledge !== current) {
      // The wallet had sent it before the visitor went back.
      notify('amount-error', `Your wallet sent the earlier pledge of ${fmt(current.amount)} ${unit()} anyway.`);
      return;
    }
    current.sent = true;
    if (watched) Object.assign(watched, { payment, amount: current.amount });
    notify('payment-status', 'Payment sent. Checking it…');
    void watch();
  } catch (error) {
    if (pledge !== current) return;
    $('pay-button').disabled = $('by-hand').hidden = false;
    if (error.short) {
      $('by-hand').open = true;
      notify('payment-status', 'The connected address does not have enough coins. If your wallet keeps them in other addresses, pay with the QR code below.');
    } else notify('payment-status', error.message, true);
  }
});
$('disconnect').addEventListener('click', async () => {
  const { wallet: { topic }, amount: chosen } = pledge;
  pledge = watched = undefined;
  await (await loadWallet()).disconnect(topic);
  void begin({ amount: chosen });
});

// Follows the payment that was just prepared until it counts.
async function watch() {
  if (!watched || busy || document.hidden) return;
  const current = watched;
  try {
    const { payment } = current;
    const status = await call('inspect', { donor: current.donor, payment });
    if (watched !== current || !status.complete || payment !== current.payment) return;
    let state = status.payment;
    let small = 0;
    if (!payment) {
      // Paid by hand: from here on it is known which payment it is.
      const found = follow(current.start, status, campaign);
      small = found.small;
      if (found.joining) {
        Object.assign(current, { payment: found.joining.id, amount: found.joining.amount - campaign.cost });
        pledge.sent = true;
        state = 'pending';
      } else if (found.credited) {
        current.amount = found.credited;
        state = 'credited';
      }
    }
    const back = 'The campaign closed before your payment could join it.';
    if (state === 'credited') {
      finish(`Your pledge of ${fmt(current.amount)} ${unit()} is in the campaign. Thank you!`);
      watched = undefined;
      void refresh();
    } else if (state === 'returned') {
      finish(`${back} The payment went back to your wallet, less its network cost.`);
      watched = undefined;
    } else if (state === 'pending' && ['funded', 'expired'].includes(campaign.phase)) {
      // It can go back right now.
      if (status.refundable) await call('refund', { donor: current.donor }).catch(() => {});
      finish(`${back} It goes back to your wallet, less its network cost.`);
    } else if (state === 'pending') {
      finish(`Payment received. Your pledge of ${fmt(current.amount)} ${unit()} joins the campaign after the next block, usually within 10 minutes. ` +
        (standalone ? 'Leave this page open' + (campaign.stored ? ', or open it again later on this device.' : ' until then: this browser does not let it remember your pledge.')
          : 'You can close this page.'));
    } else if (small) {
      finish(`Received ${fmt(small)} ${unit()}, below the minimum. It does not count as a pledge. ` +
        'You can ask for it back after the campaign ends, unless it is too small to pay for its own transaction.');
    }
  } catch { /* The next round tries again. */ }
}

// Once a payment is seen there is nothing left to approve.
function finish(message) {
  $('pay-button').hidden = $('by-hand').hidden = true;
  notify('payment-status', message);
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
$('copy-amount').addEventListener('click', event => copy(event.target, fmt(pledge.payment)));
$('copy-link').addEventListener('click', event => copy(event.target, $('open-wallet').href));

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
  $('lookup-address').placeholder = network.prefix + ':q…';
  $('total').textContent = shown(total);
  $('goal').textContent = shown(goal);
  $('bar').style.width = Math.min(100, total / goal * 100) + '%';
  $('progress').setAttribute('aria-valuenow', Math.floor(total / goal * 100));
  $('deadline').textContent = phase === 'active' ? timeLeft(config.deadline) : phase === 'expired' ? 'Ended' : '';
  $('phase').textContent = phase === 'active' && waiting ? `${fmt(waiting)} ${network.unit} more received, waiting for a block` : phases[phase];
  // Whoever has just paid keeps seeing what became of it.
  $('pledge').hidden = phase !== 'active' && !pledge?.sent;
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
    const terms = JSON.stringify(campaign?.config);
    campaign = await call('campaign');
    // Whatever was prepared for other terms is not valid any more.
    if (!first && terms !== JSON.stringify(campaign.config)) {
      pledge = watched = undefined;
      step('step-amount');
    }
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
      if (status.credited.length) parts.push(`In the campaign: ${sum(status.credited.map(({ amount: value }) => value))} ${unit()}.`);
      if (!status.complete) parts.push('The network did not return the whole campaign, so something may be missing. Try again in a minute.');
      if (status.pending.length) parts.push(`Received, not added yet: ${sum(status.pending.map(coin => coin.amount))} ${unit()}.`);
      const paid = campaign.phase === 'funded' ? campaign.pledges.filter(({ donor }) => donor === address) : [];
      if (paid.length && !status.credited.length) parts.push(`Your pledge of ${sum(paid.map(({ amount: value }) => value))} ${unit()} was paid to Knuth when the campaign reached its goal.`);
      notify('lookup-message', parts.join(' ') || 'No pledge was found for this address.');
      $('refund').hidden = !status.refundable;
      $('refund').textContent = status.leftover ? 'Return the leftover network costs' : 'Send the refund to my address';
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
