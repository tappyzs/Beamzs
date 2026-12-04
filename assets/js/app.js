// Beamzs shared UI: header, icons, saved dashboard pick.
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
    arrow: '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',
    chat: '<path d="M4 4h16v12H9l-5 4z"/>'
  };
  const svg = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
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
      `<div class="bar-end"><a class="btn" href="${DISCORD}" target="_blank" rel="noopener">${svg('chat')}<span>Community</span></a></div>`;
    document.body.prepend(bar);
  }

  document.addEventListener('DOMContentLoaded', () => {
    const $ = id => document.getElementById(id);
    document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = svg(el.dataset.icon); });
    document.querySelectorAll('[data-reload]').forEach(b => b.addEventListener('click', () => {
      const f = document.querySelector('.embed iframe');
      if (f) f.src = f.src;
    }));
    document.querySelectorAll('[data-ws]').forEach(a => a.addEventListener('click', () => ls.set('beamzs_ws', a.dataset.ws)));

    const ws = getWs();
    const dashBtn = $('dashBtn');
    if (dashBtn) {
      if (ws) {
        dashBtn.textContent = 'Open ' + WS[ws].name;
        dashBtn.href = WS[ws].url;
        dashBtn.target = '_blank'; dashBtn.rel = 'noopener';
        $('wsTitle').textContent = WS[ws].name + ' dashboard';
        $('wsLine').textContent = 'Opens in a new tab with your saved pick.';
      } else {
        dashBtn.textContent = 'Choose a dashboard';
        dashBtn.href = 'index.html?change';
      }
    }
  });
})();
