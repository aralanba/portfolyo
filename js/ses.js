/* Sitenin sesleri: kedinin miyavı dışında hepsi burada kodla üretilir. Yalnızca ziyaretçi bir şeye basınca çalar; menüdeki düğmeyle kapanır.
   Yeni ses eklemek için SESLER'e bir satır yaz, sonra SES.cal('ad') de. t: başlama anı (saniye). */
const SES = (() => {
  const kur = c => { // ses yolu: kaynaklar → (yankı) → ana düzey → sınırlayıcı
    const ana = c.createGain(), sinir = c.createDynamicsCompressor(), yan = c.createConvolver(), yg = c.createGain();
    ana.gain.value = .5; sinir.threshold.value = -14; sinir.ratio.value = 8; sinir.attack.value = .003; sinir.release.value = .15;
    const n = c.sampleRate * 1.7 | 0, ir = c.createBuffer(2, n, c.sampleRate), gur = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), g = gur.getChannelData(0);
    for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); let y = 0; for (let i = 0; i < n; i++) { const x = i / n; y += ((Math.random() * 2 - 1) - y) * (.5 - .4 * x); d[i] = y * Math.min(1, x * 12) * Math.pow(1 - x, 2.6); } }
    for (let i = 0; i < g.length; i++) g[i] = Math.random() * 2 - 1;
    yan.buffer = ir; yg.gain.value = .9; yan.connect(yg).connect(ana); ana.connect(sinir).connect(c.destination);
    return { c, ana, yan, gur };
  };
  const cizgi = (p, t, d, l) => { p.setValueAtTime(l[0], t); l.slice(1).forEach((v, i) => p.linearRampToValueAtTime(v, t + d * (i + 1) / (l.length - 1))); };
  const zarf = (A, t, d, g, on, yanki, yer) => { const z = A.c.createGain(), p = A.c.createStereoPanner(); z.gain.setValueAtTime(.0001, t); z.gain.linearRampToValueAtTime(g, t + on); z.gain.exponentialRampToValueAtTime(.0001, t + d); p.pan.value = yer || 0; z.connect(p); p.connect(A.ana); if (yanki) { const y = A.c.createGain(); y.gain.value = yanki; p.connect(y).connect(A.yan); } return z; };
  const ton = (A, t, d, f, g, { tur = 'sine', on = .006, yanki = 0, yer = 0, suz } = {}) => { const o = A.c.createOscillator(), z = zarf(A, t, d, g * 2.6, on, yanki, yer); o.type = tur; cizgi(o.frequency, t, d, [].concat(f)); if (suz) { const s = A.c.createBiquadFilter(); s.type = 'lowpass'; cizgi(s.frequency, t, d, [].concat(suz)); o.connect(s).connect(z); } else o.connect(z); o.start(t); o.stop(t + d + .02); };
  const his = (A, t, d, f, g, { tip = 'bandpass', q = 1, on = .01, yanki = 0, yer = 0, tane = 0 } = {}) => { const b = A.c.createBufferSource(), s = A.c.createBiquadFilter(), z = zarf(A, t, d, g * 5, on, yanki, yer); b.buffer = A.gur; b.loop = true; s.type = tip; s.Q.value = q; cizgi(s.frequency, t, d, [].concat(f)); if (tane) { const m = A.c.createGain(), l = A.c.createOscillator(), lg = A.c.createGain(); m.gain.value = .6; lg.gain.value = .4; l.frequency.value = tane; l.connect(lg).connect(m.gain); l.start(t); l.stop(t + d); b.connect(s).connect(m).connect(z); } else b.connect(s).connect(z); b.start(t, Math.random()); b.stop(t + d + .02); };
  /* Gözün sesi: yarım uykuda söylenen, sözü olmayan bir ünlü. İki hafif akortsuz ses, ağız biçimini taklit eden iki süzgeç, bol yankı ve üstünde bozuk bir müzik kutusu. */
  const goz = (A, t, d, perde, a1, a2, g = .5) => {
    const z = zarf(A, t, d, g * .72, d * .35, 1.5), dal = A.c.createOscillator(), dg = A.c.createGain(); dal.frequency.setValueAtTime(3.2, t); dal.frequency.linearRampToValueAtTime(7, t + d); dg.gain.value = perde[0] * .045; dal.connect(dg); dal.start(t); dal.stop(t + d);
    const agiz = [[a1, 5, 1], [a2, 8, .55]].map(([f, q, v]) => { const s = A.c.createBiquadFilter(), k = A.c.createGain(); s.type = 'bandpass'; s.Q.value = q; cizgi(s.frequency, t, d, f); k.gain.value = v * 2.4; s.connect(k).connect(z); return s; });
    for (const [kat, tur] of [[1, 'sawtooth'], [1.013, 'sawtooth'], [.5, 'triangle']]) { const o = A.c.createOscillator(); o.type = tur; cizgi(o.frequency, t, d, perde.map(p => p * kat)); dg.connect(o.frequency); agiz.forEach(s => o.connect(s)); o.start(t); o.stop(t + d + .02); }
    [2.98, 4.51].forEach((k, i) => ton(A, t + d * (.25 + i * .22), .7, [perde[1] * k, perde[1] * k * .985], .012, { yanki: 2, on: .004 }));
  };
  /* Kedinin miyavı gerçek bir kayıt (CC0, kaynağı GORSEL-KAYNAKLARI.md'de). Dosya, kedi görününce bir kez iner. */
  let miyav;
  const miyavAl = () => miyav ||= fetch('assets/ses/miyav.mp3').then(r => r.ok ? r.arrayBuffer() : Promise.reject()).catch(() => { miyav = null; });
  const SESLER = {
    kedi: async (A, t) => { A.miyav ||= await miyavAl().then(b => b && A.c.decodeAudioData(b.slice(0))); if (!A.miyav) return; const b = A.c.createBufferSource(), g = A.c.createGain(); b.buffer = A.miyav; b.playbackRate.value = .96 + Math.random() * .1; g.gain.value = .9; b.connect(g).connect(A.ana); b.start(Math.max(t, A.c.currentTime)); await new Promise(r => { b.onended = r; }); }, // çalma bitince çözülür
    // göz
    goz_saskin: (A, t) => goz(A, t, .5, [150, 330, 290], [320, 760, 520], [800, 1250, 950]),
    goz_cekis: (A, t) => goz(A, t, .95, [120, 250, 205, 165], [300, 420, 700, 330], [700, 850, 1150, 640]),
    goz_mutlu: (A, t) => goz(A, t, .7, [230, 390, 330], [290, 330, 760], [2100, 1900, 1250], .42),
    goz_oyun: (A, t) => [290, 350, 440].forEach((p, i) => goz(A, t + i * .11, .2, [p, p * 1.25, p], [350, 700, 420], [1300, 1700, 1200], .4)),
    goz_durt: (A, t) => { const p = 140 + Math.random() * 170, u = Math.random(); goz(A, t, .55 + u * .5, u < .5 ? [p, p * 1.5, p * 1.15] : [p * 1.5, p, p * 1.3], [320, 500 + Math.random() * 350, 340], [750, 1000 + Math.random() * 900, 800]); },
    // göze üç kez basınca: hırlama, savurma, duvara çarpma, kayma, sersemleme
    goz_kizgin: (A, t) => { goz(A, t, .62, [135, 92, 118, 210], [420, 620, 900, 1000], [900, 1150, 1500, 1700], .75); goz(A, t + .03, .5, [68, 60, 96], [300, 500, 700], [700, 900, 1200], .5); his(A, t, .42, [300, 900], .1, { q: 1.5, on: .25, tane: 31 }); },
    savur: (A, t) => { his(A, t, .28, [600, 3600, 900], .42, { q: 1.4, on: .07, yer: .1 }); ton(A, t + .06, .05, [260, 90], .4, { on: .002 }); },
    carp: (A, t) => { ton(A, t, .3, [165, 42], .62, { on: .002, yer: -.7 }); his(A, t, .13, [2600, 500], .6, { q: .6, on: .002, yer: -.8 }); [0, .02, .045, .08, .13].forEach(x => his(A, t + x, .03, 2800 + Math.random() * 4200, .36, { q: 4, on: .001, yer: -.8 })); [2637, 3520, 4186].forEach((f, i) => ton(A, t + .03 + i * .03, .35, f, .03, { on: .002, yanki: .4, yer: -.6 })); },
    kay: (A, t) => { ton(A, t, .3, [980, 300], .09, { tur: 'triangle', on: .03, yer: -.7 }); ton(A, t + .3, .09, [170, 75], .34, { tur: 'triangle', on: .002, yer: -.6 }); },
    sersem: (A, t) => [0, .13, .26, .39, .52].forEach((x, i) => ton(A, t + x, .12, [1480 + (i % 2) * 330, 1720 + (i % 2) * 330], .05, { on: .02, yanki: .4, yer: -.6 })),
    // teknik tasarım
    lazer: (A, t) => { ton(A, t, .32, [2300, 900, 420], .22, { tur: 'sawtooth', suz: [6000, 1800], yanki: .25 }); ton(A, t, .3, [1160, 450, 205], .1, { tur: 'square', suz: 2200 }); his(A, t + .04, .3, [5200, 3200], .16, { q: 2, tane: 55 }); },
    dusus: (A, t) => { ton(A, t, .09, [420, 180], .2, { tur: 'triangle' }); ton(A, t + .08, .45, [880, 190], .1, { yanki: .3 }); },
    glitch: (A, t) => { for (let i = 0; i < 6; i++) { if (Math.random() < .2) continue; const u = t + i * .055, f = [90, 180, 740, 1480, 2200][Math.random() * 5 | 0]; ton(A, u, .048, [f, f], .1, { tur: 'square', suz: 3800, on: .002, yer: Math.random() * 1.4 - .7 }); his(A, u, .04, 1500 + Math.random() * 4000, .12, { q: 3, on: .002 }); } },
    // 3D
    miknatis: (A, t, s = .34) => { ton(A, t, s, [65, 120, 270], .34, { tur: 'triangle', on: s * .6 }); his(A, t, s, [250, 700, 2100], .2, { q: 3, on: s * .8, tane: 26 }); },
    yakala: (A, t) => { ton(A, t, .1, [210, 90], .4, { tur: 'triangle', on: .002 }); [910, 1385, 2230].forEach((f, i) => ton(A, t, .4 - i * .08, f, .085, { on: .002, yanki: .5 })); },
    donus: (A, t) => [0, .17, .37].forEach((x, i) => his(A, t + x, .2 + i * .05, [500, 1500 - i * 250, 450], .17 - i * .035, { q: 1.6, on: .08, yer: i % 2 ? .5 : -.5 })),
    // 2D
    damla: (A, t) => [0, .06, .12].forEach((x, i) => ton(A, t + x, .09, [330 + i * 90, 260 + i * 80, 980 + i * 220], .17, { yanki: .3, yer: i * .4 - .4 })),
    firca: (A, t, d = .16, yer = 0) => { his(A, t, d, [1300, 2700, 1700], .34, { q: .8, on: d * .35, tane: 38, yer }); his(A, t, d, [420, 700, 380], .2, { q: 1, on: d * .3, yer }); },
    // oyun tasarımı
    tus: (A, t) => { his(A, t, .025, 2600, .25, { q: 2, on: .001 }); ton(A, t, .03, [190, 120], .2, { on: .001 }); },
    zipla: (A, t, n = 0) => ton(A, t, .13, [260 * 1.19 ** n, 560 * 1.19 ** n], .13, { tur: 'square', suz: 4200 }),
    kon: (A, t) => { his(A, t, .06, [700, 300], .3, { q: .7, on: .002 }); ton(A, t, .06, [170, 80], .16, { on: .002 }); },
    altin: (A, t) => { ton(A, t, .08, 988, .09, { tur: 'square', suz: 5000 }); ton(A, t + .075, .32, 1319, .09, { tur: 'square', suz: 5000, yanki: .25 }); },
    kapan: (A, t) => [784, 659, 523, 392].forEach((f, i) => ton(A, t + i * .05, .07, f, .07, { tur: 'square', suz: 3500 })),
    acil: (A, t) => [392, 523, 659, 784, 1047].forEach((f, i) => ton(A, t + i * .055, .09, f, .07, { tur: 'square', suz: 3800, yanki: .15 })),
    // yumurta ve öne çıkan işler
    alev_damla: (A, t, kop, dus) => { if (kop) ton(A, t + kop - .07, .11, [190, 560, 420], .26, { on: .012 }); his(A, t + kop, dus, [2400, 900, 500], .2, { q: .9, on: dus * .4, tane: 17 }); ton(A, t + kop, dus, [620, 190], .07, { tur: 'triangle', on: .04 }); },
    tutus: (A, t) => { his(A, t, .16, [900, 4200, 2200], .22, { q: .8, on: .02 }); ton(A, t, .14, [110, 60], .16, { on: .004 }); },
    centik: (A, t, n = 1) => { ton(A, t, .06, 520 * 1.122 ** n, .13, { tur: 'triangle', on: .002, yanki: .3 }); his(A, t, .02, 3200, .14, { q: 3, on: .001 }); },
    zirve: (A, t) => [1047, 1568, 2093].forEach((f, i) => ton(A, t + i * .035, .45, f, .05, { on: .003, yanki: .7 })),
    alev: (A, t, d = .75) => { his(A, t, d, [180, 700, 1900], .24, { tip: 'lowpass', on: d * .6, tane: 13 }); ton(A, t, d, [48, 95], .26, { on: d * .5 }); for (let i = 0; i < 9; i++) his(A, t + Math.random() * d, .02 + Math.random() * .03, 1800 + Math.random() * 3500, .22, { q: 2, on: .001, yer: Math.random() * 1.6 - .8 }); },
    sonme: (A, t) => his(A, t, .5, [1700, 500, 160], .34, { tip: 'lowpass', on: .03, tane: 11 }),
  };
  let c, A, acik = false; try { acik = localStorage.getItem('ses') === '1'; } catch {} // ses kapalı başlar, ziyaretçi açar
  return {
    SESLER, kur, miyavAl, get acik() { return acik; },
    // geç: saniye cinsinden gecikme; ek: sese özel ayarlar
    cal(ad, gec = 0, ...ek) { if (!acik || !(window.AudioContext && window.StereoPannerNode)) return; try { if (!c) { c = new AudioContext(); A = kur(c); } if (c.state === 'suspended') c.resume(); return SESLER[ad](A, c.currentTime + .015 + gec, ...ek); } catch {} },
    // basılı tutma: dolduğu sürece yükselen kor sesi; ayar(0..1) yükseltir, bit() söndürür
    dolum() {
      if (!acik || !(window.AudioContext && window.StereoPannerNode)) return null;
      try {
        if (!c) { c = new AudioContext(); A = kur(c); } if (c.state === 'suspended') c.resume();
        const z = c.createGain(), o = c.createOscillator(), o2 = c.createOscillator(), s = c.createBiquadFilter(), b = c.createBufferSource(), bs = c.createBiquadFilter(), bg = c.createGain(), l = c.createOscillator(), lg = c.createGain();
        z.gain.value = 0; o.type = o2.type = 'sawtooth'; s.type = 'lowpass'; s.frequency.value = 220; s.Q.value = 4; o.frequency.value = 55; o2.frequency.value = 55.6; b.buffer = A.gur; b.loop = true; bs.type = 'bandpass'; bs.frequency.value = 500; bg.gain.value = .5; l.frequency.value = 9; lg.gain.value = .25;
        o.connect(s); o2.connect(s); s.connect(z); b.connect(bs).connect(bg).connect(z); l.connect(lg).connect(bg.gain); z.connect(A.ana); [o, o2, b, l].forEach(x => x.start());
        const h = (p, v, t = .05) => p.setTargetAtTime(v, c.currentTime, t); let son = false;
        return { ayar(v) { if (son) return; h(z.gain, .1 + .22 * v); h(o.frequency, 55 * 4 ** v); h(o2.frequency, 55.6 * 4 ** v); h(s.frequency, 220 + 2300 * v * v); h(bs.frequency, 500 + 2600 * v); h(l.frequency, 9 + 16 * v); }, bit() { if (son) return; son = true; h(o.frequency, 40, .12); h(o2.frequency, 40, .12); h(z.gain, 0, .07); [o, o2, b, l].forEach(x => x.stop(c.currentTime + .6)); } };
      } catch { return null; }
    },
    // yeni açılan sayfa: tarayıcı izin veriyorsa çalar, vermiyorsa sessiz kalır (sonradan patlamaz)
    varis(l) { if (!acik || !(window.AudioContext && window.StereoPannerNode)) return; try { if (!c) { c = new AudioContext(); A = kur(c); } if (c.state !== 'running') { const b = performance.now(), d = () => { if (c.state === 'running' && performance.now() - b < 250) l(); }; c.addEventListener('statechange', d, { once: true }); return; } l(); } catch {} },
    ayarla(v) { acik = v; try { localStorage.setItem('ses', v ? '1' : '0'); } catch {} if (c) v ? c.resume() : c.suspend(); },
  };
})();
