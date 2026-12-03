// Shared Beamzs UI: header, icons, browser-only profile. Not an authentication system.
(() => {
  const ICON = 'https://i.ibb.co/ZzfFMM0F/icon.png';
  const DISCORD = 'https://discord.gg/tQsZmfKZS8';
  const ls = {
    get: k => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); return true; } catch { return false; } }
  };
  const I = {
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14-4L4 9"/><path d="M4 4v5h5"/><path d="M4 13a8 8 0 0 0 14 4l2-2"/><path d="M20 20v-5h-5"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    sliders: '<path d="M3 6h9M18 6h3M3 12h3M12 12h9M3 18h11M20 18h1"/><circle cx="15" cy="6" r="2.5"/><circle cx="9" cy="12" r="2.5"/><circle cx="17" cy="18" r="2.5"/>',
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
    ['dashboards', 'Dashboards', 'grid', 'dashboards.html'],
    ['settings', 'Settings', 'sliders', 'settings.html']
  ];
  const page = document.body.dataset.page;
  if (page) {
    const bar = document.createElement('header');
    bar.className = 'bar';
    bar.innerHTML =
      `<a class="logo" href="home.html"><img src="${ICON}" alt=""><span>Beamzs</span></a>` +
      `<nav aria-label="Main">${TABS.map(([id, label, icon, href]) =>
        `<a href="${href}"${id === page ? ' aria-current="page"' : ''}>${svg(icon)}<span>${label}</span></a>`).join('')}</nav>` +
      `<div class="bar-end"><a class="btn discord" href="${DISCORD}" target="_blank" rel="noopener">${svg('discord')}Discord</a>` +
      `<a class="me" href="settings.html" aria-label="Profile settings"><img id="navAvatar" src="${ls.get('beamzs_pfp') || ICON}" alt=""></a></div>`;
    document.body.prepend(bar);
  }

  document.addEventListener('DOMContentLoaded', () => {
    const $ = id => document.getElementById(id);
    document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = svg(el.dataset.icon); });
    document.querySelectorAll('[data-reload]').forEach(b => b.addEventListener('click', () => {
      const f = document.querySelector('.embed iframe');
      if (f) f.src = f.src;
    }));

    const name = ls.get('beamzs_display_name');
    if (name && $('hello')) $('hello').textContent = `Hi, ${name}`;

    const preview = $('profilePreview');
    if (!preview) return;
    const say = (t, err) => { const m = $('saveMessage'); m.textContent = t; m.dataset.state = err ? 'error' : ''; };
    const saved = ls.get('beamzs_pfp');
    if (saved) preview.src = saved;
    if (name) $('displayName').value = name;

    $('pfpUpload').addEventListener('change', e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      if (!file.type.startsWith('image/')) return say('Choose an image file.', true);
      if (file.size > 2 * 1024 * 1024) return say('Choose an image under 2 MB.', true);
      const r = new FileReader();
      r.onload = () => {
        if (!ls.set('beamzs_pfp', r.result)) return say("Couldn't save that image. Try a smaller one.", true);
        preview.src = r.result;
        $('navAvatar').src = r.result;
        say('Picture saved.');
      };
      r.readAsDataURL(file);
    });
    $('saveProfile').addEventListener('click', () =>
      ls.set('beamzs_display_name', $('displayName').value.trim()) ? say('Profile saved.') : say("Couldn't save your profile.", true));
  });
})();
