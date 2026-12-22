import { call, standalone } from './api.js';

const $ = id => document.getElementById(id);
const fmt = value => (value / 100_000_000).toLocaleString('en-US', { maximumFractionDigits: 8, useGrouping: false });
const phases = {
  setup: 'Waiting for activation', active: 'Open', settling: 'Paying out',
  funded: 'Goal reached', expired: 'Ended below the goal',
};
let campaign;
let preparing = false;
let consulting = false;
let watched;

function notify(id, message, error = false) {
  const elem = $(id);
  elem.textContent = message;
  elem.classList.toggle('error', error);
  elem.hidden = !message;
}

async function refresh() {
  try {
    campaign = await call('campaign');
    const { network, config, chainReady, phase, total, goal, cost, minimum, seedAddress, txid, contributions, waiting } = campaign;
    document.querySelectorAll('[data-unit]').forEach(elem => { elem.textContent = network.unit; });
    $('network').textContent = network.label + ' · test coins';
    $('network').hidden = network.name === 'mainnet';
    $('donor').placeholder = $('lookup-address').placeholder = network.prefix + ':q…';
    $('total').textContent = fmt(total);
    $('goal').textContent = `of ${fmt(goal)} ${network.unit}`;
    $('progress').value = Math.min(1, total / goal);
    const pledges = contributions ? ` · ${contributions} ${contributions === 1 ? 'pledge' : 'pledges'}` : '';
    $('phase').textContent = chainReady ? phases[phase] + pledges : 'Connecting…';
    $('deadline').textContent = config ? (phase === 'active' ? 'Ends ' : 'End date: ') + new Date(config.deadline * 1000).toLocaleString('en-GB', {
      day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit',
    }) : '';
    $('waiting').hidden = !waiting || phase !== 'active';
    $('waiting').textContent = `${fmt(waiting)} ${network.unit} more received, waiting to be added.`;
    $('setup').hidden = !!config;
    $('seed').textContent = seedAddress;
    $('config').hidden = !config;
    $('manifest').textContent = config ? JSON.stringify(config, null, 2) : '';
    $('limits').textContent = `At least ${fmt(minimum)} ${network.unit}. The payment adds ${fmt(cost)} ${network.unit} for network costs.`;
    $('prepare-button').disabled = preparing || !chainReady || phase !== 'active';
    $('remaining').disabled = !chainReady || phase !== 'active';
    $('settlement').hidden = phase !== 'funded' || !txid;
    if (txid) $('settlement').href = network.explorer + encodeURIComponent(txid);
  } catch {
    $('phase').textContent = 'The campaign did not answer';
    $('prepare-button').disabled = true;
  }
}

function amountInSats(s) {
  if (!/^\d{1,8}(?:\.\d{1,8})?$/.test(s)) return NaN;
  const [whole, fraction = ''] = s.split('.');
  return Number(whole) * 100_000_000 + Number(fraction.padEnd(8, '0'));
}

$('remaining').addEventListener('click', () => {
  if (campaign) $('amount').value = fmt(Math.max(campaign.minimum, campaign.goal - campaign.total - campaign.waiting));
});

$('prepare').addEventListener('submit', async event => {
  event.preventDefault();
  if (preparing) return;
  preparing = true;
  $('prepare-button').disabled = true;
  $('payment').hidden = true;
  watched = undefined;
  const donor = $('donor').value.trim();
  const amount = amountInSats($('amount').value.trim().replace(',', '.'));
  try {
    const before = await call('inspect', { donor });
    const data = await call('prepare', { donor, amount });
    $('selected').textContent = fmt(data.payment);
    $('deposit').value = data.deposit;
    $('wallet-link').href = data.uri;
    $('qr').replaceChildren(new DOMParser().parseFromString(data.qr, 'image/svg+xml').documentElement);
    $('lookup-address').value = data.donor;
    $('payment').hidden = false;
    $('payment-status').textContent = 'Waiting for your payment…';
    watched = { donor: data.donor, credited: before.credited.length, known: before.pending.map(coin => coin.id) };
    notify('message', '');
  } catch (error) { notify('message', error.message, true); }
  finally { preparing = false; await refresh(); }
});

// Follows the payment that was just prepared until it counts.
async function watch() {
  if (!watched || consulting || document.hidden) return;
  const { donor, credited, known } = watched;
  try {
    const status = await call('inspect', { donor });
    if (watched?.donor !== donor) return;
    if (status.credited.length > credited) {
      $('payment-status').textContent = 'Your pledge is in the campaign. Thank you!';
      watched = undefined;
    } else if (status.pending.some(coin => !known.includes(coin.id))) {
      $('payment-status').textContent = 'Payment received. It joins the campaign after the next block, usually within 10 minutes. ' +
        (standalone ? 'Leave this page open, or open it again later on this device.' : 'You can close this page.');
    }
  } catch { /* The next round tries again. */ }
}

async function copy(text, field) {
  try {
    await navigator.clipboard.writeText(text);
    notify('message', 'Copied.');
  } catch {
    field?.focus();
    field?.select();
    notify('message', 'Select the text and copy it.');
  }
}
$('copy').addEventListener('click', () => copy($('deposit').value, $('deposit')));
$('copy-amount').addEventListener('click', () => copy($('selected').textContent));

$('lookup-address').addEventListener('input', () => {
  $('refund').hidden = true;
  $('refund-link').hidden = true;
  notify('lookup-message', '');
});

async function lookup(action) {
  if (consulting) return;
  consulting = true;
  $('inspect').disabled = $('refund').disabled = true;
  $('refund-link').hidden = true;
  const donor = $('lookup-address').value.trim();
  try {
    const status = await call(action, { donor });
    if ($('lookup-address').value.trim() !== donor) return;
    const { unit, explorer } = campaign.network;
    if (status.txid) {
      $('refund-link').href = explorer + encodeURIComponent(status.txid);
      $('refund-link').hidden = false;
      notify('lookup-message', 'Sent to your address. If you made several pledges, check again for the next one.');
      $('refund').hidden = true;
    } else {
      const counts = [];
      if (status.credited.length) counts.push(`In the campaign: ${fmt(status.credited.reduce((sum, amount) => sum + amount, 0))} ${unit}`);
      if (status.pending.length) counts.push(`Received, not added yet: ${fmt(status.pending.reduce((sum, coin) => sum + coin.amount, 0))} ${unit}`);
      notify('lookup-message', counts.join(' · ') || 'No pledge was found for this address.');
      $('refund').hidden = !status.refundable;
      $('refund').textContent = status.paid ? 'Return the leftover network costs to my address' : 'Send the refund to my address';
    }
  } catch (error) { notify('lookup-message', error.message, true); }
  finally {
    consulting = false;
    $('inspect').disabled = $('refund').disabled = false;
  }
}

$('lookup').addEventListener('submit', event => { event.preventDefault(); void lookup('inspect'); });
$('refund').addEventListener('click', () => void lookup('refund'));
await refresh();
setInterval(refresh, 6000);
setInterval(watch, 10000);
