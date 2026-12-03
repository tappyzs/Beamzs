// Beamzs shared UI: header, icons, sakura background, saved dashboard choice.
(() => {
  const ICON = 'https://i.ibb.co/ZzfFMM0F/icon.png';
  const DISCORD = 'https://discord.gg/tQsZmfKZS8';
  const WS = {
    logged: { name: 'Logged', url: 'https://www.logged.tg/auth/beamzs' },
    shockify: { name: 'Shockify', url: 'https://shockify.st/?code=OTE1NDIzNjE2NDk2NzA5MDQ2OF8xNzA1Njk5MTY3NDQ5MTk5MTQw' }
  };
  const ls = {
    get: k => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch {} }
  };
  const getWs = () => { const v = ls.get('beamzs_ws'); return WS[v] ? v : null; };
  const I = {
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14-4L4 9"/><path d="M4 4v5h5"/><path d="M4 13a8 8 0 0 0 14 4l2-2"/><path d="M20 20v-5h-5"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    out: '<path d="M7 17L17 7"/><path d="M8 7h9v9"/>',
    arrow: '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>'
  };
  const DPATH = 'M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z';
  const svg = n => n === 'discord'
    ? `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${DPATH}"/></svg>`
    : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
  const TABS = [
    ['home', 'Overview', 'home', 'home.html'],
    ['shortener', 'URL shortener', 'link', 'shortener.html'],
    ['refresh', 'Refresh tool', 'refresh', 'refresh.html'],
    ['dashboards', 'Dashboards', 'grid', 'dashboards.html']
  ];
  const page = document.body.dataset.page;
  if (page === 'gate' && getWs() && !location.search.includes('change')) { location.replace('home.html'); return; }

  if (page && page !== 'gate') {
    const bar = document.createElement('header');
    bar.className = 'bar';
    bar.innerHTML =
      `<a class="logo" href="home.html"><img src="${ICON}" alt=""><span>Beamzs</span></a>` +
      `<nav aria-label="Main">${TABS.map(([id, label, icon, href]) =>
        `<a href="${href}"${id === page ? ' aria-current="page"' : ''}>${svg(icon)}<span>${label}</span></a>`).join('')}</nav>` +
      `<div class="bar-end"><a class="btn discord" href="${DISCORD}" target="_blank" rel="noopener" aria-label="Discord">${svg('discord')}<span>Discord</span></a></div>`;
    document.body.prepend(bar);
  }

  // Live cherry-blossom background: swaying trees + falling petals.
  const sakura = () => {
    const cv = document.createElement('canvas');
    cv.id = 'sakura';
    cv.setAttribute('aria-hidden', 'true');
    document.body.prepend(cv);
    const g = cv.getContext('2d');
    if (!g) return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const light = matchMedia('(prefers-color-scheme: light)');
    let seed = 11;
    const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    const R = Array.from({ length: 4000 }, rand);
    let ri = 0;
    const r = () => R[ri++ % 4000];
    const P = ['255,143,178', '255,182,206', '240,98,146'];
    const petals = Array.from({ length: 42 }, () => ({ x: rand(), y: rand(), s: 4 + rand() * 5, v: .25 + rand() * .5, ph: rand() * 6.28, rot: rand() * 6.28 }));
    let W, H, dpr;
    const fit = () => {
      dpr = Math.min(devicePixelRatio || 1, 1.5);
      W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
    };
    const branch = (x, y, a, len, w, d, t) => {
      if (!calm) a += Math.sin(t * .7 + d * .5 + x * .003) * .025 * (d + 1);
      const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
      g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke();
      if (d >= 6) {
        for (let i = 0; i < 2; i++) {
          g.fillStyle = `rgba(${P[(r() * 3) | 0]},.55)`;
          g.beginPath(); g.arc(x2 + (r() - .5) * 26, y2 + (r() - .5) * 26, 5 + r() * 8, 0, 6.283); g.fill();
        }
      }
      if (d < 7) {
        const n = r() < .25 ? 3 : 2;
        for (let i = 0; i < n; i++) {
          const da = (i - (n - 1) / 2) * (.55 + r() * .3) + (r() - .5) * .2;
          branch(x2, y2, a + da, len * (.7 + r() * .12), w * .68, d + 1, t);
        }
      }
    };
    const draw = (t, dt) => {
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, W, H);
      g.lineCap = 'round';
      g.strokeStyle = light.matches ? 'rgba(120,50,75,.55)' : 'rgba(175,85,115,.5)';
      ri = 0; branch(W * .1, H + 8, -1.67, H * .17, Math.max(8, H * .02), 0, t);
      ri = 1500; branch(W * .94, H + 8, -1.45, H * .13, Math.max(6, H * .015), 0, t + 2);
      g.fillStyle = 'rgba(255,170,200,.7)';
      for (const p of petals) {
        if (!calm) { p.y += p.v * dt * .15; if (p.y > 1.05) { p.y = -.05; p.x = rand(); } }
        const x = (((p.x * W + Math.sin(t + p.ph) * 28 + p.y * H * .3) % W) + W) % W;
        g.beginPath(); g.ellipse(x, p.y * H, p.s, p.s * .55, p.rot + t * .9, 0, 6.283); g.fill();
      }
    };
    fit();
    addEventListener('resize', () => { fit(); if (calm) draw(0, 0); });
    if (calm) { draw(0, 0); return; }
    let last = 0;
    const loop = ms => { const dt = Math.min((ms - last) / 1000, .1); last = ms; draw(ms / 1000, dt); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  };
  sakura();

  document.addEventListener('DOMContentLoaded', () => {
    const $ = id => document.getElementById(id);
    document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = svg(el.dataset.icon); });
    document.querySelectorAll('[data-reload]').forEach(b => b.addEventListener('click', () => {
      const f = document.querySelector('.embed iframe');
      if (f) f.src = f.src;
    }));
    document.querySelectorAll('[data-ws]').forEach(a => a.addEventListener('click', () => ls.set('beamzs_ws', a.dataset.ws)));

    const ws = getWs();
    if ($('dashBtn') && ws) {
      $('dashBtn').textContent = 'Open ' + WS[ws].name;
      $('dashBtn').href = 'dashboards.html';
      $('wsTitle').textContent = WS[ws].name + ' dashboard';
      $('wsLine').textContent = 'Your saved dashboard. Opens right here in Beamzs.';
    }

    const frame = $('dashFrame');
    if (frame) {
      const open = $('dashOpen');
      const show = k => {
        frame.src = WS[k].url;
        open.href = WS[k].url;
        document.querySelectorAll('[data-pick]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.pick === k)));
      };
      document.querySelectorAll('[data-pick]').forEach(b => b.addEventListener('click', () => { ls.set('beamzs_ws', b.dataset.pick); show(b.dataset.pick); }));
      show(getWs() || 'logged');
    }
  });
})();
