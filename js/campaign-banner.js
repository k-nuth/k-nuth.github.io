// Shows the funding banner while a Flipstarter campaign is open.
(() => {
  const backend = 'https://backend.kth.cash/campaign/';
  const campaignPage = 'https://fund.kth.cash/';
  const banner = document.getElementById('campaign-banner');
  if (!banner) return;

  const fetchJson = async (url) => {
    const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  };

  const timeLeft = (seconds) => {
    const plural = (n, unit) => `${n} ${unit}${n === 1 ? '' : 's'} left`;
    if (seconds >= 2 * 86400) return plural(Math.floor(seconds / 86400), 'day');
    if (seconds >= 3600) return plural(Math.floor(seconds / 3600), 'hour');
    return plural(Math.max(1, Math.floor(seconds / 60)), 'minute');
  };

  const hide = () => {
    banner.hidden = true;
    document.body.classList.remove('has-campaign-banner');
  };

  const show = async () => {
    const now = Date.now() / 1000;
    const list = (await fetchJson(backend)).campaign ?? [];
    const open = list
      .filter((c) => c.starts <= now && now < c.expires)
      .sort((a, b) => b.campaign_id - a.campaign_id)[0];
    if (!open) return;

    const detail = await fetchJson(backend + open.campaign_id);
    if (detail.campaign?.fullfillment_id != null) return;

    const requested = detail.recipients.reduce((sum, r) => sum + r.recipient_satoshis, 0);
    const pledged = detail.contributions
      .filter((c) => c.revocation_id == null)
      .reduce((sum, c) => sum + c.satoshis, 0);
    if (!(requested > 0)) return;
    const percent = Math.min(100, (pledged / requested) * 100);

    banner.href = campaignPage + open.campaign_id;
    banner.querySelector('.campaign-banner-title').textContent = open.title;
    const stats = banner.querySelector('.campaign-banner-stats');
    const render = () => {
      const seconds = open.expires - Date.now() / 1000;
      if (seconds <= 0) return hide();
      stats.textContent = `${percent.toFixed(percent < 10 ? 1 : 0)}% funded · ${timeLeft(seconds)}`;
    };
    render();
    banner.hidden = false;
    document.body.classList.add('has-campaign-banner');
    setInterval(render, 60000);
  };

  show().catch(() => {});
})();
