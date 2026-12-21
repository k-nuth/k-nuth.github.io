// A block reaches Knuth and fans out to its peers.
(() => {
  const preview = new URLSearchParams(location.search).get('splash') === 'replay';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches || location.hash) return;
  try {
    if (!preview && sessionStorage.getItem('kth-intro')) return;
  } catch {}

  const layer = document.createElement('div');
  layer.id = 'kth-intro';
  layer.setAttribute('aria-hidden', 'true');
  layer.innerHTML = '<canvas></canvas><div><img src="./img/logo-white.svg" alt=""><span>Bitcoin Cash</span></div>';
  const canvas = layer.firstChild;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const logo = layer.querySelector('img');
  const events = new AbortController();
  const options = {signal: events.signal};
  function dismiss() {
    events.abort();
    layer.remove();
  }
  for (const event of ['pointerdown', 'keydown', 'wheel', 'pagehide']) {
    window.addEventListener(event, dismiss, options);
  }
  reduced.addEventListener('change', dismiss, options);
  logo.addEventListener('error', dismiss, options);
  layer.addEventListener('animationend', event => {
    if (event.target === layer) dismiss();
  }, options);

  // Deterministic, slightly irregular rings leave clear space around the wordmark.
  const rings = [];
  const count = 18;
  for (let r = 0; r < 8; ++r) {
    const ring = [];
    for (let i = 0; i < count; ++i) {
      const angle = 2 * Math.PI * (i + (r % 2) * 0.5 + 0.16 * Math.sin(i*15+r*8)) / count;
      const radius = 175 + r*93 + (15+r*4)*Math.sin(i*79+r*11);
      ring.push([Math.cos(angle)*radius, Math.sin(angle)*radius*0.86]);
    }
    rings.push(ring);
  }
  function resize() {
    const ratio = Math.min(devicePixelRatio, 2);
    canvas.width = innerWidth * ratio;
    canvas.height = innerHeight * ratio;
    const scale = ratio * Math.min(1.35, innerWidth/590, innerHeight/520);
    ctx.setTransform(scale, 0, 0, scale, canvas.width/2, canvas.height/2);
  }
  window.addEventListener('resize', resize, options);
  resize();
  const started = performance.now();
  function draw(now) {
    if (events.signal.aborted) return;
    const t = now - started;
    if (t >= 1850) return dismiss();
    ctx.save();
    ctx.resetTransform();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
    const wave = (t - 550) / 152;
    for (let r = 0; r < rings.length; ++r) {
      const fade = 1 - r/8;
      rings[r].forEach(([x,y], i) => {
        const arrival = wave - r - 0.25*Math.sin(i*7);
        const incoming = i === 9 && t < 550;
        const age = incoming ? (t-550)/112 + r : arrival;
        const light = Math.max(0, 1-Math.abs(age));
        function link([u,v], pulse) {
          ctx.beginPath();
          ctx.moveTo(x,y);
          ctx.lineTo(u,v);
          ctx.lineWidth = 0.9;
          ctx.strokeStyle = 'rgba(161,123,255,' + fade*(0.2+light*0.37) + ')';
          ctx.stroke();
          if (!pulse) return;
          const head = age;
          if (head < 0 || head > 1) return;
          const endX = x+(u-x)*head, endY = y+(v-y)*head;
          const trail = ctx.createLinearGradient(x,y,u,v);
          trail.addColorStop(Math.max(0,head-0.65),'rgba(159, 93, 255, 0)');
          trail.addColorStop(head,'#e1ceff');
          ctx.strokeStyle = trail;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(x,y);
          ctx.lineTo(endX,endY);
          ctx.stroke();
          ctx.fillStyle = '#f6edff';
          ctx.beginPath();
          ctx.arc(endX,endY,1.8,0,Math.PI*2);
          ctx.fill();
        }
        link(rings[r][(i+1)%count], false);
        if (r+1 < rings.length) {
          link(rings[r+1][i], !incoming);
          link(rings[r+1][(i+(r%2 ? 1 : -1)+count)%count], false);
        }
        if (incoming && r > 0) link(rings[r-1][i], true);
        const size = 1.4 + (i*3+r*5)%7*0.29 + light*2;
        ctx.fillStyle = 'rgba(209,187,255,' + Math.min(1,fade*0.7+light) + ')';
        ctx.shadowColor = '#ac72ff';
        ctx.shadowBlur = 7+light*22;
        ctx.beginPath();
        ctx.arc(x,y,size,0,Math.PI*2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });
    }
    requestAnimationFrame(draw);
  }
  document.body.append(layer);
  try { sessionStorage.setItem('kth-intro', '1'); } catch {}
  requestAnimationFrame(draw);
})();
