/* Warna bebas untuk notch dan dock: teks, permukaan, dan aksen ikut menyesuaikan supaya tetap terbaca */
const WARNA = {
  rgb: h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)),
  hex: c => '#' + c.map(x => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, '0')).join(''),
  campur: (a, b, p) => { const y = WARNA.rgb(b); return WARNA.hex(WARNA.rgb(a).map((x, i) => x + (y[i] - x) * p)) },
  terang: h => { const [r, g, b] = WARNA.rgb(h).map(x => (x /= 255) <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b },
  beda: (a, b) => { const x = WARNA.terang(a) + .05, y = WARNA.terang(b) + .05; return Math.max(x, y) / Math.min(x, y) },
  hsl: (h, s, l) => { const a = s * Math.min(l, 1 - l), f = n => { const k = (n + h / 30) % 12; return 255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))) }; return WARNA.hex([f(0), f(8), f(4)]) },
  keHsl: c => { const [r, g, b] = WARNA.rgb(c).map(x => x / 255), x = Math.max(r, g, b), n = Math.min(r, g, b), d = x - n, l = (x + n) / 2; const h = !d ? 0 : x === r ? ((g - b) / d + 6) % 6 : x === g ? (b - r) / d + 2 : (r - g) / d + 4; return [h * 60, d ? d / (1 - Math.abs(2 * l - 1)) : 0, l] },
  DASAR: { malam: '#0b0d0c', laut: '#0a2233', pandan: '#12321f', bata: '#5a2015', kertas: '#fbfaf6' },
  DASAR_PRO: { aurora: '#0c1626', batik: '#33190f', retro: '#c0c0c0', neon: '#08060f', senja: '#33163a' },
  dasar: t => WARNA.DASAR[t] || WARNA.DASAR_PRO[t] || WARNA.DASAR.malam,
  AKSEN: { malam: '#a9d86e', laut: '#6fd0e6', pandan: '#d9e86a', bata: '#ffc163', kertas: '#3f7d3a', aurora: '#7ef0c1', batik: '#e6b45c', retro: '#000080', neon: '#3df0ff', senja: '#ffb27a' },
  /* pastel: rona warna pilihan (atau aksen tema) dibuat muda; abu-abu tetap abu-abu muda */
  pastel(c, tema) { const [h, s] = WARNA.keHsl(c || WARNA.AKSEN[tema] || WARNA.AKSEN.malam); return WARNA.hsl(h, s < .12 ? .04 : .55, .87) },
  /* latar dock (dipakai juga oleh kalender dan panel) dan notch: d = {latar, warna, tembus} */
  dock(el, d, tema, maks = 90) {
    const tembus = Math.min(d.tembus, maks);
    WARNA.pakai(el, d.latar === 'pastel' ? WARNA.pastel(d.warna, tema) : d.warna, tembus, tema);
    el.classList.toggle('kaca', d.latar === 'kaca');
    /* hiasan tema Pro cuma dipakai di warna bawaannya */ el.classList.toggle('pola', d.latar === 'warna' && !d.warna);
    el.classList.toggle('bening', tembus > 30);
    el.classList.toggle('muda', d.latar === 'pastel');
    el.style.setProperty('--l', WARNA.terang(getComputedStyle(el).getPropertyValue('--n').trim()) > .18 ? '#a5281b' : '#ff9a8c');
    el.style.setProperty('--h', WARNA.terang(getComputedStyle(el).getPropertyValue('--n').trim()) > .18 ? '#6b4a00' : '#ffd166');
  },
  pakai(el, c, tembus, tema) {
    const P = ['--n', '--s', '--t', '--m', '--a', '--ink'];
    if (!/^#[0-9a-f]{6}$/i.test(c || '')) P.forEach(p => el.style.removeProperty(p));
    else {
      const muda = '#e4e8e3', tua = '#1c2019', t = WARNA.beda(c, muda) >= WARNA.beda(c, tua) ? muda : tua, ujung = t === muda ? '#ffffff' : '#000000';
      let a = WARNA.AKSEN[tema] || WARNA.AKSEN.malam, m = WARNA.campur(c, t, .66);
      for (let i = 0; i < 12 && WARNA.beda(a, c) < 3; i++) a = WARNA.campur(a, ujung, .15);
      for (let i = 0; i < 10 && WARNA.beda(m, c) < 4; i++) m = WARNA.campur(m, t, .25);
      const ink = WARNA.beda(a, '#14200a') > WARNA.beda(a, '#ffffff') ? '#14200a' : '#ffffff';
      [c, WARNA.campur(c, t, .11), t, m, a, ink].forEach((v, i) => el.style.setProperty(P[i], v));
    }
    el.style.setProperty('--bg', 'color-mix(in srgb,var(--n) ' + (100 - tembus) + '%,transparent)');
  }
};
