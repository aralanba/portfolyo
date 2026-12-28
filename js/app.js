/* Sayfaları data.js içindeki veriden kurar. Yeni iş eklemek için burayı değiştirmen gerekmez. */
{
const Q = new URLSearchParams(location.search);
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
const ok = l => l === 'tr' || l === 'en';
// Yayın kopyasında (yayinla.mjs) her sayfa ve dil ayrı, hazır bir dosyadır; dili ve işi body üzerindeki data- alanları söyler.
const B = document.body.dataset, fixed = B.lang, workId = B.id || Q.get('id');
const lang = [fixed, Q.get('lang'), store.get('lang'), (navigator.language || '').startsWith('tr') ? 'tr' : 'en'].find(ok);
const file = (p, id, l = lang) => (p === 'is.html' ? id : p.replace('.html', '')) + (l === 'en' ? '-en' : '') + '.html';
if (fixed) {
  const o = Q.get('lang') || (B.root && !/bot|crawl|spider/i.test(navigator.userAgent) && (store.get('lang') || ((navigator.language || '').startsWith('tr') ? 'tr' : 'en')));
  if (ok(o) && o !== fixed) { Q.delete('lang'); store.set('lang', o); location.replace(file(B.page === 'work' ? 'is.html' : B.file, workId, o) + (Q.size ? '?' + Q : '') + location.hash); }
}
store.set('lang', lang); document.documentElement.lang = lang;

const T = {
  works: ['İşler', 'Work'], about: ['Hakkımda', 'About'], contact: ['İletişim', 'Contact'], skip: ['İçeriğe geç', 'Skip to content'], menu: ['Ana menü', 'Main menu'], language: ['Dil', 'Language'],
  see: ['İşlere bak', 'See the work'], tryUi: ['UI tasarımını dene', 'Try the UI design'],
  doors: ['Hangi alana bakmak istersin?', 'What would you like to see?'], doorsP: ['Bir iş birden fazla alana girebilir.', 'A project can belong to more than one area.'],
  feat: ['Öne çıkan işler', 'Featured work'], all: ['Tümü', 'All'], allWorks: ['Bütün işler', 'All work'],
  uiP: ['Bakmak yerine dene. Tasarım burada çalışıyor.', 'Try it instead of just looking. The design runs right here.'], sample: ['Taslak etkileşim: gerçek tasarımın gelince değişecek', 'Draft interaction: to be replaced with the final design'], details: ['Projeyi incele', 'View the project'], moreUi: ['Bütün UI işleri', 'All UI work'],
  games: ['Üzerinde çalıştığım oyunlar', 'Games I’ve worked on'], play: ['itch.io’da aç', 'Open on itch.io'], gameWorks: n => [`${n} iş`, n === 1 ? '1 project' : `${n} projects`], noLine: ['Oyun açıklaması eklenecek', 'Game description to be added'],
  talk: ['Birlikte çalışalım', 'Let’s work together'], moreAbout: ['Hakkımda daha fazla', 'More about me'], newTab: ['yeni sekmede açılır', 'opens in a new tab'],
  order: ['Sıralama', 'Sort by'], byDate: ['Yeniden eskiye', 'Newest first'], byBest: ['Öne çıkanlar önce', 'Highlights first'], allOf: n => { const s = n[0].toLocaleLowerCase(lang) + n.slice(1); return [`Tüm ${s}`, `All ${s}`]; }, allGames: ['Bütün oyunlar', 'All games'], game: ['Oyun', 'Game'], area: ['Alan', 'Area'], sub: ['Alt kategori', 'Subcategory'], none: ['Bu seçimde iş yok.', 'No work matches this selection.'], clear: ['Seçimi temizle', 'Clear selection'],
  role: ['Rolüm', 'My role'], tools: ['Araçlar', 'Tools'], year: ['Yıl', 'Year'], areas: ['Alanlar', 'Areas'], credit: ['Katkılar', 'Credits'], link: ['Bağlantı', 'Link'], toAdd: ['Eklenecek', 'To be added'], noText: ['Proje açıklaması eklenecek', 'Project description to be added'],
  img: ['Görsel gelecek', 'Image to come'], vid: ['Video gelecek', 'Video to come'], photo: ['Fotoğraf gelecek', 'Photo to come'], watch: ['Videoyu oynat (YouTube)', 'Play video (YouTube)'], onYt: ['YouTube’da aç', 'Open on YouTube'], tryIt: ['Etkileşimli sürüm', 'Interactive version'], reel: ['Kısa tanıtım', 'Quick tour'], chapters: ['Bölümler', 'Chapters'], whole: ['Tüm sahneleri tek videoda izle', 'Watch all scenes in one video'], fullv: ['Tam videoyu izle', 'Watch the full video'], sped: ['hızlandırılmış oynanış', 'sped-up gameplay'], news: ['UNESCO duyurusu', 'UNESCO announcement'], loops: ['Tıklamadan izle', 'Watch without clicking'], stop: ['Döngüleri durdur', 'Pause the loops'], start: ['Döngüleri oynat', 'Play the loops'],
  prev: ['Önceki', 'Previous'], next: ['Sonraki', 'Next'], missing: ['Bu iş bulunamadı.', 'Project not found.'], skills: ['Neler yapıyorum', 'What I do'], toolkit: ['Kullandığım araçlar', 'Tools I use'], award: ['Ödül', 'Award'], awardTodo: ['Hackathon ödülü: doğru adı eklenecek', 'Hackathon award: exact name to be added'], cv: ['CV indir', 'Download CV']
};
const t = (k, n) => { const v = typeof T[k] === 'function' ? T[k](n) : T[k]; return v[lang === 'tr' ? 0 : 1]; };
const L = o => o == null ? '' : typeof o === 'string' ? o : (o[lang] || o.tr || o.en || '');
const e = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const url = (p, o = {}, h = '') => { if (fixed) { const { id, ...r } = o, q = new URLSearchParams(Object.entries(r).filter(x => x[1])); return e(file(p, id) + (q.size ? '?' + q : '') + h); } const q = new URLSearchParams(Object.entries(o).filter(x => x[1])); q.set('lang', lang); return e(p + '?' + q + h); };
const ext = (u, label, c = '') => `<a class="${c}" href="${e(u)}" target="_blank" rel="noopener" aria-label="${e(label)} (${t('newTab')})">${e(label)}</a>`;
const todo = k => SITE.draft ? `<span class="todo">${t(k)}</span>` : '';

const on = WORKS.filter(w => w.show);
const isPart = w => w.parent && on.some(p => p.id === w.parent);
const parts = w => on.filter(x => x.parent === w.id);
// Küçük işler ana işin sayfasında durur; ana iş onların kategorilerinde de listelenir.
const shown = on.filter(w => !isPart(w)).map(w => ({ ...w, tags: [...new Set([w, ...parts(w)].flatMap(x => x.tags))] }));
const groupOf = tag => GROUPS.find(g => tag in g.subs);
const inGroup = (w, g) => w.tags.some(x => x in g.subs);
const tone = w => (groupOf(w.tags[0]) || GROUPS[0]).id;
const subNames = w => w.tags.map(x => L(groupOf(x).subs[x]));
const gName = w => w.game ? GAMES[w.game].name : '';
const full = w => (w.game && !L(w.title).startsWith(gName(w)) ? gName(w) + ': ' : '') + L(w.title);
const pic = (src, alt, cls, label = t('img')) => src
  ? `<div class="pic"><img src="${e(src)}" alt="${e(alt)}" loading="lazy"></div>`
  : SITE.draft ? `<div class="pic ph ${cls}"><span>${label}</span></div>` : `<div class="pic ${cls}"></div>`;
// Motor ikonu: işin `engine` alanı, yoksa araçları, yoksa oyunun `engine` alanı belirler.
const ENGINES = { unreal: ['Unreal Engine', 'unreal.svg'], unity: ['Unity', 'unity.png'], figma: ['Figma', 'figma.svg'], photoshop: ['Photoshop', 'photoshop.png'], procreate: ['Procreate', 'procreate.png'], 'infinite painter': ['Infinite Painter', 'infinite-painter.png'], blender: ['Blender', 'blender.png'], 'substance painter': ['Substance Painter', 'substance-painter.png'] };
const engineOf = w => w.engine ?? ((w.tools || '').match(/unreal|unity/i) || [w.game && GAMES[w.game].engine || ''])[0].toLowerCase();
// Oyun motoru sol üstte, tasarım programları sağ üstte durur.
const icons = (keys, side) => { const m = keys.map(k => ENGINES[k]).filter(Boolean); return m.length ? `<span class="engs ${side}">${m.map(([n, f]) => `<img class="eng" src="assets/ikonlar/${f}" alt="${n}" title="${n}" width="30" height="30">`).join('')}</span>` : ''; };
const badge = w => icons([engineOf(w)], 'l') + icons(['figma', 'photoshop', 'procreate', 'infinite painter', 'blender', 'substance painter'].filter(k => (w.tools || '').toLowerCase().includes(k)), 'r');
// Kart boyutunda net kopyalar (kucuk-resimler.mjs hazırlar); kopya yoksa asıl resim gösterilir.
const thumb = (src, alt, cls) => { if (!src || !src.startsWith('assets/works/')) return pic(src, alt, cls); const k = e('assets/kucuk/' + src.slice(13).replace(/\.\w+$/, '').replaceAll('/', '-')); return `<div class="pic"><img src="${k}-720.jpg" srcset="${[320, 480, 720, 1080].map(n => `${k}-${n}.jpg ${n}w`).join(', ')}" sizes="auto, (max-width: 640px) 90vw, ${page === 'home' ? '45vw' : '380px'}" alt="${e(alt)}" loading="lazy" onerror="this.onerror=null;this.removeAttribute('srcset');this.src='${e(src)}'"></div>`; };
const card = (w, q = {}) => `<a class="card" href="${url('is.html', { id: w.id, ...q })}">${thumb(w.cover || (w.images || [])[0], full(w), tone(w))}${badge(w)}<h3>${e(L(w.title))}</h3><p>${e([gName(w), ...subNames(w).slice(0, 2)].filter(Boolean).join(', '))}</p></a>`;
const page = document.body.dataset.page;

const top = () => `<a class="skip" href="#main">${t('skip')}</a><header><div class="in"><a class="logo" href="${url('index.html')}" aria-label="${e(SITE.name)}">AHS</a>
<nav aria-label="${t('menu')}">${[['isler.html', 'works', ['works', 'work']], ['index.html', 'UI', [], '#ui'], ['hakkimda.html', 'about', ['about']], ['', 'contact', [], '#contact']].map(([p, k, on, h = '']) => `<a href="${p ? url(p, {}, h) : h}"${on.includes(page) ? ' aria-current="page"' : ''}>${k === 'UI' ? 'UI' : t(k)}</a>`).join('')}</nav>
<div class="lang" role="group" aria-label="${t('language')}">${['tr', 'en'].map(l => `<button type="button" data-lang="${l}" lang="${l}" aria-label="${l === 'tr' ? 'Türkçe' : 'English'}" aria-pressed="${l === lang}">${l === 'tr' ? 'TR' : 'ENG'}</button>`).join('')}</div></div></header>`;
const ikon = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const SOC = {
  LinkedIn: ikon('<path d="M5.5 10v9M10.5 19v-9M10.5 14c0-5 8-5.500 8 0v5"/><circle cx="5.500" cy="5.500" r="1" fill="currentColor"/>'),
  'itch.io': ikon('<path d="M7 7h10a5 5 0 0 1 4.900 4l.8 4.500a2.500 2.500 0 0 1-4.400 2L16 15H8l-2.300 2.500a2.500 2.500 0 0 1-4.400-2l.8-4.500A5 5 0 0 1 7 7ZM8 9.500v3M6.500 11h3"/><circle cx="16" cy="11" r="1" fill="currentColor"/>'),
  Instagram: ikon('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.200" cy="6.800" r=".6" fill="currentColor"/>')
};
const bottom = () => `<section class="band coral end" id="contact"><div class="in"><div><h2>${t('talk')}</h2><a class="mail" href="mailto:${e(SITE.email)}">${e(SITE.email)}</a></div><div class="soc">${SITE.links.map(l => `<a href="${e(l.url)}" target="_blank" rel="me noopener" aria-label="${e(l.name)} (${t('newTab')})">${SOC[l.name] || ''}<span>${e(l.name)}</span><svg class="go" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg></a>`).join('')}</div></div></section><footer><div class="in">${e(SITE.name)}, ${new Date().getFullYear()}</div></footer>`;

/* Ödül satırı ve görsel + dikey video ikilisi */
const FLAG = { tr: '<svg class="flag" viewBox="0 0 1200 800" role="img" aria-label="' + (lang === 'tr' ? 'Türkiye' : 'Türkiye') + '"><path fill="#e30a17" d="M0 0h1200v800H0z"/><circle cx="425" cy="400" r="200" fill="#fff"/><circle cx="475" cy="400" r="160" fill="#e30a17"/><path fill="#fff" d="M583.334 400l180.901 58.778-111.804-153.884v190.212l111.804-153.884z"/></svg>' };
const prize = w => w.award ? `<p class="prize">${FLAG[w.award.country] || ''}<span>${e(L(w.award.name))}</span></p>` : '';
const duo = w => w.duo ? `<div class="duo"><div class="pic"><img src="${e(w.duo[0])}" alt="${e(L(w.title))}"></div><div class="pic"><video data-auto data-loop src="${e(w.duo[1])}" poster="${e(w.duo[1].replace(/\.\w+$/, '-kare.jpg'))}" muted loop playsinline preload="none" aria-label="${e(L(w.title))}, ${t('sped')}"></video></div></div>` : '';
/* Fidan: Rootdocia logosundaki filiz, oyunun ikonundaki saksıdan çıkar. Ekrana girince filizlenir, sonra yaprakları hafifçe sallanır. */
const fidan = () => { const im = '<image href="assets/ikonlar/fidan.webp" width="312" height="270"/>'; return `<svg class="sus fidan" viewBox="-1 -5 130 208" aria-hidden="true"><defs><clipPath id="fs"><path d="M0 0H131V158L112 182L0 205Z"/></clipPath><clipPath id="fg"><path d="M131 0H312V200H158V166L131 157Z"/></clipPath><clipPath id="fk"><path d="M104 176L131 148L168 156L152 184L160 270H70Z"/></clipPath></defs><image href="assets/ikonlar/saksi.webp" y="62" width="114" height="140"/><g class="bit"><g transform="translate(14.5 -5.500) scale(.36)"><g class="yap sol"><g clip-path="url(#fs)">${im}</g></g><g class="yap sag"><g clip-path="url(#fg)">${im}</g></g><g clip-path="url(#fk)">${im}</g></g></g></svg>`; };
const winner = w => w ? `<section class="band win"><div class="in">${duo(w)}<div class="winfo"><div>${prize(w)}<div class="hi"><h2>${e(L(w.title))}</h2>${fidan()}</div><p>${e(L(w.line))}</p></div><div class="wl"><a class="btn" href="${url('is.html', { id: w.id })}">${t('details')}</a><button type="button" class="more" data-loops>${t('stop')}</button></div></div></div></section>` : '';

/* Kategorilere ayrılmış kısa klipler */
const clip = ([s, n, d], big) => { const v = /\.mp4$/.test(s), pic = `<div class="pic">${v ? `<video data-auto data-loop src="${e(s)}" poster="${e(still(s))}" muted loop playsinline preload="none" aria-label="${e(L(n))}"></video>` : `<img src="${e(s)}" alt="${e(L(n))}" loading="lazy">`}</div>`; return `<figure>${big || !v ? `<a class="shot" href="${e(s)}" target="_blank" rel="noopener">${pic}</a>` : pic}<figcaption><strong>${e(L(n))}</strong><span>${e(L(d))}</span></figcaption></figure>`; };
const clips = w => w.clips ? `<div class="clips">${w.clips.map((g, i) => `<section><div class="lh"><h2>${e(L(g.title))}</h2>${i ? '' : `<button type="button" class="more" data-loops>${t('stop')}</button>`}</div>${g.text ? `<p>${e(L(g.text))}</p>` : ''}<div class="cg${g.cols ? ' c' + g.cols : ''}">${g.items.map(x => clip(x, g.cols)).join('')}</div></section>`).join('')}</div>` : '';

/* UI sahnesi */
const demoSrc = d => d.src + (/^https?:/.test(d.src) ? '' : '?lang=' + lang);
const frame = d => `<iframe src="${e(demoSrc(d))}" title="${e(d.title)}, UI"${d.ratio ? ` style="aspect-ratio:${e(d.ratio)};height:auto"` : ''} loading="lazy" allow="fullscreen; gamepad; autoplay"></iframe>`;
const still = s => s.replace(/\.\w+$/, '-kare.jpg');
// Kısa tanıtım videosu: bölüm düğmeleri videoda o ana atlar.
const reel = w => w.reel ? `<h2 class="sub">${t('reel')}</h2><div class="vid pic reel"><video data-auto src="${e(w.reel.src)}" poster="${e(still(w.reel.src))}" controls muted playsinline preload="none" aria-label="${e(full(w))}"></video></div><div class="chaps" role="group" aria-label="${t('chapters')}">${w.reel.chapters.map(([s, n]) => `<button type="button" class="chip" data-at="${s}">${e(L(n))} <small>0:${String(Math.floor(s)).padStart(2, '0')}</small></button>`).join('')}</div>` : '';
// Sessiz, kendi kendine dönen kısa videolar (GIF yerine).
const loops = w => w && w.loops ? `<div class="loops"><div class="lh"><h3>${t('loops')}</h3><button type="button" class="more" data-loops>${t('stop')}</button></div><div class="lg">${w.loops.map(([s, n]) => `<figure><div class="pic"><video data-auto data-loop src="${e(s)}" poster="${e(still(s))}" muted loop playsinline preload="none" aria-label="${e(L(n))}"></video></div><figcaption>${e(L(n))}</figcaption></figure>`).join('')}</div></div>` : '';
const under = d => { const w = shown.find(x => x.id === d.work); return `<p>${UI_DEMOS.length > 1 ? '' : `<strong>${e(d.title)}.</strong> ${e(L(d.hint))} `}${d.sample && SITE.draft ? `<span class="todo">${t('sample')}</span>` : ''}</p><p>${w ? `<a class="more" href="${url('is.html', { id: w.id })}">${t('details')}</a>` : ''} &nbsp; <a class="more" href="${url('isler.html', { c: 'd2', s: 'ui' })}">${t('moreUi')}</a></p>${loops(w)}`; };
const face = () => SITE.portrait ? pic(SITE.portrait, SITE.name, 'd3') : '';
const award = () => L(SITE.award.name) ? `<p><strong>${e(L(SITE.award.note))}:</strong> ${e(L(SITE.award.name))}</p>` : SITE.draft ? `<p>${todo('awardTodo')}</p>` : '';

/* Başlık yanındaki göz: Dream Center logosundan. Bebek fareyi izler, ara ara kırpar, tıklayınca da kırpar. */
const GOZ = 'M125.7 195.7C137.9 187.9 149.3 184.3 163.6 184.3C179.3 185 190.7 195 198.6 213.6C186.4 217.1 172.1 212.1 157.9 207.1C146.4 203.6 136.4 200 125.7 195.7Z';
const goz = () => `<svg class="goz" viewBox="0 0 360 360" aria-hidden="true"><defs><clipPath id="gk"><path d="${GOZ}"/></clipPath><clipPath id="gb"><circle cx="165" cy="198" r="19"/></clipPath><linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#8d6a55"/><stop offset=".55" stop-color="#f0cf9c"/></linearGradient></defs><image href="assets/ikonlar/goz.webp" width="360" height="360"/><g clip-path="url(#gk)"><path d="${GOZ}" fill="url(#gd)"/><g class="bebek"><circle cx="165" cy="198" r="19.500" fill="#20152a"/><g clip-path="url(#gb)"><image href="assets/ikonlar/goz.webp" width="360" height="360" clip-path="url(#gk)"/></g></g><path class="kapak" d="M115 146H210V218Q160 222 115 196Z" fill="#c79b5e" stroke="#2a1830" stroke-width="5"/></g></svg>`;
/* Alevli Yumurta: içindeki kıvrımlar ortadan tepeye yükselir, kenarlardan basamak basamak iner; fare yaklaşınca hızlanıp parlar. Aura İksiri: sıvısı çalkalanır, tıklayınca kabarcık çıkarır. */
const yumurta = () => '<span class="sus yumurta" aria-hidden="true"><img src="assets/ikonlar/yumurta.webp?v=3" width="266" height="290" alt=""></span>';
const iksir = () => { const im = '<image href="assets/ikonlar/iksir.webp" width="210" height="360"/>'; return `<svg class="sus iksir" viewBox="0 0 210 360" aria-hidden="true"><defs><clipPath id="ik"><ellipse cx="105" cy="277" rx="76" ry="55"/></clipPath><clipPath id="if"><path d="M50 0H160V66H50Z"/></clipPath></defs>${im}<g clip-path="url(#ik)"><g class="sivi">${im}</g>${[[72, 5, 0], [96, 3.5, .25], [118, 6, .1], [138, 4, .4], [84, 3, .55], [126, 3, .7]].map(([x, r, d]) => `<circle class="kabarcik" cx="${x}" cy="318" r="${r}" style="animation-delay:${d}s"/>`).join('')}</g><g class="mum" clip-path="url(#if)">${im}</g></svg>`; };
const pages = {
  home() {
    const demos = UI_DEMOS;
    return `<section class="hero"><img class="bg" src="${e(SITE.hero.src)}" alt="${e(L(SITE.hero.alt))}" fetchpriority="high"><div class="in"><div class="txt"><h1>${e(SITE.name)}</h1><p class="role">${e(L(SITE.role))}</p><p>${e(L(SITE.intro))}</p><div class="cta"><a class="btn" href="${url('isler.html')}">${t('see')}</a><a class="btn alt" href="#ui">${t('tryUi')}</a></div></div></div></section>
${winner(shown.find(w => w.id === SITE.award.work))}<section class="band light"><div class="in"><div class="head"><div class="hi"><h2>${t('doors')}</h2>${goz()}</div><p>${t('doorsP')}</p></div>${GROUPS.map(g => `<div class="door"><div><h3><a href="${url('isler.html', { c: g.id })}">${e(L(g.name))}</a></h3><p>${e(L(g.line))}</p></div><ul>${Object.entries(g.subs).map(([k, n]) => [k, n, shown.filter(w => w.tags.includes(k)).length]).filter(x => x[2]).map(([k, n, c]) => `<li><a class="chip" href="${url('isler.html', { c: g.id, s: k })}">${e(L(n))} <small>${c}</small></a></li>`).join('')}</ul></div>`).join('')}</div></section>
<section class="band"><div class="in"><div class="head"><div class="hi"><h2>${t('feat')}</h2>${yumurta()}</div><a class="more" href="${url('isler.html')}">${t('allWorks')} (${shown.length})</a></div><div class="grid feat">${shown.filter(w => w.featured).map(w => card(w)).join('')}</div></div></section>
<section class="band light" id="ui"><div class="in"><div class="head"><h2>UI</h2><p>${t('uiP')}</p></div><div class="stage${demos.length > 1 ? '' : ' one'}"><div id="uiframe"${demos.length > 1 ? ' role="tabpanel" aria-label="UI"' : ''}>${frame(demos[0])}</div>${demos.length > 1 ? `<div class="tabs" role="tablist" aria-label="UI">${demos.map((d, i) => `<button type="button" role="tab" id="tab-${e(d.id)}" aria-controls="uiframe" aria-selected="${!i}" tabindex="${i ? -1 : 0}" data-demo="${i}"><b>${e(d.title)}</b><span>${e(L(d.hint))}</span></button>`).join('')}</div>` : ''}</div><div class="under" id="uiunder">${under(demos[0])}</div></div></section>
<section class="band dark2"><div class="in"><div class="head"><div class="hi"><h2>${t('games')}</h2>${iksir()}</div></div><div class="games">${Object.entries(GAMES).map(([k, g]) => { const n = shown.filter(w => w.game === k).length; return n || g.url || SITE.draft ? `<div><h3>${e(g.name)}</h3><p>${L(g.line) ? e(L(g.line)) : todo('noLine')}</p><span>${n ? `<a class="more" href="${url('isler.html', { g: k })}">${t('gameWorks', n)}</a>` : ''}${g.url ? ext(g.url, t('play'), 'more') : ''}</span></div>` : ''; }).join('')}</div></div></section>
<section class="band"><div class="in me${SITE.portrait ? '' : ' solo'}">${face()}<div class="body"><h2>${t('about')}</h2>${L(SITE.about).map(p => `<p>${e(p)}</p>`).join('')}${award()}<p><a class="btn alt" href="${url('hakkimda.html')}">${t('moreAbout')}</a></p></div></div></section>`;
  },
  works() {
    return `<section class="band top dk"><div class="in"><h1>${t('works')}</h1><div class="filters" id="filters"></div><div class="grid" id="list" aria-live="polite">${cards(filter({}), {})}</div></div></section>`;
  },
  work() {
    const part = on.find(x => x.id === workId && isPart(x));
    if (part) { location.replace('is.html?id=' + part.parent + '&lang=' + lang + '#' + part.id); return ''; }
    const w = shown.find(x => x.id === workId);
    if (!w) return `<section class="band top"><div class="in"><h1>${t('missing')}</h1><p><a class="more" href="${url('isler.html')}">${t('allWorks')}</a></p></div></section>`;
    const f = { c: Q.get('c'), s: Q.get('s'), g: Q.get('g'), o: Q.get('o') }, list = filter(f), i = list.indexOf(w), near = d => list.length > 1 && i >= 0 ? list[(i + d + list.length) % list.length] : null;
    const text = L(w.text), demo = UI_DEMOS.find(d => d.id === w.demo), g = w.game && GAMES[w.game];
    const row = (k, v) => v ? `<div><dt>${t(k)}</dt><dd>${v}</dd></div>` : SITE.draft ? `<div><dt>${t(k)}</dt><dd>${todo('toAdd')}</dd></div>` : '';
    const media = w => {
      const imgs = w.images && w.images.length ? w.images.map((s, n) => `<a class="shot" href="${e(s)}" target="_blank" rel="noopener">${pic(s, `${[full(w), ...subNames(w).slice(0, 2), w.tools].filter(Boolean).join(', ')} (${n + 1}/${w.images.length})`, tone(w))}</a>`) : SITE.draft && w.slots ? Array.from({ length: Math.min(w.slots, 4) }, (_, n) => pic('', '', tone(w), `${t('img')} (${n + 1}/${w.slots})`)) : [];
      const local = [].concat(w.video || []);
      const vids = (w.youtube || []).map(y => `<div class="vid"><div class="pic"><button type="button" class="play" data-yt="${e(y)}"><span>${t('watch')}</span></button></div>${ext('https://www.youtube.com/watch?v=' + y, t('onYt'), 'more')}</div>`).join('')
        + (local.length ? local.map(v => `<div class="vid pic"><video src="${e(v)}" poster="${e(v.replace(/\.\w+$/, '-kare.jpg'))}" controls playsinline preload="none" aria-label="${e(full(w))}"></video></div>`).join('') : SITE.draft ? `<div class="vid">${pic('', '', tone(w), t('vid'))}</div>`.repeat(+w.needsVideo || 0) : '');
      return vids + (imgs.length ? `<div class="shots${w.pack ? ' pack p' + w.pack : ''}${w.wide ? ' wide' : ''}">${imgs.join('')}</div>` : '');
    };
    const section = p => `<section class="part" id="${e(p.id)}"><h2>${e(L(p.title))}</h2><div class="body">${(L(p.text) || []).map(x => `<p>${e(x)}</p>`).join('') || `<p>${todo('noText')}</p>`}${[['tools', p.tools], ['credit', L(p.credit)]].filter(x => x[1]).map(([k, v]) => `<p class="meta">${t(k)}: ${e(v)}</p>`).join('')}</div>${media(p)}</section>`;
    return `<article class="band top"><div class="in"><a class="back" href="${url('isler.html', f)}">← ${t('works')}</a><h1>${e(L(w.title))}</h1>${prize(w)}<div class="work"><div class="body">${text ? text.map(p => `<p>${e(p)}</p>`).join('') : `<p>${todo('noText')}</p>`}</div>
<dl>${g ? row('game', (g.url ? ext(g.url, g.name) : e(g.name)) + (L(g.line) ? `<small>${e(L(g.line))}</small>` : '')) : ''}${row('role', e(L(w.role)))}${row('tools', e(w.tools || ''))}${row('year', e((w.year && w.year.tr ? L(w.year) : w.year) || ''))}<div><dt>${t('areas')}</dt><dd>${w.tags.map(x => `<a href="${url('isler.html', { c: groupOf(x).id, s: x })}">${e(L(groupOf(x).subs[x]))}</a>`).join(', ')}</dd></div>${w.credit ? row('credit', e(L(w.credit))) : ''}${w.link || (w.award && w.award.url) ? row('link', [].concat(w.link || [], w.award && w.award.url ? { url: w.award.url, name: t('news') } : []).map(l => ext(l.url, l.name)).join(', ')) : ''}</dl></div>
${duo(w)}${w.duo ? `<button type="button" class="more" data-loops>${t('stop')}</button>` : ''}${reel(w)}${demo ? `<h2 class="sub">${t('tryIt')}</h2><div class="stage" style="display:block;margin-bottom:12px">${frame(demo)}</div><p style="margin-bottom:40px">${demo.sample ? todo('sample') : ''}</p>` : ''}${loops(w)}${clips(w)}${w.clips && w.youtube ? `<details class="whole"><summary>${t('fullv')}</summary>${media({ ...w, images: [], slots: 0 })}</details>` : w.clips && w.video ? `<details class="whole"><summary>${t('whole')}</summary>${media(w)}</details>` : w.reel && w.video ? `<details class="whole"><summary>${t('fullv')}</summary>${media({ ...w, images: [], slots: 0 })}</details>${media({ ...w, video: 0, youtube: 0, needsVideo: 0 })}` : media(w)}${parts(w).map(section).join('')}
<div class="step">${near(-1) ? `<a class="more" href="${url('is.html', { id: near(-1).id, ...f })}">${t('prev')}: ${e(L(near(-1).title))}</a><a class="more" style="text-align:right" href="${url('is.html', { id: near(1).id, ...f })}">${t('next')}: ${e(L(near(1).title))}</a>` : ''}</div></div></article>`;
  },
  about() {
    return `<section class="band top"><div class="in me${SITE.portrait ? '' : ' solo'}">${face()}<div class="body"><h1>${t('about')}</h1>${L(SITE.about).map(p => `<p>${e(p)}</p>`).join('')}${award()}${SITE.cv ? `<p><a class="btn" href="${e(SITE.cv)}" download>${t('cv')}</a></p>` : ''}</div></div></section>
<section class="band dark2"><div class="in"><div class="head"><h2>${t('toolkit')}</h2></div><div class="skills">${SITE.tools.map(g => `<div><h3>${e(L(g.name))}</h3><ul>${g.list.map(n => `<li>${e(n)}</li>`).join('')}</ul></div>`).join('')}</div></div></section>
<section class="band light"><div class="in"><div class="head"><h2>${t('skills')}</h2></div><div class="skills">${GROUPS.map(g => `<div><h3>${e(L(g.name))}</h3><ul>${Object.values(g.subs).map(n => `<li>${e(L(n))}</li>`).join('')}</ul></div>`).join('')}</div></div></section>`;
  },
  pick() { // yalnızca Alp için, yayına girmez
    return `<section class="band top pick"><div class="in"><h1>Hangi işler geçsin?</h1><p style="margin:16px 0 30px">Şu an sitede olan işler işaretli. Değiştir, sonra listeyi kopyalayıp bana yapıştır. Bu sayfa siteye bağlı değil, yayına girmeyecek.</p>${WORKS.map(w => `<label><input type="checkbox" id="p-${e(w.id)}" value="${e(w.id)}"><span><strong>${e((w.game ? gName(w) + ': ' : '') + w.title.tr)}</strong><small>${e(w.tags.map(x => groupOf(x).subs[x].tr).join(', ') || 'Müzik')}${w.why ? '. ' + e(w.why) : ''} <a href="${e(encodeURI('https://alphsecil.wixsite.com/portfolio/portfolio-collections/' + w.old))}" target="_blank" rel="noopener">Eski sayfa</a></small></span></label>`).join('')}
<textarea id="out" readonly aria-label="Seçim listesi"></textarea><div class="bar"><strong id="n"></strong><button type="button" class="btn" id="copy">Listeyi kopyala</button><button type="button" class="more" id="reset" style="background:none;border:0;text-decoration:underline">Sitedeki hale dön</button></div></div></section>`;
  }
};
// Tarih sırası: yıl, sonra sınıf (3/4 gibi). Sınıf yazmıyorsa yılın en üstünde durur; eşitlikte listedeki sıra korunur.
function yearText(w) { return typeof w.year === 'string' ? w.year : (w.year && w.year.tr) || ''; }
function yearOf(w) { return (yearText(w).match(/\d{4}/) || [''])[0]; }
function when(w) { return +yearOf(w) * 10 + +(yearText(w).match(/(\d)\/4/) || [0, 5])[1]; }
function filter(f) { const r = pick(f); return f.o === 'best' ? r : [...r].sort((x, y) => when(y) - when(x)); }
function cards(r, st) { return r.map((w, i) => (!st.o && (!i || yearOf(w) !== yearOf(r[i - 1])) ? `<h2 class="yr">${yearOf(w) || '–'}</h2>` : '') + card(w, st)).join(''); }
function pick({ c, s, g }) {
  const G = GROUPS.find(x => x.id === c);
  return shown.filter(w => (!G || inGroup(w, G)) && (!s || w.tags.includes(s)) && (!g || w.game === g));
}
const names = { home: L(SITE.role), works: t('works'), about: t('about'), pick: 'Seçim' };
const cur = page === 'work' && shown.find(w => w.id === workId);
document.title = page === 'home' ? SITE.tab : (cur ? full(cur) : names[page] || t('missing')) + ' | ' + SITE.name;
document.querySelector('meta[name=description]').content = cur && L(cur.text) ? [L(cur.role), cur.tools].filter(Boolean).join(', ') + '. ' + L(cur.text)[0] : `${SITE.name}, ${L(SITE.role)}. ${L(SITE.intro)}`;

// Hazır sayfada içerik zaten HTML'de durur; yalnızca filtreyle gelinen iş sayfası yeniden kurulur (önceki/sonraki değişir).
const ready = document.getElementById('hazir');
if (!ready || (page === 'work' && ['c', 's', 'g', 'o'].some(k => Q.get(k)))) {
  const html = top() + `<main id="main" tabindex="-1" style="outline:0">${pages[page]()}</main>` + bottom();
  if (ready) ready.innerHTML = html; else document.body.insertAdjacentHTML('beforeend', html);
}

document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => {
  if (b.dataset.lang === lang) return;
  store.set('lang', b.dataset.lang);
  const u = new URL(location.href); u.hash = '';
  if (fixed) { u.pathname = u.pathname.replace(/[^/]*$/, '') + file(page === 'work' ? 'is.html' : B.file, workId, b.dataset.lang); u.searchParams.delete('lang'); } else u.searchParams.set('lang', b.dataset.lang);
  try { sessionStorage.setItem('y', scrollY); } catch {}
  location.replace(u);
});
try { const y = sessionStorage.getItem('y'); sessionStorage.removeItem('y'); if (y) scrollTo({ top: +y, behavior: 'instant' }); else if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' }); } catch {}

/* Videolar ekrana girince sessizce oynar, çıkınca durur. Hareketi azaltan kullanıcıda kendiliğinden başlamaz. */
let loopsOn = !matchMedia('(prefers-reduced-motion:reduce)').matches;
const seen = new IntersectionObserver(l => l.forEach(({ target: v, isIntersecting: i }) => { v.seen = i; if (!i) v.pause(); else if (loopsOn && !v.ended && !v.held) v.play().catch(() => {}); }), { threshold: .35 });
const watchVideos = () => { document.querySelectorAll('video[data-auto]').forEach(v => { if (!v.set) { v.set = 1; v.muted = true; seen.observe(v); if (!v.dataset.loop && v.controls) v.addEventListener('pause', () => { if (v.seen) v.held = 1; }); } }); document.querySelectorAll('[data-loops]').forEach(b => b.textContent = t(loopsOn ? 'stop' : 'start')); };
watchVideos();
document.addEventListener('click', ev => {
  const at = ev.target.closest('[data-at]'), lb = ev.target.closest('[data-loops]');
  if (at) { const v = document.querySelector('.reel video'), go = () => { v.currentTime = +at.dataset.at; v.play().catch(() => {}); }; v.held = 0; if (v.readyState) go(); else { v.addEventListener('loadedmetadata', go, { once: true }); v.preload = 'auto'; v.load(); } }
  if (lb) { loopsOn = !loopsOn; document.querySelectorAll('video[data-loop]').forEach(v => { if (!loopsOn) v.pause(); else if (v.seen) v.play().catch(() => {}); }); watchVideos(); }
  const b = ev.target.closest('[data-yt]');
  if (b) b.outerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(b.dataset.yt)}?autoplay=1" title="YouTube" allow="autoplay; fullscreen; encrypted-media" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
});

{
  const g = document.querySelector('.goz');
  if (g && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    const b = g.querySelector('.bebek'); let son = 0, acik = false;
    const bak = (x, y) => { b.style.transform = `translate(${x}px,${y}px)`; g.style.setProperty('--don', x / 3 + 'deg'); };
    const kirp = () => { g.classList.remove('kirp'); void g.getBoundingClientRect(); g.classList.add('kirp'); };
    new IntersectionObserver(l => { acik = l[l.length - 1].isIntersecting; }).observe(g);
    addEventListener('pointermove', ev => { if (!acik) return; son = Date.now(); const r = g.getBoundingClientRect(), x = ev.clientX - r.left - r.width * .46, y = ev.clientY - r.top - r.height * .55, d = Math.hypot(x, y) || 1, k = Math.min(1, d / 160); bak(x / d * k * 17, y / d * k * 6 + x / d * k * 3.500); }, { passive: true });
    g.addEventListener('click', kirp);
    setInterval(() => { if (!acik || document.hidden) return; if (Math.random() < .5) kirp(); if (Date.now() - son > 4000) { const x = Math.random() * 30 - 15; bak(x, x / 5 + Math.random() * 6 - 3); } }, 2400);
  }
}
/* Akış haritası: aynı doku iki fazda akışla kaydırılır, fazlar birbirine geçerek kesintisiz akar. Kenardaki çatlaklar sabit kalır. */
const girdap = s => {
  const im = s.querySelector('img'), cv = document.createElement('canvas'); cv.width = 266; cv.height = 290;
  const gl = cv.getContext('webgl', { premultipliedAlpha: true }); if (!gl) return null;
  const P = gl.createProgram(), sh = (k, src) => { const o = gl.createShader(k); gl.shaderSource(o, src); gl.compileShader(o); gl.attachShader(P, o); };
  sh(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}');
  sh(gl.FRAGMENT_SHADER, `precision highp float;varying vec2 u;uniform sampler2D d;uniform float t,g;
uniform float z;const vec2 C=vec2(.4975,.4943),R=vec2(.331,.410);
vec2 hiz(vec2 q){float m=max(0.,1.-dot(q,q)/.9),x=q.x+.13*sin(q.y*3.2+z*.6);
vec2 v=vec2(4.*x*q.y,1.-4.6*x*x-q.y*q.y)*m;v.y=-v.y;v.x=-v.x*.55;
float k=smoothstep(.3,.6,abs(x));v*=mix(1.,.55+.75*sin(q.y*9.-z*2.4),k);
float tv=smoothstep(.25,.75,-q.y)*(1.-smoothstep(.78,.96,length(q)));return v+tv*vec2(.42*sin(q.y*6.+z*1.2),.16*sin(q.x*5.-z*1.2));}
vec4 al(vec2 q,float f){vec2 p=q;for(int n=0;n<6;n++)p-=hiz(p)*f*.15;return texture2D(d,C+p*R);}
void main(){vec2 q=(u-C)/R;float e=length(q),o=t+.22*sin(q.x*2.6+q.y*1.7),f=fract(o),h=fract(o+.5);
vec4 c=e<.95?mix(al(q,f-.5),al(q,h-.5),abs(f-.5)*2.):texture2D(d,u);
float i=1.-smoothstep(.75,1.05,e),m=max(c.r,max(c.g,c.b));
c.rgb=mix(c.rgb,c.rgb*c.rgb*(3.-2.*c.rgb),i*.45);c.rgb+=c.rgb*i*(.1+g*.2)+vec3(1.,.5,.12)*i*g*.07*m;gl_FragColor=min(c,vec4(1.));}`);
  gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return null;
  gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(P, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(P, 'p'), 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  const T = gl.getUniformLocation(P, 't'), G = gl.getUniformLocation(P, 'g'), Z = gl.getUniformLocation(P, 'z'); let t = 0, hiz = .26, son = 0, saat = 0, hazir = false, itme = 0;
  const ciz = (tt, g) => { gl.uniform1f(T, tt % 1); gl.uniform1f(Z, tt * 6 % 62.8318); gl.uniform1f(G, g); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const kare = n => { saat = 0; if (!s.classList.contains('canli')) return; const dt = Math.min(.05, (n - son) / 1000); son = n; const y = s.classList.contains('yakin'); itme *= 1 - dt * 1.5; hiz += ((y ? .32 : .26) + itme - hiz) * Math.min(1, dt * 1.5); t += dt * hiz; ciz(t, Math.min(.6, (hiz - .26) * 8) + .18 + .14 * Math.sin(n / 900)); saat = requestAnimationFrame(kare); };
  const basla = () => { if (hazir && !saat) { son = performance.now(); saat = requestAnimationFrame(kare); } };
  im.decode().then(() => { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); hazir = true; ciz(0, .2); s.append(cv); s.classList.add('gl'); basla(); }).catch(() => {});
  cv.addEventListener('webglcontextlost', () => { hazir = false; s.classList.remove('gl'); cv.remove(); });
  s.addEventListener('click', () => { itme = .08; });
  return { basla, ciz };
};
document.querySelectorAll('.sus').forEach(s => {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const calkala = () => { s.classList.remove('calka'); void s.getBoundingClientRect(); s.classList.add('calka'); };
  const gir = s.matches('.yumurta') && girdap(s);
  let ac = false;
  new IntersectionObserver(l => { const i = l[l.length - 1].isIntersecting; if (i && !ac) calkala(); ac = i; s.classList.toggle('canli', i); if (i && gir) gir.basla(); }, { threshold: .6 }).observe(s);
  s.addEventListener('pointerenter', calkala);
  s.addEventListener('click', calkala);
  addEventListener('pointermove', ev => { if (!ac) return; const r = s.getBoundingClientRect(); s.classList.toggle('yakin', Math.hypot(ev.clientX - r.left - r.width / 2, ev.clientY - r.top - r.height / 2) < 170); }, { passive: true });
});
if (page === 'home') {
  const tabs = [...document.querySelectorAll('[data-demo]')];
  const pick = i => { tabs.forEach((b, n) => { b.setAttribute('aria-selected', n === i); b.tabIndex = n === i ? 0 : -1; }); uiframe.innerHTML = frame(UI_DEMOS[i]); uiunder.innerHTML = under(UI_DEMOS[i]); watchVideos(); };
  const uiframe = document.getElementById('uiframe'), uiunder = document.getElementById('uiunder');
  tabs.forEach((b, i) => {
    b.onclick = () => pick(i);
    b.onkeydown = ev => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[ev.key]; if (d) { ev.preventDefault(); const n = (i + d + tabs.length) % tabs.length; tabs[n].focus(); pick(n); } };
  });
}

if (page === 'works') {
  const st = { c: Q.get('c') || '', s: Q.get('s') || '', g: Q.get('g') || '', o: Q.get('o') === 'best' ? 'best' : '' };
  const bar = document.getElementById('filters'), list = document.getElementById('list');
  const draw = focus => {
    const G = GROUPS.find(x => x.id === st.c), r = filter(st);
    const b = (k, v, n, c) => `<button type="button" class="chip" id="f-${k}-${v || 'all'}" data-k="${k}" data-v="${v}" aria-pressed="${st[k] === v}">${e(n)}${c == null ? '' : ` <small>${c}</small>`}</button>`;
    bar.innerHTML = `<div class="frow main" role="group" aria-label="${t('area')}">${b('c', '', t('all'))}${GROUPS.map(g => b('c', g.id, L(g.name))).join('')}</div>`
      + (G ? `<div class="frow subs" role="group" aria-label="${t('sub')}">${b('s', '', t('allOf', L(G.name)))}${Object.entries(G.subs).map(([k, n]) => [k, n, shown.filter(w => w.tags.includes(k)).length]).filter(x => x[2]).map(([k, n, c]) => b('s', k, L(n), c)).join('')}</div>` : '')
      + `<div class="frow"><select id="fg" aria-label="${t('game')}"><option value="">${t('allGames')}</option>${Object.entries(GAMES).filter(([k]) => shown.some(w => w.game === k)).map(([k, g]) => `<option value="${k}"${st.g === k ? ' selected' : ''}>${e(g.name)}</option>`).join('')}</select><select id="fo" aria-label="${t('order')}"><option value="">${t('byDate')}</option><option value="best"${st.o ? ' selected' : ''}>${t('byBest')}</option></select><span class="count">${t('gameWorks', r.length)}</span></div>`;
    list.innerHTML = cards(r, st) || `<div><p>${t('none')}</p><p style="margin-top:16px"><button type="button" class="btn" data-k="reset">${t('clear')}</button></p></div>`;
    if (focus) document.getElementById(focus)?.focus();
    const u = new URL(location.href); for (const k in st) st[k] ? u.searchParams.set(k, st[k]) : u.searchParams.delete(k);
    history.replaceState(null, '', u);
  };
  document.getElementById('main').addEventListener('click', ev => { const b = ev.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k; if (k === 'reset') st.c = st.s = st.g = ''; else { st[k] = b.dataset.v; if (k === 'c') st.s = ''; } draw(b.id || 'f-c-all'); });
  bar.addEventListener('change', ev => { st[ev.target.id === 'fo' ? 'o' : 'g'] = ev.target.value; draw(ev.target.id); });
  draw();
}

if (page === 'pick') {
  const boxes = [...document.querySelectorAll('.pick input')], out = document.getElementById('out');
  const saved = store.get('secim'), init = saved != null ? saved.split(',') : on.map(w => w.id);
  const upd = () => { const s = boxes.filter(b => b.checked).map(b => b.value); out.value = s.join(', '); document.getElementById('n').textContent = `${s.length} / ${WORKS.length} iş seçili`; store.set('secim', s.join(',')); };
  boxes.forEach(b => { b.checked = init.includes(b.value); b.onchange = upd; }); upd();
  document.getElementById('reset').onclick = () => { boxes.forEach(b => b.checked = on.some(w => w.id === b.value)); upd(); };
  document.getElementById('copy').onclick = async ev => { const b = ev.currentTarget; try { await navigator.clipboard.writeText(out.value); } catch { out.select(); document.execCommand('copy'); } b.textContent = 'Kopyalandı'; setTimeout(() => b.textContent = 'Listeyi kopyala', 1600); };
}
}
