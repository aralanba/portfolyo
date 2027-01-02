/* Sayfaları data.js içindeki veriden kurar. Yeni iş eklemek için burayı değiştirmen gerekmez. */
{
const Q = new URLSearchParams(location.search);
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
// Efekt modu: 1 açık, h hassas, 0 kapalı. Seçim yoksa cihazın "hareketi azalt" ayarı hassas modu başlatır.
// Sınıfı sayfanın başındaki kısa kod daha hiçbir şey çizilmeden ekler; burada aynı hesap tekrarlanır.
const azalt = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion:reduce)');
const efekt = ['1', 'h', '0'].includes(store.get('efekt')) ? store.get('efekt') : azalt && azalt.matches ? 'h' : '1', efektsiz = efekt !== '1';
document.documentElement.classList?.toggle('sade', efektsiz); document.documentElement.classList?.toggle('hassas', efekt === 'h');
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
  works: ['İşler', 'Work'], about: ['Hakkımda', 'About'], contact: ['İletişim', 'Contact'], skip: ['İçeriğe geç', 'Skip to content'], menu: ['Ana menü', 'Main menu'], language: ['Dil', 'Language'], sound: ['Ses', 'Sound'], fx: ['Efekt', 'Effects'], on: ['Açık', 'On'], off: ['Kapalı', 'Off'], calm: ['Hassas', 'Calm'], prefs: ['Ses ve efekt ayarları', 'Sound and effects'], soundOff: ['Sesi kapat', 'Turn sound off'], soundOn: ['Sesi aç', 'Turn sound on'], fxCalm: ['Hassas moda geç: hareket ve parlama yok, renkler yumuşak', 'Switch to calm mode: no motion or flashes, softer colours'], fxOff: ['Efektleri kapat: hareket yok, renkler normal', 'Turn effects off: no motion, normal colours'], fxOn: ['Efektleri aç', 'Turn effects on'],
  see: ['İşlere bak', 'See the work'], tryUi: ['UI tasarımını dene', 'Try the UI design'],
  doors: ['Hangi alana bakmak istersin?', 'What would you like to see?'], doorsP: ['Bir iş birden fazla alana girebilir.', 'A project can belong to more than one area.'],
  feat: ['Öne çıkan işler', 'Featured work'], all: ['Tümü', 'All'], allWorks: ['Bütün işler', 'All work'],
  uiP: ['Bakmak yerine dene. Tasarım burada çalışıyor.', 'Try it instead of just looking. The design runs right here.'], sample: ['Taslak etkileşim: gerçek tasarımın gelince değişecek', 'Draft interaction: to be replaced with the final design'], details: ['Projeyi incele', 'View the project'], moreUi: ['Bütün UI işleri', 'All UI work'],
  games: ['Üzerinde çalıştığım oyunlar', 'Games I’ve worked on'], play: ['itch.io’da aç', 'Open on itch.io'], gameWorks: n => [`${n} iş`, n === 1 ? '1 project' : `${n} projects`], noLine: ['Oyun açıklaması eklenecek', 'Game description to be added'],
  talk: ['Birlikte çalışalım', 'Let’s work together'], moreAbout: ['Hakkımda daha fazla', 'More about me'], newTab: ['yeni sekmede açılır', 'opens in a new tab'],
  order: ['Sıralama', 'Sort by'], byDate: ['Yeniden eskiye', 'Newest first'], byBest: ['Öne çıkanlar önce', 'Highlights first'], allOf: n => { const s = n[0].toLocaleLowerCase(lang) + n.slice(1); return [`Tüm ${s}`, `All ${s}`]; }, others: ['Başka oyunlar için bölümler', 'Levels for other games'], allGames: ['Bütün oyunlar', 'All games'], game: ['Oyun', 'Game'], area: ['Alan', 'Area'], sub: ['Alt kategori', 'Subcategory'], none: ['Bu seçimde iş yok.', 'No work matches this selection.'], clear: ['Seçimi temizle', 'Clear selection'],
  role: ['Rolüm', 'My role'], tools: ['Araçlar', 'Tools'], year: ['Yıl', 'Year'], areas: ['Alanlar', 'Areas'], credit: ['Katkılar', 'Credits'], link: ['Bağlantı', 'Link'], gameLink: ['Oyun linki', 'Game link'], toAdd: ['Eklenecek', 'To be added'], noText: ['Proje açıklaması eklenecek', 'Project description to be added'],
  img: ['Görsel gelecek', 'Image to come'], vid: ['Video gelecek', 'Video to come'], photo: ['Fotoğraf gelecek', 'Photo to come'], watch: ['Videoyu oynat (YouTube)', 'Play video (YouTube)'], onYt: ['YouTube’da aç', 'Open on YouTube'], tryIt: ['Etkileşimli sürüm', 'Interactive version'], reel: ['Kısa tanıtım', 'Quick tour'], chapters: ['Bölümler', 'Chapters'], whole: ['Tüm sahneleri tek videoda izle', 'Watch all scenes in one video'], fullv: ['Tam videoyu izle', 'Watch the full video'], sped: ['hızlandırılmış oynanış', 'sped-up gameplay'], news: ['UNESCO duyurusu', 'UNESCO announcement'], loops: ['Tıklamadan izle', 'Watch without clicking'], stop: ['Döngüleri durdur', 'Pause the loops'], start: ['Döngüleri oynat', 'Play the loops'],
  homeP: ['Ana sayfa', 'Home'], back: ['Geri', 'Back'],
  prev: ['Önceki', 'Previous'], next: ['Sonraki', 'Next'], pace: ['Tempo ve duygu', 'Pacing and emotion'], paceP: ['Eğri, oyuncuya hissettirmek istediğim gerilimi gösterir ve videoyla birlikte ilerler. Bir aşamaya basınca o ana gider.', 'The curve shows the tension I want the player to feel and moves with the video. Select a stage to jump to it.'], tense: ['Gerilim', 'Tension'], calm2: ['Sakin', 'Calm'], spot: ['Portal noktası', 'Portal spot'], jump: ['Portal geçişi', 'Portal jump'], kirmizi: ['Kırmızı anahtar', 'Red key'], mavi: ['Mavi anahtar', 'Blue key'], sari: ['Sarı anahtar', 'Yellow key'], len: ['Bölüm süresi', 'Level length'], legP: ['Bir türe basınca haritada yalnızca o öne çıkar. Haritadaki simgeler videoda o ana gider.', 'Select a type to bring it forward on the map. Icons on the map jump to that moment in the video.'], mapSel: ['Harita seçimi', 'Map view'], planAlt: ['Bölümün elle çizilmiş 2D planı', 'Hand-drawn 2D layout of the level'], mech: ['Mekanikler', 'Mechanics'], age: ['Yaş', 'Age'], mechP: ['Birine basınca videoda o ana gider.', 'Select one to jump to that moment in the video.'], parts2: ['Bu işin bölümleri', 'Parts of this project'], kareAlt: ['Bölümün aşamalarından kareler', 'Frames from each stage of the level'], topAlt: ['Bölümün üstten haritası', 'Top-down map of the level'], ent: ['Giriş', 'Start'], exi: ['Çıkış', 'Exit'], diff: ['Zorluk', 'Difficulty'], mapAlt: ['Bölümün kesit haritası', 'Cutaway map of the level'], ptest: ['Oyuncu testinde ne değişti', 'What playtesting changed'], found: ['Sorun', 'Issue'], fixed: ['Sonuç', 'Outcome'], missing: ['Bu iş bulunamadı.', 'Project not found.'], skills: ['Neler yapıyorum', 'What I do'], toolkit: ['Kullandığım araçlar', 'Tools I use'], award: ['Ödül', 'Award'], awardTodo: ['Hackathon ödülü: doğru adı eklenecek', 'Hackathon award: exact name to be added'], cv: ['CV indir', 'Download CV'],
  asama: ['Aşamalar', 'Stages'], nod: ['Blender node’ları', 'Blender nodes'], nodP: ['Zümrüdün ışığı ve hüzme bu node’larla kuruldu.', 'The emerald’s glow and the light shaft are built with these nodes.'], opt: ['Optimizasyon', 'Optimisation'], ucgen: ['üçgen', 'tris'],
  kars: ['Karşılaştır', 'Compare'], karsP: ['Çizgiyi sürükle ya da ok tuşlarını kullan.', 'Drag the line or use the arrow keys.'], karsM: ['Görünüm', 'View'], kunye: ['Teknik künye', 'Technical specs'], harita: ['Doku ve UV', 'Textures and UV'], haritaP: ['Büyütmek için birine bas.', 'Select one to enlarge it.'], kapat: ['Kapat', 'Close'], kiyA: ['Karşılaştırma çizgisi', 'Comparison line'], don: ['Odayı döndür', 'Turn the room'], donP: ['Sağa sola sürükle ya da ok tuşlarını kullan.', 'Drag left or right, or use the arrow keys.'], donA: ['Kafenin açısı', 'Angle of the room'], donI: ['Sürükle', 'Drag'], degis: ['Ne değişti?', 'What changed?'], ilkK: ['İlk sürümden kareler', 'Shots from the first version']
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
// Oyun motoru sol üstte rozet olarak, tasarım programları kart yazısının altında çerçevesiz küçük ikon olarak durur.
const icons = (keys, side) => { const m = keys.map(k => ENGINES[k]).filter(Boolean); return m.length ? `<span class="engs ${side}">${m.map(([n, f]) => `<img class="eng" src="assets/ikonlar/${f}" alt="${n}" title="${n}" width="30" height="30">`).join('')}</span>` : ''; };
const badge = w => icons([engineOf(w)], 'l');
const progs = w => { const m = ['figma', 'photoshop', 'procreate', 'infinite painter', 'blender', 'substance painter'].filter(k => (w.tools || '').toLowerCase().includes(k)).map(k => ENGINES[k]); return `<span class="progs">${m.map(([n, f]) => `<img src="assets/ikonlar/sade-${f.replace('.png', '.webp')}" alt="${n}" title="${n}">`).join('')}</span>`; };
// Kart boyutunda net kopyalar (kucuk-resimler.mjs hazırlar); kopya yoksa asıl resim gösterilir.
const thumb = (src, alt, cls) => { if (!src || !src.startsWith('assets/works/')) return pic(src, alt, cls); const k = e('assets/kucuk/' + src.slice(13).replace(/\.\w+$/, '').replaceAll('/', '-')); return `<div class="pic"><img src="${k}-720.jpg" srcset="${[320, 480, 720, 1080].map(n => `${k}-${n}.jpg ${n}w`).join(', ')}" sizes="auto, (max-width: 640px) 90vw, ${page === 'home' ? '45vw' : '380px'}" alt="${e(alt)}" loading="lazy" onerror="this.onerror=null;this.removeAttribute('srcset');this.src='${e(src)}'"></div>`; };
const card = (w, q = {}) => `<a class="card" href="${url('is.html', { id: w.id, ...q })}">${thumb(w.cover || (w.images || [])[0], full(w), tone(w))}${badge(w)}<h3>${e(L(w.title))}</h3><p>${e([gName(w), ...subNames(w).slice(0, 2)].filter(Boolean).join(', '))}</p>${progs(w)}</a>`;
const page = document.body.dataset.page;

// Ses ve efekt düğmeleri: simge, ad ve o anki durum birlikte yazar
const ayarDugme = (sinif, ad, acik, yol) => `<button type="button" class="hap ${sinif}" aria-pressed="${acik}"><svg viewBox="0 0 24 24" aria-hidden="true">${yol}</svg><span>${t(ad)}</span><span class="durum" aria-hidden="true"><i>${t('on')}</i><i>${t('off')}</i>${ad === 'fx' ? `<i>${t('calm')}</i>` : ''}</span></button>`;
const top = () => `<a class="skip" href="#main">${t('skip')}</a><header><div class="in"><a class="logo" href="${url('index.html')}" aria-label="${e(SITE.name)}">AHS</a>
<nav aria-label="${t('menu')}">${[['isler.html', 'works', ['works', 'work']], ['index.html', 'UI', [], '#ui'], ['hakkimda.html', 'about', ['about']], ['', 'contact', [], '#contact']].map(([p, k, on, h = '']) => `<a href="${p ? url(p, {}, h) : h}"${on.includes(page) ? ' aria-current="page"' : ''}>${k === 'UI' ? 'UI' : t(k)}</a>`).join('')}</nav>
<div class="lang" role="group" aria-label="${t('language')}">${['tr', 'en'].map(l => `<button type="button" data-lang="${l}" lang="${l}" aria-label="${l === 'tr' ? 'Türkçe' : 'English'}" aria-pressed="${l === lang}">${l === 'tr' ? 'TR' : 'ENG'}</button>`).join('')}</div><div class="ayar" role="group" aria-label="${t('prefs')}">${ayarDugme('sesdugme', 'sound', false, '<path d="M4 9.500H8L13 5V19L8 14.500H4Z" fill="currentColor"/><path class="dalga" d="M16 9Q18.500 12 16 15M18.500 6.500Q22.500 12 18.500 17.500"/><path class="carpi" d="M16.500 9.500L21.500 14.500M21.500 9.500L16.500 14.500"/>')}${ayarDugme('efektdugme', 'fx', !efektsiz, '<circle class="top" cx="16" cy="12" r="5.500" fill="currentColor" stroke="none"/><path class="dalga" d="M3 6.500H9.500M1.500 12H7.500M3 17.500H9.500"/><path class="carpi" d="M12 2.500A9.500 9.500 0 1 0 12 21.500A9.500 9.500 0 1 0 12 2.500M5.300 5.300L18.700 18.700"/><path class="sakin" d="M1.500 12Q3.500 9.500 5.500 12T9 12"/>')}</div></div></header>`;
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
const clip = ([s, n, d, sade], big) => { const v = /\.mp4$/.test(s), pic = `<div class="pic">${v ? `<video data-auto data-loop src="${e(s)}" poster="${e(still(s))}" muted loop playsinline preload="none" aria-label="${e(L(n))}"></video>` : `<img src="${e(s)}" alt="${e(L(n))}" loading="lazy">`}</div>`; return `<figure>${big || !v ? `<a class="shot" href="${e(s)}" target="_blank" rel="noopener">${pic}</a>` : pic}${sade ? '' : `<figcaption><strong>${e(L(n))}</strong><span>${e(L(d))}</span></figcaption>`}</figure>`; };
const clips = w => w.clips ? `<div class="clips">${w.clips.map((g, i) => `<section><div class="lh"><h2>${e(L(g.title))}</h2>${i ? '' : `<button type="button" class="more" data-loops>${t('stop')}</button>`}</div>${g.text ? `<p>${e(L(g.text))}</p>` : ''}<div class="cg${g.cols ? ' c' + g.cols : ''}">${g.items.map(x => clip(x, g.cols)).join('')}</div></section>`).join('')}</div>` : '';

/* UI sahnesi */
const demoSrc = d => d.src + (/^https?:/.test(d.src) ? '' : '?lang=' + lang);
const frame = d => `<iframe src="${e(demoSrc(d))}" title="${e(d.title)}, UI"${d.ratio ? ` style="aspect-ratio:${e(d.ratio)};height:auto"` : ''} loading="lazy" allow="fullscreen; gamepad; autoplay"></iframe>`;
const still = s => s.replace(/\.\w+$/, '-kare.jpg');
// Kısa tanıtım videosu: bölüm düğmeleri videoda o ana atlar.
const reel = w => w.reel ? `<h2 class="sub">${t('reel')}</h2><div class="vid pic reel"><video data-auto src="${e(w.reel.src)}" poster="${e(still(w.reel.src))}" controls muted playsinline preload="none" aria-label="${e(full(w))}"></video></div><div class="chaps" role="group" aria-label="${t('chapters')}">${w.reel.chapters.map(([s, n]) => `<button type="button" class="chip" data-at="${s}">${e(L(n))} <small>0:${String(Math.floor(s)).padStart(2, '0')}</small></button>`).join('')}</div>` : '';
// Canlı tempo ekranı: video, harita ve gerilim eğrisi aynı ana bakar. Eğrinin x ekseni aşamadır, saniye değil.
const gerilim = (P, x) => { const i = Math.max(1, P.findIndex(p => p[0] >= x)), [a, b] = [P[i - 1], P[i]], u = Math.min(1, Math.max(0, (x - a[0]) / (b[0] - a[0]))); return a[1] + (b[1] - a[1]) * u * u * (3 - 2 * u); };
// Haritadaki portal geçişi: noktalardan yumuşak bir yol çizer, üstüne gidiş yönünde ok başları koyar.
const akis = P => {
  const at = i => P[Math.min(P.length - 1, Math.max(0, i))], n = [];
  for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < 14; k++) { const u = k / 14, [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; n.push([0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u ** 3))); }
  n.push(P[P.length - 1]);
  const b = [0]; for (let i = 1; i < n.length; i++) b.push(b[i - 1] + Math.hypot(n[i][0] - n[i - 1][0], n[i][1] - n[i - 1][1]));
  const boy = b[b.length - 1], adet = Math.max(1, Math.round(boy / 190)), ok = Array.from({ length: adet }, (_, k) => { const i = Math.max(1, b.findIndex(x => x >= boy * (k + .6) / adet)), [x, y] = n[i], ac = Math.atan2(y - n[i - 1][1], x - n[i - 1][0]) * 180 / Math.PI; return `<path class="ok" d="M-15 -17L19 0L-15 17Z" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${ac.toFixed(0)})"/>`; }).join('');
  const c = 'M' + n.map(q => q.map(Math.round).join(' ')).join('L');
  return `<path class="alt" d="${c}"/><path class="iz pt" d="${c}"/>${ok}`;
};
// Harita simgeleri: aynı çizim haritada, açıklamada ve mekanik listesinde kullanılır.
const SIMGE = {
  heykel: [['Kuş heykeli', 'Bird statue'], '<path d="M3 8.5C6 8 7.5 10 9 12c1-4 4-7 9-7-1 2-1 3-1 4 0 5-3 8-8 8H4l3-3C5 13 4 11 3 8.5Z"/>'],
  kus: [['Kuş butonu', 'Bird button'], '<rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M6 10c3 0 4 1 5 3 1-3 3-5 7-5-1 1-1 2-1 3 0 3-2 5-5 5H7l2-2c-2-1-3-2-3-4Z"/>'],
  platform: [['Hareketli platform', 'Moving platform'], '<path d="M2 14h9v4H2zM13 7h9v4h-9z"/><path d="M6 11V5m-2.500 2.500L6 5l2.500 2.500" fill="none" stroke="currentColor" stroke-width="2"/>'],
  alev: [['Alev', 'Fire'], '<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 3 4 1-2 2-5 1-9Z"/>'],
  ruzgar: [['Rüzgar', 'Wind'], '<path d="M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h7" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/>'],
  ruzgarb: [['Rüzgar butonu', 'Wind button'], '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.400"/><path d="M7 11h6a2 2 0 1 0-2-2M7 14.500h8" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>'],
  kapi: [['Kapı', 'Door'], '<path d="M5 21V10a7 7 0 0 1 14 0v11h-6V9h-2v12Z"/>'],
  cerceve: [['Çerçeveler', 'Frames'], '<path d="M19 12a7 7 0 1 1-2.500-5.400M17 2v5h-5" fill="none" stroke="currentColor" stroke-width="2.400"/><path d="M9 9h6v6H9z"/>'],
  ipucu: [['Gizli resim', 'Hidden painting'], '<path d="M3 4h18v16H3Zm2.500 2.500v9l4-4 3 3 3-4 3 4v-8Z" fill-rule="evenodd"/>'],
  parca: [['Kutsal parça', 'Sacred piece'], '<path d="M12 2l2.800 6.600L22 9.300l-5.400 4.700 1.600 7L12 17.300 5.800 21l1.600-7L2 9.300l7.200-.7Z"/>'] };
Object.assign(SIMGE, {
  esya: [['Saklanılan eşya', 'Object to hide behind'], '<path d="M12 3.500 21.500 20h-19Z"/>'],
  masa: [['Altına girilen masa', 'Table to hide under'], '<path d="M2 6h20v4h-2v10h-2.800V10H6.800v10H4V10H2Z"/>'],
  run: [['Büyülü rün', 'Magical rune'], '<circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3 17.300 19.300 3.400 9.200h17.200L6.700 19.300Z" fill="none" stroke="currentColor" stroke-width="1.600"/>'],
  vitray: [['Vitray parçası', 'Glass piece'], '<path d="M13 2 16 9 12 14l4 8H7V11c0-4 2.500-7 6-9Z"/>'],
  vkapi: [['Vitray kapı', 'Stained-glass door'], '<path d="M4 22V10a8 8 0 0 1 16 0v12Zm3-2h4V5.700A5 5 0 0 0 7 10Zm6 0h4V10a5 5 0 0 0-4-4.300Z" fill-rule="evenodd"/>'] });
// Işıklar: renk tek ipucu olmasın diye her birinin çizimi de farklı.
Object.assign(SIMGE, {
  mor: [['Mor kutu', 'Purple tile'], '<path d="M4 6.500 6.500 4 12 9.500 17.500 4 20 6.500 14.500 12 20 17.500 17.500 20 12 14.500 6.500 20 4 17.500 9.500 12Z"/>'],
  pembe: [['Pembe zemin', 'Pink floor'], '<path d="M12 1.500 16 6.500h-2.700v4.200h4.200V8l5 4-5 4v-2.700h-4.200v4.200H16l-4 5-4-5h2.700v-4.200H6.500V16l-5-4 5-4v2.700h4.200V6.500H8Z"/>'],
  dugme: [['Mavi buton', 'Blue button'], '<rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="2.400"/><rect x="8" y="8" width="8" height="8" rx="1"/>'],
  buz: [['Buz zemin', 'Ice floor'], '<path d="M12 2v20M3.300 7l17.400 10M20.700 7 3.300 17" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/>'],
  kaya: [['Kaya', 'Rock'], '<path d="M2.500 19 6 9l5-5 6 3.500L21.500 19Z"/>'],
  saat: [['Süre', 'Timer'], '<circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" stroke-width="2.400"/><path d="M12 8.500V13l3 2M9 2.500h6" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/>'],
  kirmizi: [['Kırmızı ışık', 'Red light'], '<path d="M4 4.500 7 3.500 12 9l5-5.500 3 1-5.500 7.500 5.500 7.500-3 1L12 15l-5 5.500-3-1L9.500 12Z"/>'],
  beyaz: [['Beyaz ışık', 'White light'], '<path d="M4 10h16v4H4Z"/>'],
  yesil: [['Yeşil ışık', 'Green light'], '<path d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6Z"/>'],
  camgobegi: [['Camgöbeği ışık', 'Cyan light'], '<path d="M12 2v20M3.300 7l17.400 10M20.700 7 3.300 17" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/>'],
  sari: [['Sarı ışık', 'Yellow light'], '<path d="M7.500 8.500A4.500 4.500 0 1 1 12 13v2.500" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="12" cy="20" r="2"/>'],
  pres: [['Pres kayalar', 'Press rocks'], '<path d="M3 2h18v4H3zM3 18h18v4H3zM12 11.500 8.500 7.500h7zM12 12.500l3.500 4h-7z"/>'],
  kontrol: [['Checkpoint', 'Checkpoint'], '<path d="M5 2h2.500v1.500H20L16.500 8 20 12.500H7.500V22H5Z"/>'],
  tapinak: [['Tapınak', 'Temple'], '<path d="M12 2 22 8v2H2V8ZM4 11.500h3V18H4zM10.500 11.500h3V18h-3zM17 11.500h3V18h-3zM2 19.500h20V22H2z"/>'],
  esya2: [['Tapınaktaki eşya', 'Temple item'], '<path d="M12 2l2.800 6.600L22 9.300l-5.400 4.700 1.600 7L12 17.300 5.800 21l1.600-7L2 9.300l7.200-.7Z"/>'],
  sembol: [['Sembol dizisi', 'Symbol sequence'], '<path d="M7 3l5 8H2Z"/><circle cx="17.500" cy="7" r="4"/><path d="M8 14h8v8H8z"/>'],
  anahtar: [['Anahtar parçası', 'Key piece'], '<path d="M7.500 6a5.500 5.500 0 0 1 5.200 4H22v4h-2v3h-3.500v-3h-3.800A5.500 5.500 0 1 1 7.500 6Zm0 3.500a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" fill-rule="evenodd"/>'],
  basamak: [['Platform', 'Platform'], '<path d="M2 15h8v5H2zM8 8h8v5H8zM15 2h7v5h-7z"/>'],
  diken: [['Dikenler', 'Spikes'], '<path d="M2 20 6 5l3 10 3-12 3 12 3-10 4 15Z"/>'],
  kristal: [['Kristal', 'Crystal'], '<path d="M12 1.500 18.500 9 12 22.500 5.500 9Z"/>'],
  kure: [['Dikenli küre', 'Spiked ball'], '<circle cx="12" cy="12" r="5.500"/><path d="M12 1.500v21M1.500 12h21M4.600 4.600l14.800 14.800M19.400 4.600 4.600 19.400" stroke="currentColor" stroke-width="2"/>'] });
const ORTA = { esya: '0 -.5', heykel: '-1.5 -1', alev: '0 -1', ruzgar: '0 -1', cerceve: '0 -.5', parca: '0 -.5', platform: '0 -.5' }; // çizimleri optik olarak ortalar
const simge = (k, x) => `<i class="sim s-${k}"${x ? ` data-an="${x[3]}" data-tur="${k}" title="${SIMGE[k][0][lang === 'tr' ? 0 : 1]}" style="left:${x[0]}%;top:${x[1]}%"` : ''}><svg viewBox="${ORTA[k] || '0 0'} 24 24" fill="currentColor" aria-hidden="true">${SIMGE[k][1]}</svg></i>`;
const pace = w => {
  const p = w.pace; if (!p) return '';
  const lej = p.simgeler ? `<div class="lej sol">${[...new Set(p.simgeler.map(s => s[2]))].map(k => `<button type="button" data-goster="${k}" aria-pressed="false">${simge(k)}${SIMGE[k][0][lang === 'tr' ? 0 : 1]}</button>`).join('')}<p>${t('legP')}</p></div>` : '', N = p.asamalar.length, yol = Array.from({ length: N * 24 + 1 }, (_, i) => `${(i / 24 * 100).toFixed(1)} ${(94 - gerilim(p.egri, i / 24) * 84).toFixed(1)}`).join('L');
  return `<section class="pace"><h2 class="sub">${t('pace')}</h2><p class="pn">${t('paceP')}</p>
<div class="pg${lej ? ' ust' : ''}${p.esit ? ' esit' : ''}"><div><div class="pic pv"><video data-auto src="${e(p.src)}" poster="${e(still(p.src))}" controls muted playsinline preload="none" aria-label="${e(full(w))}"></video></div>${lej}</div>
<div class="ph2">${p.plan ? `<div class="hsec" role="group" aria-label="${t('mapSel')}">${[p, p.plan].map((x, i) => `<button type="button" data-harita="${i}" aria-pressed="${!i}">${e(L(x.ad))}</button>`).join('')}</div>` : ''}<div class="harita${p.size[1] > p.size[0] ? ' dik' : ''}${p.simgeler ? ' genis' : ''}" style="aspect-ratio:${p.size.join('/')}"><img src="${e(p.map)}" width="${p.size[0]}" height="${p.size[1]}" alt="${t(p.alt || (p.anahtarlar || p.simgeler ? 'topAlt' : 'mapAlt'))}" loading="lazy"><svg class="akis" viewBox="0 0 1538 1223" aria-hidden="true">${p.asamalar.map((a, i) => a.portal ? `<g data-pace="${i}">${akis(a.portal)}</g>` : '').join('')}</svg><em style="left:${p.giris[0]}%;top:${p.giris[1]}%">${t('ent')}</em>${p.cikis ? `<em style="left:${p.cikis[0]}%;top:${p.cikis[1]}%">${t('exi')}</em>` : ''}${(p.simgeler || []).map(s => simge(s[2], s)).join('')}${(p.anahtarlar || []).map(([x, y, r]) => `<i class="ank ${r}" style="left:${x}%;top:${y}%"></i>`).join('')}${(p.portallar || []).map(([x, y]) => `<i class="pr" style="left:${x}%;top:${y}%"></i>`).join('')}${p.asamalar.map((a, i) => `<b data-pace="${i}" style="left:${a.yer[0]}%;top:${a.yer[1]}%" aria-hidden="true">${i + 1}</b>`).join('')}</div>${p.plan ? `<div class="harita dik genis" hidden style="aspect-ratio:${p.size.join('/')}"><img src="${e(p.plan.map)}" width="${p.size[0]}" height="${p.size[1]}" alt="${t('planAlt')}" loading="lazy"><em style="left:${p.plan.giris[0]}%;top:${p.plan.giris[1]}%">${t('ent')}</em>${p.plan.simgeler.map(s => simge(s[2], s)).join('')}${p.plan.yerler.map((y, i) => `<b data-pace="${i}" style="left:${y[0]}%;top:${y[1]}%" aria-hidden="true">${i + 1}</b>`).join('')}</div>` : ''}<div class="lej">${p.portallar ? `<span><svg viewBox="0 0 34 12" width="34" height="12" aria-hidden="true"><path d="M0 6H24" stroke-dasharray="5 4"/><path class="ok" d="M22 0L34 6L22 12Z"/></svg>${t('jump')}</span><span><i class="pr"></i>${t('spot')}</span>` : ''}${(p.anahtarlar || []).map(a => `<span><i class="ank ${a[2]}"></i>${t(a[2])}</span>`).join('')}</div></div></div>
<div class="egri" aria-hidden="true"><span class="ey u">${t('tense')}</span><span class="ey a">${t('calm2')}</span><svg viewBox="0 0 ${N * 100} 100" preserveAspectRatio="none"><defs><linearGradient id="pgr" gradientUnits="userSpaceOnUse" x1="0" y1="10" x2="0" y2="94"><stop stop-color="#ff9a3a"/><stop offset="1" stop-color="#4aa8ff"/></linearGradient><linearGradient id="pgd" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100"><stop stop-color="#ff9a3a" stop-opacity=".34"/><stop offset="1" stop-color="#4aa8ff" stop-opacity=".04"/></linearGradient><clipPath id="pgk"><rect class="gec" width="0" height="100"/></clipPath></defs>${Array.from({ length: N - 1 }, (_, i) => `<path class="bol" d="M${(i + 1) * 100} 0V100"/>`).join('')}<path class="hat" d="M${yol}"/><g clip-path="url(#pgk)"><path d="M0 100L${yol}L${N * 100} 100Z" fill="url(#pgd)"/><path class="hat on" d="M${yol}" stroke="url(#pgr)"/></g></svg><i class="nokta"></i></div>
<ol class="asama" style="--n:${N}">${p.asamalar.map((a, i) => `<li><button type="button" data-pace="${i}"${i ? '' : ' aria-current="step"'}><span class="no">${i + 1}</span><strong>${e(L(a.his))}</strong><span class="ad">${e(L(a.ad))}</span></button><p>${e(L(a.ne))}</p><p class="nd">${e(L(a.neden))}</p></li>`).join('')}</ol>${p.mekanikler ? `<div class="mek"><h3>${t('mech')}</h3><p class="pn">${t('mechP')}</p><ul>${p.mekanikler.map(([k, s, n, d]) => `<li><button type="button" data-an="${s}">${simge(k)}<strong>${e(L(n))}</strong></button><p>${e(L(d))}</p></li>`).join('')}</ul></div>` : ''}
</section>${p.test ? `<section class="ptest"><h2 class="sub">${p.testAd ? e(L(p.testAd)) : t('ptest')}</h2><dl>${p.test.map(([a, b]) => `<div><dt><span>${p.testK ? e(L(p.testK[0])) : t('found')}</span>${e(L(a))}</dt><dd><span>${p.testK ? e(L(p.testK[1])) : t('fixed')}</span>${e(L(b))}</dd></div>`).join('')}</dl></section>` : ''}`;
};
// Eski/yeni karşılaştırması, döndürülebilen kare dizisi ve değişiklik listesi.
// Karşılaştırma görünümleri: önce eski/yeni (varsa), sonra işin `teknik.modlar` listesi. Her biri { ad, sol: [etiket, görsel], sag: [etiket, görsel] }.
const modlar = w => [...(w.kiyas ? [{ ad: w.kiyas.ad.join(' / '), sol: [w.kiyas.ad[0], w.kiyas.src[0]], sag: [w.kiyas.ad[1], w.kiyas.src[1]] }] : []), ...((w.teknik || {}).modlar || [])];
const karsilastir = w => {
  const M = modlar(w); if (!M.length) return '';
  const m = M[0], im = ([n, s], c) => `<img${c} src="${e(s)}" width="1920" height="1080" alt="${e(full(w))}, ${e(L(n))}">`;
  return `<section class="kiy kars"><h2 class="sub">${t('kars')}</h2><p class="pn">${t('karsP')}</p>${M.length > 1 ? `<div class="kmod" role="group" aria-label="${t('karsM')}">${M.map((x, i) => `<button type="button" class="chip" data-mod="${i}" aria-pressed="${!i}">${e(L(x.ad))}</button>`).join('')}</div>` : ''}<div class="pic kb">${im(m.sag, '')}${im(m.sol, ' class="on"')}<b>${e(L(m.sol[0]))}</b><b>${e(L(m.sag[0]))}</b><i aria-hidden="true"></i><input type="range" min="0" max="100" step=".5" value="50" aria-label="${t('kiyA')}"></div></section>`;
};
const kunye = w => w.teknik && w.teknik.kunye ? `<section class="kiy"><h2 class="sub">${t('kunye')}</h2><dl class="kunye">${w.teknik.kunye.map(([a, b, n]) => `<div><dt>${e(L(a))}</dt><dd>${e(L(b))}${n ? `<small>${e(L(n))}</small>` : ''}</dd></div>`).join('')}</dl></section>` : '';
const nodlar = w => { const h = w.teknik.haritalar, n = w.teknik.nodlar; return n ? `<h3 class="nb">${t('nod')}</h3><p class="pn">${t('nodP')}</p><div class="hg ng">${n.map(([n, s, a], i) => `<figure><button type="button" class="pic" data-buyut="${h.length + i}" aria-haspopup="dialog"><img src="${e(s)}" width="1600" height="900" alt="${e(L(n))}" loading="lazy"></button><figcaption><strong>${e(L(n))}</strong><span>${e(L(a))}</span></figcaption></figure>`).join('')}</div>` : ''; };
// Poligon karşılaştırması: [etiket, üçgen sayısı, açıklama]. Çubuk en yüksek sayıya göre çizilir.
const optim = w => { const o = w.teknik && w.teknik.optim; if (!o) return ''; const m = Math.max(...o.asama.map(x => x[1])), f = new Intl.NumberFormat(lang === 'tr' ? 'tr-TR' : 'en-US'); return `<section class="kiy"><h2 class="sub">${t('opt')}</h2>${L(o.giris).map(x => `<p class="kg">${e(x)}</p>`).join('')}<dl class="opt">${o.asama.map(([a, n, b]) => `<div><dt>${e(L(a))}</dt><dd><b>${f.format(n)} <small>${t('ucgen')}</small></b><i style="width:${(n / m * 100).toFixed(1)}%" aria-hidden="true"></i><span>${e(L(b))}</span></dd></div>`).join('')}</dl></section>`; };
const haritalar = w => { const h = w.teknik && w.teknik.haritalar; return h ? `<section class="kiy"><h2 class="sub">${t('harita')}</h2><p class="pn">${t('haritaP')}</p><div class="hg">${h.map(([n, s, a], i) => `<figure><button type="button" class="pic" data-buyut="${i}" aria-haspopup="dialog"><img src="${e(s)}" width="2048" height="2048" alt="${e(L(n))}" loading="lazy"></button><figcaption><strong>${e(L(n))}</strong><span>${e(L(a))}</span></figcaption></figure>`).join('')}</div>${nodlar(w)}${w.teknik.haritaNot ? `<p class="kg">${e(L(w.teknik.haritaNot))}</p>` : ''}</section>` : ''; };
const cevir = w => { const d = w.don; return d ? `<section class="kiy cevir"><h2 class="sub">${d.ad ? e(L(d.ad)) : t('don')}</h2><p class="pn">${t('donP')}</p><div class="pic kb"><img src="${e(d.yol.replace('#', d.bas))}" width="1440" height="810" alt="${e(full(w))}"><canvas width="1440" height="810" aria-hidden="true"></canvas><span class="ipucu" aria-hidden="true"><svg viewBox="0 0 34 12" width="34" height="12"><path d="M7 1L2 6L7 11M27 1L32 6L27 11M2 6H32"/></svg>${t('donI')}</span><input type="range" min="0" max="${d.n - 1}" step="any" value="${d.bas}" aria-label="${t('donA')}"></div></section>` : ''; };
// kiyas.asama varsa "Ne değişti?" listesi yerine görselli aşamalar çizilir: [görsel, ad, açıklama]
const asamalar = w => { const b = ((w.teknik && w.teknik.haritalar) || []).length + ((w.teknik && w.teknik.nodlar) || []).length; return `<section class="kiy"><h2 class="sub">${t('asama')}</h2><div class="hg ng as">${w.kiyas.asama.map(([s, n, a], i) => `<figure><button type="button" class="pic" data-buyut="${b + i}" aria-haspopup="dialog"><img src="${e(s)}" width="1600" height="900" alt="${e(L(n))}" loading="lazy"></button><figcaption><strong>${e(L(n))}</strong><span>${e(L(a))}</span></figcaption></figure>`).join('')}</div></section>`; };
const degisim = w => { const k = w.kiyas; return k && k.asama ? (w.images ? `<h2 class="sub">${k.kare ? e(L(k.kare)) : t('ilkK')}</h2>` : '') : k && k.fark ? `<section class="kiy"><h2 class="sub">${t('degis')}</h2>${L(k.giris).map(x => `<p class="kg">${e(x)}</p>`).join('')}<dl class="kd">${k.fark.map(([a, b]) => `<div><dt>${e(L(a))}</dt><dd>${e(L(b))}</dd></div>`).join('')}</dl>${k.son ? `<p class="kg">${e(L(k.son))}</p>` : ''}</section>${w.images ? `<h2 class="sub">${k.kare ? e(L(k.kare)) : t('ilkK')}</h2>` : ''}` : ''; };
const kiyas = w => karsilastir(w) + clips({ clips: w.anim }) + (w.kiyas && w.kiyas.asama ? asamalar(w) : '') + kunye(w) + optim(w) + cevir(w) + haritalar(w) + degisim(w);
// Sessiz, kendi kendine dönen kısa videolar (GIF yerine).
const loops = w => w && w.loops ? `<div class="loops"><div class="lh"><h3>${t('loops')}</h3><button type="button" class="more" data-loops>${t('stop')}</button></div><div class="lg">${w.loops.map(([s, n]) => `<figure><div class="pic"><video data-auto data-loop src="${e(s)}" poster="${e(still(s))}" muted loop playsinline preload="none" aria-label="${e(L(n))}"></video></div><figcaption>${e(L(n))}</figcaption></figure>`).join('')}</div></div>` : '';
const under = d => { const w = shown.find(x => x.id === d.work); return `<p>${UI_DEMOS.length > 1 ? '' : `<strong>${e(d.title)}.</strong> ${e(L(d.hint))} `}${d.sample && SITE.draft ? `<span class="todo">${t('sample')}</span>` : ''}</p><p>${w ? `<a class="more" href="${url('is.html', { id: w.id })}">${t('details')}</a>` : ''} &nbsp; <a class="more" href="${url('isler.html', { c: 'd2', s: 'ui' })}">${t('moreUi')}</a></p>${loops(w)}`; };
const face = () => SITE.portrait ? pic(SITE.portrait, SITE.name, 'd3') : '';
const award = () => L(SITE.award.name) ? `<p><strong>${e(L(SITE.award.note))}:</strong> ${e(L(SITE.award.name))}</p>` : SITE.draft ? `<p>${todo('awardTodo')}</p>` : '';

/* Başlık yanındaki göz: Dream Center logosundan. Bebek fareyi izler, ara ara kırpar, tıklayınca da kırpar. */
const GOZ = 'M125.7 195.7C137.9 187.9 149.3 184.3 163.6 184.3C179.3 185 190.7 195 198.6 213.6C186.4 217.1 172.1 212.1 157.9 207.1C146.4 203.6 136.4 200 125.7 195.7Z';
const goz = () => `<svg class="goz" viewBox="0 0 360 360" aria-hidden="true"><defs><clipPath id="gk"><path d="${GOZ}"/></clipPath><clipPath id="gb"><circle cx="165" cy="198" r="19"/></clipPath><linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#8d6a55"/><stop offset=".55" stop-color="#f0cf9c"/></linearGradient></defs><image href="assets/ikonlar/goz.webp" width="360" height="360"/><g clip-path="url(#gk)"><path d="${GOZ}" fill="url(#gd)"/><g class="bebek"><circle cx="165" cy="198" r="19.500" fill="#20152a"/><g clip-path="url(#gb)"><image href="assets/ikonlar/goz.webp" width="360" height="360" clip-path="url(#gk)"/></g></g><path class="kapak" d="M115 146H210V218Q160 222 115 196Z" fill="#c79b5e" stroke="#2a1830" stroke-width="5"/></g></svg>`;
/* Alevli Yumurta: içindeki kıvrımlar ortadan tepeye yükselir, kenarlardan basamak basamak iner; fare yaklaşınca hızlanıp parlar. */
const yumurta = () => '<span class="sus yumurta" aria-hidden="true"><img src="assets/ikonlar/yumurta.webp?v=3" width="266" height="290" alt=""></span>';
/* Koşan kedi: Alp'in çizdiği altı koşu karesi (kedi.webp, yan yana). Bölüm görününce sağdan koşup gelir, durunca göz kırpar. Tıklayınca yarı yarıya olasılıkla ya bir tur atar ya da başlığın son harfine sürtünür, kalp çıkar ve yerine döner. */
const kedi = () => '<span class="sus kedi" aria-hidden="true"><span class="kk"></span></span>';
const geri = (u, ad) => `<a class="back" href="${u}">${OK}<span>${ad}</span></a>`;
const home = () => geri(url('index.html'), t('homeP'));
const OK = '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13.500 8h-11M7 3.500 2.500 8 7 12.500"/></svg>';
const pages = {
  home() {
    const demos = UI_DEMOS;
    return `<section class="hero"><img class="bg" src="${e(SITE.hero.src)}" alt="${e(L(SITE.hero.alt))}" fetchpriority="high"><div class="in"><div class="txt"><h1>${e(SITE.name)}</h1><p class="role">${e(L(SITE.role))}</p><p>${e(L(SITE.intro))}</p><div class="cta"><a class="btn" href="${url('isler.html')}">${t('see')}</a><a class="btn alt" href="#ui">${t('tryUi')}</a></div></div></div></section>
${winner(shown.find(w => w.id === SITE.award.work))}<section class="band light" id="alanlar"><div class="in"><div class="head"><div class="hi"><h2>${t('doors')}</h2>${goz()}</div><p>${t('doorsP')}</p></div>${GROUPS.map(g => `<div class="door" data-g="${g.id}"><div><h3><a href="${url('isler.html', { c: g.id })}">${e(L(g.name))}</a></h3><p>${e(L(g.line))}</p></div><ul>${Object.entries(g.subs).map(([k, n]) => [k, n, shown.filter(w => w.tags.includes(k)).length]).filter(x => x[2]).map(([k, n, c]) => `<li><a class="chip" href="${url('isler.html', { c: g.id, s: k })}">${e(L(n))} <small>${c}</small></a></li>`).join('')}</ul></div>`).join('')}</div></section>
<section class="band" id="one-cikan"><div class="in"><div class="head"><div class="hi"><h2>${t('feat')}</h2>${yumurta()}</div><span class="alevok" aria-hidden="true"></span><a class="more" href="${url('isler.html')}">${t('allWorks')} (${shown.length})</a></div><div class="grid feat">${shown.filter(w => w.featured).map(w => card(w)).join('')}</div></div></section>
<section class="band light" id="ui"><div class="in"><div class="head"><h2>UI</h2><p>${t('uiP')}</p></div><div class="stage${demos.length > 1 ? '' : ' one'}"><div id="uiframe"${demos.length > 1 ? ' role="tabpanel" aria-label="UI"' : ''}>${frame(demos[0])}</div>${demos.length > 1 ? `<div class="tabs" role="tablist" aria-label="UI">${demos.map((d, i) => `<button type="button" role="tab" id="tab-${e(d.id)}" aria-controls="uiframe" aria-selected="${!i}" tabindex="${i ? -1 : 0}" data-demo="${i}"><b>${e(d.title)}</b><span>${e(L(d.hint))}</span></button>`).join('')}</div>` : ''}</div><div class="under" id="uiunder">${under(demos[0])}</div></div></section>
<section class="band dark2" id="oyunlar"><div class="in"><div class="head"><div class="hi"><h2>${t('games')}</h2>${kedi()}</div></div><div class="games">${Object.entries(GAMES).map(([k, g]) => { const n = shown.filter(w => w.game === k).length; return n || g.url || SITE.draft ? `<div><h3>${e(g.name)}</h3><p>${L(g.line) ? e(L(g.line)) : todo('noLine')}</p><span>${n ? `<a class="more" href="${url('isler.html', { g: k })}">${t('gameWorks', n)}</a>` : ''}${g.url ? ext(g.url, t('play'), 'more') : ''}</span></div>` : ''; }).join('')}</div></div></section>
<section class="band"><div class="in me${SITE.portrait ? '' : ' solo'}">${face()}<div class="body"><h2>${t('about')}</h2>${L(SITE.about).map(p => `<p>${e(p)}</p>`).join('')}${award()}<p><a class="btn alt" href="${url('hakkimda.html')}">${t('moreAbout')}</a></p></div></div></section>`;
  },
  works() {
    return `<section class="band top dk"><div class="in">${home()}<h1>${t('works')}</h1><div class="filters" id="filters"></div><div class="grid" id="list" aria-live="polite">${cards(filter({}), {})}</div></div></section>`;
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
    const T = w.sekmeler, ilk = T && (T.find(x => '#' + x.id === location.hash) || T.find(x => x.kat.includes(f.s) || (!f.s && x.kat.includes(f.c))) || T[0]), sek = (x, ic) => `<div class="bol" data-bol="${x.id}"${x === ilk ? '' : ' hidden'}>${ic}</div>`;
    const yas = y => y ? `<section class="part yas" id="yas"><h2>${e(L(y.ad))}</h2><div class="body">${L(y.text).map(x => `<p>${e(x)}</p>`).join('')}</div><div class="yg"><figure><video controls playsinline muted preload="none" src="${e(y.video)}" poster="${e(still(y.video))}" aria-label="${e(L(y.vn))}"></video><figcaption>${e(L(y.vn))}</figcaption></figure><figure><div class="yk">${y.kareler.map(([n, s], i) => `<img src="${e(s)}" width="1280" height="720" alt="${e(L(y.kn))}: ${n}" loading="lazy"${i ? '' : ' class="on"'}>`).join('')}</div><figcaption>${e(L(y.kn))}</figcaption><div class="yd" role="group" aria-label="${t('age')}">${y.kareler.map(([n], i) => `<button type="button" data-yas="${i}" aria-pressed="${!i}"><span>${t('age')}</span>${n}</button>`).join('')}</div></figure></div></section>` : '';
    const section = p => `<section class="part" id="${e(p.id)}"><h2>${e(L(p.title))}</h2><div class="body">${(L(p.text) || []).map(x => `<p>${e(x)}</p>`).join('') || `<p>${todo('noText')}</p>`}${[['tools', p.tools], ['credit', L(p.credit)]].filter(x => x[1]).map(([k, v]) => `<p class="meta">${t(k)}: ${e(v)}</p>`).join('')}</div>${media(p)}</section>`;
    return `<article class="band top"><div class="in">${geri(url('isler.html', f), t('works'))}<h1>${e(L(w.title))}</h1>${prize(w)}${T ? `<div class="sekme" role="group" aria-label="${t('parts2')}">${T.map(x => `<button type="button" data-sek="${x.id}" aria-pressed="${x === ilk}"><strong lang="en">${e(x.ad)}</strong><span>${e(L(x.alt))}</span></button>`).join('')}</div>` : ''}<div class="work"><div class="body">${T ? '' : text ? text.map(p => `<p>${e(p)}</p>`).join('') : `<p>${todo('noText')}</p>`}${T ? T.map(x => sek(x, (x.anlati ? x.anlati.map(([b, m, k]) => `<p><strong>${e(L(b))}</strong><br>${e(L(m))}${k ? `<br><a href="${url('is.html', { id: k[0] })}">${e(L(k[1]))}</a>` : ''}</p>`).join('') : text.map(p => `<p>${e(p)}</p>`).join('')) + L(x.text).map(p => `<p>${e(p)}</p>`).join(''))).join('') : ''}</div>
<dl>${g ? row('game', (g.url ? ext(g.url, g.name) : e(g.name)) + (L(g.line) ? `<small>${e(L(g.line))}</small>` : '')) : ''}${row('role', e(L(w.role)))}${row('tools', e(w.tools || ''))}${w.sure ? row('len', e(L(w.sure))) : ''}${w.zorluk ? row('diff', e(L(w.zorluk)) + (w.zorlukNot ? `<small>${e(L(w.zorlukNot))}</small>` : '')) : ''}${row('year', e((w.year && w.year.tr ? L(w.year) : w.year) || ''))}<div><dt>${t('areas')}</dt><dd>${w.tags.map(x => `<a href="${url('isler.html', { c: groupOf(x).id, s: x })}">${e(L(groupOf(x).subs[x]))}</a>`).join(', ')}</dd></div>${g && g.url && w.tags.includes('level') ? row('gameLink', ext(g.url, g.name + ', itch.io')) : ''}${w.credit ? row('credit', e(L(w.credit))) : ''}${w.link || (w.award && w.award.url) ? row('link', [].concat(w.link || [], w.award && w.award.url ? { url: w.award.url, name: t('news') } : []).map(l => ext(l.url, l.name)).join(', ')) : ''}</dl></div>
${kiyas(w)}${duo(w)}${w.duo ? `<button type="button" class="more" data-loops>${t('stop')}</button>` : ''}${T ? T.map(x => sek(x, (x.tempo ? pace(w) : '') + clips(x))).join('') : pace(w)}${reel(w)}${demo ? `<h2 class="sub">${t('tryIt')}</h2><div class="stage" style="display:block;margin-bottom:12px">${frame(demo)}</div><p style="margin-bottom:40px">${demo.sample ? todo('sample') : ''}</p>` : ''}${loops(w)}${clips(w)}${(T || w.clips || w.pace) && w.youtube ? `<details class="whole"><summary>${t('fullv')}</summary>${media({ ...w, images: [], slots: 0 })}</details>${w.pace && !T ? media({ ...w, video: 0, youtube: 0, needsVideo: 0 }) : ''}` : w.clips && w.video ? `<details class="whole"><summary>${t('whole')}</summary>${media(w)}</details>` : w.reel && w.video ? `<details class="whole"><summary>${t('fullv')}</summary>${media({ ...w, images: [], slots: 0 })}</details>${media({ ...w, video: 0, youtube: 0, needsVideo: 0 })}` : media(w)}${yas(w.yas)}${parts(w).map(section).join('')}
<div class="step">${near(-1) ? `<a class="more" href="${url('is.html', { id: near(-1).id, ...f })}">${t('prev')}: ${e(L(near(-1).title))}</a><a class="more" style="text-align:right" href="${url('is.html', { id: near(1).id, ...f })}">${t('next')}: ${e(L(near(1).title))}</a>` : ''}</div></div></article>`;
  },
  about() {
    return `<section class="band top"><div class="in">${home()}</div><div class="in me${SITE.portrait ? '' : ' solo'}">${face()}<div class="body"><h1>${t('about')}</h1>${L(SITE.about).map(p => `<p>${e(p)}</p>`).join('')}${award()}${SITE.cv ? `<p><a class="btn" href="${e(SITE.cv)}" download>${t('cv')}</a></p>` : ''}</div></div></section>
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
const dis = w => +!!w.disOyun;
function filter(f) { const r = [...pick(f)], son = f.o === 'best' || f.c === 'game'; return r.sort((x, y) => (son ? dis(x) - dis(y) : 0) || (f.o === 'best' ? 0 : when(y) - when(x)) || dis(x) - dis(y)); }
function cards(r, st) { const bas = w => st.c === 'game' && w.disOyun ? t('others') : yearOf(w) || '–'; return r.map((w, i) => (!st.o && (!i || bas(w) !== bas(r[i - 1])) ? `<h2 class="yr">${bas(w)}</h2>` : '') + card(w, st)).join(''); }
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

{ const b = document.querySelector('.efektdugme'); if (b) { const sonra = { 1: 'h', h: '0', 0: '1' }[efekt]; b.removeAttribute('aria-pressed'); b.setAttribute('aria-label', t('fx') + ' ' + t({ 1: 'on', h: 'calm', 0: 'off' }[efekt])); b.title = t({ h: 'fxCalm', 0: 'fxOff', 1: 'fxOn' }[sonra]); if (azalt && azalt.addEventListener) azalt.addEventListener('change', () => { if (!store.get('efekt')) location.reload(); }); b.onclick = () => { try { localStorage.setItem('efekt', sonra); sessionStorage.setItem('efektodak', '1'); } catch {} location.reload(); }; try { if (sessionStorage.getItem('efektodak')) { sessionStorage.removeItem('efektodak'); b.focus({ preventScroll: true }); } } catch {} } }
{ const b = document.querySelector('.sesdugme'); if (b) { const yaz = () => { b.setAttribute('aria-pressed', SES.acik); b.title = t(SES.acik ? 'soundOff' : 'soundOn'); }; yaz(); b.onclick = () => { SES.ayarla(!SES.acik); yaz(); SES.cal('goz_durt'); }; } }
document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => {
  if (b.dataset.lang === lang) return;
  store.set('lang', b.dataset.lang);
  const u = new URL(location.href); u.hash = '';
  if (fixed) { u.pathname = u.pathname.replace(/[^/]*$/, '') + file(page === 'work' ? 'is.html' : B.file, workId, b.dataset.lang); u.searchParams.delete('lang'); } else u.searchParams.set('lang', b.dataset.lang);
  try { sessionStorage.setItem('y', scrollY); } catch {}
  location.replace(u);
});
try { const y = sessionStorage.getItem('y'); sessionStorage.removeItem('y'); if (y) { const git = () => scrollTo({ top: +y, behavior: 'instant' }); git(); queueMicrotask(git); /* süzgeçler kurulunca liste boyu değişir */ } else if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' }); } catch {}

/* Geri bağlantısı: sayfaya nereden girildiyse oraya, tıklanan noktaya döner. "nereden" her sayfa türü için geldiği yeri tutar (ana sayfa bölümü ya da iş listesi); bilinmiyorsa HTML'deki bağlantı kalır. */
const tur = u => /(^|\/)isler/.test(u.pathname) ? 'works' : /(^|\/)hakkimda/.test(u.pathname) ? 'about' : /(^|\/)(index[^/]*)?$/.test(u.pathname) ? 'home' : 'work';
const anahtar = u => u.pathname.replace(/(-en)?\.html$/, '') + (new URLSearchParams(u.search).get('id') || ''); // başka bir sayfaya doğrudan girilirse eski kaynak kullanılmaz
const yerler = () => { try { return JSON.parse(sessionStorage.getItem('nereden')) || {}; } catch { return {}; } };
const nereden = a => {
  const u = new URL(a.href, location.href), k = tur(u), y = yerler(); if (u.origin !== location.origin || k === 'home' || a.closest('.back, .don') ) return;
  const kay = () => { if (y[k]) y[k].h = anahtar(u); try { sessionStorage.setItem('nereden', JSON.stringify(y)); } catch {} };
  if (k === page) return kay(); // önceki / sonraki: aynı kaynak sürer
  const ust = a.closest('header, footer');
  if (page === 'home' || ust) y[k] = { b: ust ? '' : a.closest('section')?.id || '', y: ust ? null : scrollY, w: innerWidth, l: lang };
  else if (page === 'works') y.work = { p: page, y: scrollY, w: innerWidth, l: lang };
  else delete y[k];
  kay();
};
document.addEventListener('click', ev => { const a = ev.target.closest('a[href]'); if (a && !a.target && !ev.button && !ev.ctrlKey && !ev.metaKey && !ev.shiftKey) nereden(a); }, true);
{
  const g = document.querySelector('.back'), k = yerler()[page], n = k && k.h === anahtar(location) ? k : null, adlar = { alanlar: 'areas', 'one-cikan': 'feat', oyunlar: 'games' };
  if (g) {
    if (n && !n.p) { g.href = url('index.html').replaceAll('&amp;', '&') + (n.b ? '#' + n.b : ''); g.lastChild.textContent = n.b === 'ui' ? 'UI' : t(adlar[n.b] || 'homeP'); }
    const d = document.createElement('a'); d.className = 'don'; d.href = g.href; d.innerHTML = OK; d.title = g.lastChild.textContent; d.setAttribute('aria-label', t('back') + ': ' + d.title); d.tabIndex = -1;
    document.querySelector('header .in > a').after(d);
    new IntersectionObserver(l => { const v = !l[l.length - 1].isIntersecting; d.classList.toggle('var', v); d.tabIndex = v ? 0 : -1; }, { rootMargin: '-68px 0px 0px' }).observe(g);
    for (const a of [g, d]) a.addEventListener('click', ev => {
      if (ev.button || ev.ctrlKey || ev.metaKey || ev.shiftKey || !n || n.y == null || n.w !== innerWidth || n.l !== lang) return;
      ev.preventDefault(); try { sessionStorage.setItem('y', n.y); } catch {} location.href = a.href.split('#')[0];
    });
  }
}

/* Videolar ekrana girince sessizce oynar, çıkınca durur. Hareketi azaltan kullanıcıda kendiliğinden başlamaz. */
let loopsOn = !efektsiz;
const seen = new IntersectionObserver(l => l.forEach(({ target: v, isIntersecting: i }) => { v.seen = i; if (!i) v.pause(); else if (loopsOn && !v.ended && !v.held) v.play().catch(() => {}); }), { threshold: .35 });
const watchVideos = () => { document.querySelectorAll('video[data-auto]').forEach(v => { if (!v.set) { v.set = 1; v.muted = true; seen.observe(v); if (!v.dataset.loop && v.controls) v.addEventListener('pause', () => { if (v.seen) v.held = 1; }); } }); document.querySelectorAll('[data-loops]').forEach(b => b.textContent = t(loopsOn ? 'stop' : 'start')); };
watchVideos();
{ const kok = document.querySelector('.pace'), p = kok && shown.find(x => x.id === workId).pace;
  if (p) {
    const v = kok.querySelector('video'), A = p.asamalar, N = A.length, egri = kok.querySelector('.egri'), nokta = egri.querySelector('.nokta'), gec = egri.querySelector('.gec'); const sims = [...kok.querySelectorAll('.harita .sim')].map(m => [m, +m.dataset.an]); let son = -1, saat = 0;
    const yer = s => { let i = A.findLastIndex(a => s >= a.t); if (i < 0) i = 0; const b = i + 1 < N ? A[i + 1].t : p.son; return i + Math.min(1, (s - A[i].t) / (b - A[i].t)); };
    const ciz = () => {
      const x = yer(v.currentTime), i = Math.min(N - 1, Math.floor(x)), g = gerilim(p.egri, x);
      nokta.style.left = x / N * 100 + '%'; nokta.style.top = 94 - g * 84 + '%'; nokta.style.setProperty('--g', g * 100 + '%'); gec.setAttribute('width', x * 100); for (const [m, s] of sims) m.classList.toggle('on', v.currentTime > .1 && v.currentTime >= s - .3 && v.currentTime < s + 5);
      if (i !== son) { son = i; kok.querySelectorAll('[data-pace]').forEach(b => { const on = +b.dataset.pace === i; b.classList.toggle('on', on); b.classList.toggle('gecti', +b.dataset.pace < i); if (b.tagName === 'BUTTON') { b.closest('li').classList.toggle('on', on); on ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); } }); }
    };
    const kare = () => { ciz(); saat = v.paused ? 0 : requestAnimationFrame(kare); };
    if (p.notlar && window.VTTCue) { const iz = v.addTextTrack('subtitles', lang === 'tr' ? 'Türkçe' : 'English', lang); iz.mode = 'showing'; for (const [a, b, n] of p.notlar) { const c = new VTTCue(a, b, L(n)); if (p.altyazi) { c.snapToLines = false; c.line = p.altyazi; } else c.line = 1; iz.addCue(c); } }
    v.addEventListener('play', () => { if (!saat) kare(); }); for (const o of ['seeked', 'timeupdate', 'pause']) v.addEventListener(o, ciz); ciz();
    const git = s => { const go = () => { v.currentTime = s; if (!efektsiz) v.play().catch(() => {}); }; v.held = 0; if (v.readyState) go(); else { v.addEventListener('loadedmetadata', go, { once: true }); v.preload = 'auto'; v.load(); } const r = v.getBoundingClientRect(); if (r.bottom < 160 || r.top > innerHeight - 160) v.scrollIntoView({ block: 'center', behavior: efektsiz ? 'instant' : 'smooth' }); };
    kok.addEventListener('click', ev => {
      const h = ev.target.closest('[data-harita]'); if (h) { kok.querySelectorAll('[data-harita]').forEach(x => x.setAttribute('aria-pressed', x === h)); kok.querySelectorAll('.harita').forEach((x, i) => { x.hidden = i !== +h.dataset.harita; }); return; }
      const l = ev.target.closest('[data-goster]'); if (l) { const ac = l.getAttribute('aria-pressed') !== 'true'; kok.querySelectorAll('[data-goster]').forEach(x => x.setAttribute('aria-pressed', ac && x === l)); kok.querySelectorAll('.harita').forEach(h => h.classList.toggle('sec', ac)); for (const [m] of sims) m.classList.toggle('one', ac && m.dataset.tur === l.dataset.goster); return; }
      const an = ev.target.closest('[data-an]'); if (an) return git(+an.dataset.an);
      const b = ev.target.closest('[data-pace]'); if (b) return git(A[+b.dataset.pace].t + .05);
      if (ev.target.closest('.egri')) { const r = egri.getBoundingClientRect(), x = Math.min(N - .001, Math.max(0, (ev.clientX - r.x) / r.width * N)), i = Math.floor(x), b = i + 1 < N ? A[i + 1].t : p.son; git(A[i].t + (b - A[i].t) * (x - i)); }
    });
  } }
document.querySelectorAll('.kb').forEach(k => { k.addEventListener('pointerdown', () => k.classList.add('fare'), true); k.addEventListener('keydown', () => k.classList.remove('fare'), true); }); // odak çerçevesi yalnızca klavyede
{ const w = workId && shown.find(x => x.id === workId), kok1 = w && document.querySelector('.kars'), kb = kok1 && kok1.querySelector('.kb');
  if (kb) {
    const a = kb.querySelector('input'), koy = () => kb.style.setProperty('--x', a.value + '%'), M = modlar(w), [sag, sol] = kb.querySelectorAll('img'), et = kb.querySelectorAll('b'); let son = 0;
    a.addEventListener('input', koy); koy();
    a.addEventListener('keydown', ev => { const y = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[ev.key]; if (y) { ev.preventDefault(); a.value = +a.value + y * 4; koy(); } });
    // Yeni görünüm, iki görseli de inince gösterilir; arada boş kare görünmez.
    const al = s => new Promise(ok => { const i = new Image(); i.onload = i.onerror = ok; i.src = s; }), sec = async i => {
      const m = M[i], n = ++son; kok1.querySelectorAll('[data-mod]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.mod === i));
      await Promise.all([al(m.sol[1]), al(m.sag[1])]); if (n !== son) return;
      [[sol, m.sol, 0], [sag, m.sag, 1]].forEach(([g, [ad, src], k]) => { g.src = src; g.alt = full(w) + ', ' + L(ad); et[k].textContent = L(ad); });
    };
    kok1.addEventListener('click', ev => { const b = ev.target.closest('[data-mod]'); if (b) sec(+b.dataset.mod); });
  }
  const H = w && w.teknik && w.teknik.haritalar && [...w.teknik.haritalar, ...(w.teknik.nodlar || []), ...((w.kiyas && w.kiyas.asama) || []).map(([s, n]) => [n, s])];
  if (H) {
    const k = document.createElement('dialog'); k.className = 'buyuk'; k.innerHTML = `<div class="bu"><strong></strong><span><button type="button" data-yon="-1" aria-label="${t('prev')}">←</button><button type="button" data-yon="1" aria-label="${t('next')}">→</button><button type="button" data-yon="0" aria-label="${t('kapat')}">✕</button></span></div><img alt="">`; document.body.append(k);
    let i = 0; const ac = n => { i = (n + H.length) % H.length; const g = k.querySelector('img'); k.classList.toggle('yatay', i >= w.teknik.haritalar.length); g.src = H[i][1]; g.alt = L(H[i][0]); k.querySelector('strong').textContent = L(H[i][0]); k.setAttribute('aria-label', L(H[i][0])); if (!k.open) k.showModal(); };
    document.addEventListener('click', ev => { const b = ev.target.closest('[data-buyut]'); if (b) ac(+b.dataset.buyut); });
    k.addEventListener('click', ev => { const b = ev.target.closest('[data-yon]'); if (b && +b.dataset.yon) ac(i + +b.dataset.yon); else if (b || ev.target === k) k.close(); });
    k.addEventListener('keydown', ev => { const y = { ArrowRight: 1, ArrowLeft: -1 }[ev.key]; if (y) { ev.preventDefault(); ac(i + y); } });
  }
  const d = w && w.don, kok = d && document.querySelector('.cevir .kb');
  if (kok) {
    const a = kok.querySelector('input'), cv = kok.querySelector('canvas'), c = cv.getContext('2d'), K = []; let hedef = d.bas, yer = d.bas, saat = 0, basla = null, yuklu = 0;
    const hazir = i => K[i] && K[i].tam;
    // Tam kare yüklenmediyse en yakın hazır kareyi çizer.
    const ciz = () => { const i = Math.round(yer); for (let u = 0; u < d.n; u++) for (const j of [i - u, i + u]) if (hazir(j)) { c.drawImage(K[j], 0, 0, cv.width, cv.height); cv.classList.add('on'); return; } };
    const adim = () => { const f = hedef - yer; yer = efektsiz || Math.abs(f) < .05 ? hedef : yer + f * .22; ciz(); saat = yer === hedef ? 0 : requestAnimationFrame(adim); };
    const git = x => { hedef = Math.min(d.n - 1, Math.max(0, x)); a.value = hedef; if (!saat) saat = requestAnimationFrame(adim); };
    // Önce seyrek kareler, sonra araları iner; böylece dönüş hemen çalışır.
    const yukle = () => { if (yuklu++) return; const sira = [...new Set([8, 4, 2, 1].flatMap(s => Array.from({ length: d.n }, (_, i) => i).filter(i => (i - d.bas) % s === 0)))], al = () => { const i = sira.shift(); if (i == null) return; const m = K[i] = new Image(); m.onload = () => { m.tam = 1; if (!saat) ciz(); al(); }; m.onerror = al; m.src = d.yol.replace('#', i); }; for (let n = 0; n < 4; n++) al(); };
    new IntersectionObserver((l, o) => { if (l.some(x => x.isIntersecting)) { o.disconnect(); yukle(); } }, { rootMargin: '300px' }).observe(kok);
    a.addEventListener('input', () => { kok.classList.add('oldu'); git(+a.value); });
    a.addEventListener('keydown', ev => { const y = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[ev.key]; if (y) { ev.preventDefault(); kok.classList.add('oldu'); git(hedef + y * 2); } });
    a.addEventListener('pointerdown', ev => { if (ev.button) return; ev.preventDefault(); a.focus({ preventScroll: true }); basla = [ev.clientX, hedef]; a.setPointerCapture(ev.pointerId); kok.classList.add('tut'); yukle(); });
    a.addEventListener('pointermove', ev => { if (!basla) return; kok.classList.add('oldu'); git(basla[1] - (ev.clientX - basla[0]) / kok.clientWidth * d.n * 1.3); });
    for (const o of ['pointerup', 'pointercancel', 'lostpointercapture']) a.addEventListener(o, () => { basla = null; kok.classList.remove('tut'); });
  } }
document.addEventListener('click', ev => {
  const sb = ev.target.closest('[data-sek]');
  if (sb) { document.querySelectorAll('[data-sek]').forEach(x => x.setAttribute('aria-pressed', x === sb)); document.querySelectorAll('[data-bol]').forEach(x => { x.hidden = x.dataset.bol !== sb.dataset.sek; if (x.hidden) x.querySelectorAll('video').forEach(v => v.pause()); }); history.replaceState(history.state, '', '#' + sb.dataset.sek); return; }
  const yb = ev.target.closest('[data-yas]'); if (yb) { const k = yb.closest('figure'); k.querySelectorAll('[data-yas]').forEach(x => x.setAttribute('aria-pressed', x === yb)); k.querySelectorAll('.yk img').forEach((m, i) => { m.loading = 'eager'; m.classList.toggle('on', i === +yb.dataset.yas); }); return; }
  const at = ev.target.closest('[data-at]'), lb = ev.target.closest('[data-loops]');
  if (at) { const v = document.querySelector('.reel video'), go = () => { v.currentTime = +at.dataset.at; v.play().catch(() => {}); }; v.held = 0; if (v.readyState) go(); else { v.addEventListener('loadedmetadata', go, { once: true }); v.preload = 'auto'; v.load(); } }
  if (lb) { loopsOn = !loopsOn; document.querySelectorAll('video[data-loop]').forEach(v => { if (!loopsOn) v.pause(); else if (v.seen) v.play().catch(() => {}); }); watchVideos(); }
  const b = ev.target.closest('[data-yt]');
  if (b) b.outerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(b.dataset.yt)}?autoplay=1" title="YouTube" allow="autoplay; fullscreen; encrypted-media" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
});

{
  const g = document.querySelector('.goz');
  if (g && !efektsiz) {
    const b = g.querySelector('.bebek'); let son = 0, acik = false;
    const bak = (x, y) => { b.style.transform = `translate(${x}px,${y}px)`; g.style.setProperty('--don', x / 3 + 'deg'); };
    const kirp = () => { g.classList.remove('kirp'); void g.getBoundingClientRect(); g.classList.add('kirp'); };
    new IntersectionObserver(l => { acik = l[l.length - 1].isIntersecting; }).observe(g);
    addEventListener('pointermove', ev => { if (!acik) return; son = Date.now(); const r = g.getBoundingClientRect(), x = ev.clientX - r.left - r.width * .46, y = ev.clientY - r.top - r.height * .55, d = Math.hypot(x, y) || 1, k = Math.min(1, d / 160); bak(x / d * k * 17, y / d * k * 6 + x / d * k * 3.500); }, { passive: true });
    let kac = 0, hedef = 3; /* ilki 3. tıklamada, sonra her 3-4 tıklamada bir */ g.addEventListener('click', ev => { if (kizginBit) return; if (++kac >= hedef) { kac = 0; hedef = 3 + (Math.random() < .5); return kizgin(g, ev); } kirp(); if (kac === hedef - 1) g.animate([0, -3, 3, -2, 0].map(a => ({ translate: a + 'px 0' })), 240); SES.cal('goz_durt'); });
    setInterval(() => { if (!acik || document.hidden) return; if (Math.random() < .5) kirp(); if (Date.now() - son > 4000) { const x = Math.random() * 30 - 15; bak(x, x / 5 + Math.random() * 6 - 3); } }, 2400);
  }
}
/* Göze üç kez basınca: sinirlenir, koluyla imlece vurur; imleç ekranın sol duvarına çarpar, düşer, sersemler ve gerçek farenin yanına döner.
   Site gerçek fareyi oynatamaz: o sırada imleç gizlenir, yerine kopyası çizilir. Bir şeye basılırsa sahne hemen biter. */
let kizginBit = null;
const kizgin = (g, ev) => {
  if (kizginBit) return;
  const H = document.documentElement, NS = 'http://www.w3.org/2000/svg', dokun = ev.pointerType === 'touch', W = innerWidth, Y = innerHeight, cv = document.createElement('canvas'), x = cv.getContext('2d'), k = Math.min(devicePixelRatio || 1, 2), an = [];
  cv.className = 'farekat'; cv.width = W * k; cv.height = Y * k; x.scale(k, k); document.body.append(cv); if (!dokun) H.classList.add('faresiz');
  const oyna = (el, kf, delay, duration, easing = 'ease-out') => { const a = el.animate(kf, { delay, duration, easing }); an.push(a); return a; };
  let mx = ev.clientX, my = ev.clientY, oynadi = 0; const izle = e => { if (Math.hypot(e.clientX - mx, e.clientY - my) > 3) oynadi = 1; mx = e.clientX; my = e.clientY; }; addEventListener('pointermove', izle, { passive: true });
  // kolu gövdeden ayır
  const kol = 'M244 251 262 188 274 155 281 94 262 61 267 0H360V61L319 103 300 178 281 220 253 258Z', im = g.querySelector(':scope > image'), d = document.createElementNS(NS, 'g'), im2 = im.cloneNode();
  const kes_ = document.createElementNS(NS, 'g'); kes_.innerHTML = `<clipPath id="kkol"><path d="${kol}"/></clipPath><clipPath id="kgov"><path clip-rule="evenodd" d="M0 0H360V360H0Z${kol}"/></clipPath>`;
  g.append(kes_); im.setAttribute('clip-path', 'url(#kgov)'); im2.setAttribute('clip-path', 'url(#kkol)'); d.append(im2); d.style.transformOrigin = '253px 238px'; d.style.filter = 'drop-shadow(0 0 3px #1c0a10) drop-shadow(0 0 5px #1c0a10)'; g.insertBefore(d, kes_); H.classList.add('gozkizgin');
  const topla = () => { d.remove(); kes_.remove(); im.removeAttribute('clip-path'); };
  const HIT = 470, hx = mx, hy = my, cy = Math.min(Y - 170, Math.max(110, hy - 36)), CARP = HIT + Math.min(300, Math.max(150, hx / 3.6)), SOYUL = CARP + 300, dus = Math.min(150, Y - 34 - cy), YER = SOYUL + 400, KALK = YER + 750; let don = KALK, DON = 420;
  oyna(g, [0, -5, 5, -6, 6, -6, 5, -3, 0].map((a, i) => ({ translate: `${a * .7}px 0`, scale: 1 + Math.min(i, 4) * .025 })), 0, 400, 'linear');
  oyna(g, [{ filter: 'none' }, { filter: 'sepia(.25) saturate(2.3) hue-rotate(-30deg) brightness(.95)', offset: .12 }, { filter: 'sepia(.25) saturate(2.3) hue-rotate(-30deg) brightness(.95)', offset: .5 }, { filter: 'none' }], 0, 2300, 'linear');
  oyna(g.querySelector('.kapak'), [{ transform: 'translateY(-52px)' }, { transform: 'translateY(-34px) rotate(9deg)', offset: .06 }, { transform: 'translateY(-34px) rotate(9deg)', offset: .75 }, { transform: 'translateY(-52px)' }], 0, 2300);
  oyna(d, [{ transform: 'none', easing: 'ease-out' }, { transform: 'rotate(26deg)', offset: .5, easing: 'cubic-bezier(.7,0,1,.6)' }, { transform: 'rotate(-52deg) scale(1.12)', offset: .64, easing: 'ease-out' }, { transform: 'rotate(-112deg) scale(1.16)', offset: .74 }, { transform: 'rotate(-106deg) scale(1.1)', offset: .86, easing: 'ease-in-out' }, { transform: 'none' }], 60, 640, 'linear');
  for (const el of document.querySelectorAll('header, main, footer')) oyna(el, [[0, 0], [-9, 3], [7, -3], [-5, 2], [3, -1], [0, 0]].map(([a, b]) => ({ translate: `${a}px ${b}px` })), CARP, 260, 'linear');
  SES.cal('goz_kizgin'); SES.cal('savur', HIT / 1000 - .06); SES.cal('carp', CARP / 1000); SES.cal('kay', SOYUL / 1000); SES.cal('sersem', YER / 1000);
  // çatlaklar ve toz her seferinde biraz farklı
  const r = Math.random, catlak = [...Array(9)].map((_, i) => { let a = (i / 8 - .5) * 2.75 + (r() - .5) * .25, px = 0, py = 0; const n = 4 + (r() * 2 | 0); return [[0, 0], ...[...Array(n)].map(() => { const l = 9 + r() * 17; a += (r() - .5) * .85; return [px += Math.max(1, Math.cos(a) * l), py += Math.sin(a) * l]; })]; }), toz = [...Array(16)].map(() => [(r() - .5) * 2.7, .25 + r() * .75, 1.500 + r() * 3.500, r() * 6]);
  // ziyaretçinin gördüğü imlecin kopyası: Windows ya da Mac oku ve eli; dokunmatikte ve iPad'de yuvarlak dokunuş izi
  const mac = /Mac/.test(navigator.platform), tablet = mac && navigator.maxTouchPoints > 1, nokta = dokun || tablet, ox = nokta ? 0 : 5, oy = nokta ? 0 : 9;
  const OK_ = new Path2D(mac ? 'M0 0V16L3.7 12.600 6 18 8.600 16.900 6.300 11.600H11.400Z' : 'M.5 .8V16.300L4.200 12.900 6.700 18.400 9.300 17.300 6.900 12.300H11.500Z'), EL = new Path2D('M5.500 14.600V2.200Q5.500 .5 7 .5T8.500 2.200V5.700Q11.300 5 11.600 6.200 14.200 5.500 14.600 6.900 17.500 6.500 17.500 8.700V18.500Q17.300 23.500 13 23.500H8.800Q7.300 23.300 5.500 20.500L.8 15.200Q-.1 12.700 2 12.500 3.500 12.500 5.500 14.600Z'), CIZGI = new Path2D('M8.500 5.700V10.700M11.600 6.200V10.700M14.600 6.900V10.700');
  const elMi = () => !!document.elementFromPoint(mx, my)?.closest('a, button, summary, .goz, .sus'); let el = true;
  const imlec = (px, py, a, sx = 1, sy = 1, o = 1) => {
    x.save(); x.globalAlpha = o; x.translate(px, py); x.scale(sx, sy);
    if (nokta) { x.beginPath(); x.arc(0, 0, 12, 0, 7); x.fillStyle = tablet && !dokun ? 'rgba(150,150,155,.75)' : 'rgba(255,255,255,.62)'; x.fill(); x.lineWidth = 1.600; x.strokeStyle = 'rgba(255,255,255,.95)'; x.stroke(); x.beginPath(); x.arc(0, 0, 13.200, 0, 7); x.lineWidth = 1; x.strokeStyle = 'rgba(0,0,0,.45)'; x.stroke(); return x.restore(); }
    x.rotate(el ? a - .52 * Math.min(1, Math.abs(a)) : a); x.translate(el ? -11.500 : -5, -9); x.lineJoin = x.lineCap = 'round'; if (mac && o === 1) { x.shadowColor = 'rgba(0,0,0,.45)'; x.shadowBlur = 3 * k; x.shadowOffsetY = 1.500 * k; }
    if (el) { x.fillStyle = '#fff'; x.fill(EL); x.shadowColor = 'transparent'; x.strokeStyle = '#000'; x.lineWidth = 1.200; x.stroke(EL); x.stroke(CIZGI); }
    else if (mac) { x.strokeStyle = '#fff'; x.lineWidth = 2.400; x.stroke(OK_); x.shadowColor = 'transparent'; x.fillStyle = '#000'; x.fill(OK_); }
    else { x.lineJoin = 'miter'; x.fillStyle = '#fff'; x.fill(OK_); x.strokeStyle = '#000'; x.lineWidth = 1.100; x.stroke(OK_); }
    x.restore();
  };
  const kon = t => { // imlecin yeri: [x, y, açı, x ölçek, y ölçek]
    if (t < HIT) return [mx + ox, my + oy, 0, 1, 1];
    if (t < CARP) { const u = (t - HIT) / (CARP - HIT), b = 1 + .9 * Math.min(1, u * 3); return [hx + ox + (12 - hx - ox) * u, hy + oy + (cy - hy - oy) * u - Math.sin(u * 3.14) * 26, -u * (12.566 + 1.05), b, b]; }
    if (t < SOYUL) { const u = (t - CARP) / 300, e = Math.min(1, u * 5), s = Math.exp(-u * 7) * Math.sin(u * 26) * .18; return [12 - 5 * e, cy, -1.05, 1.9 - 1.2 * e + s, 1.9 + .75 * e - s]; }
    if (t < YER) { const u = (t - SOYUL) / 400, v = Math.max(0, u - .12) / .88, z = v < .72 ? (v / .72) ** 2 : 1 - Math.sin((v - .72) / .28 * 3.14) * .13; return [7 + 24 * Math.min(1, v * 1.4), cy + dus * z, -1.05 - 1.1 * Math.min(1, v * 1.4), 1.9 - 1.2 * (1 - Math.min(1, u * 6)), 1.9 + .75 * (1 - Math.min(1, u * 6))]; }
    const s = Math.sin((t - YER) / 95) * .13 * Math.min(1, (t - YER) / 150); if (t < don || dokun) return [31, cy + dus, -2.15 + s, 1.9, 1.9];
    const u = Math.min(1, (t - don) / DON), e = u * u * (3 - 2 * u); return [31 + (mx + ox - 31) * e, cy + dus + (my + oy - cy - dus) * e - Math.sin(u * 3.14) * 46, -2.15 * (1 - Math.min(1, u * 2.2)), 1.9 - .9 * e, 1.9 - .9 * e];
  };
  const kare = t => {
    x.clearRect(0, 0, W, Y);
    if (t < 480) { // öfke işareti
      const b = g.getBoundingClientRect(), s = b.width / 156 * (1 + .12 * Math.sin(t / 45)) * Math.min(1, t / 90); x.save(); x.translate(b.x + b.width * .3, b.y + b.height * .2); x.scale(s, s); x.lineCap = 'round'; for (const [c, l] of [['#2a0a0a', 6.500], ['#ff4b3e', 3.600]]) { x.strokeStyle = c; x.lineWidth = l; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(3.500, -11); x.quadraticCurveTo(3.500, -3.500, 11, -3.500); x.stroke(); x.rotate(Math.PI / 2); } } x.restore();
    }
    if (t > 425 && t < 600) { // kolun savurma izi
      const b = g.getBoundingClientRect(), s = b.width / 360, u = Math.min(1, (t - 425) / 110), o = 1 - Math.max(0, (t - 520) / 80), a0 = -1.1, a1 = a0 - 2.3 * u, R = 212 * s; x.save(); x.translate(b.x + 253 * s, b.y + 238 * s); x.globalAlpha = .75 * o; x.fillStyle = '#fff'; x.beginPath(); x.arc(0, 0, R, a0, a1, true); x.ellipse(0, 0, R * .74, R * .96, 0, a1, a0); x.closePath(); x.fill(); x.restore();
    }
    if (t > HIT && t < HIT + 150) { const u = (t - HIT) / 150; x.strokeStyle = `rgba(255,255,255,${1 - u})`; x.lineWidth = 2.500; for (let i = 0; i < 7; i++) { const a = i * .9 + .3; x.beginPath(); x.moveTo(hx + Math.cos(a) * (8 + 16 * u), hy + Math.sin(a) * (8 + 16 * u)); x.lineTo(hx + Math.cos(a) * (14 + 26 * u), hy + Math.sin(a) * (14 + 26 * u)); x.stroke(); } }
    if (t > HIT && t < CARP + 60) for (let i = 7; i; i--) { const q = kon(Math.max(HIT, Math.min(CARP - 1, t - i * 13))); imlec(...q, .055 * (8 - i)); }
    if (t >= CARP) {
      const u = (t - CARP) / 1000, sol = 1 - Math.min(1, Math.max(0, (t - YER) / 700)), buy = Math.min(1, u / .07);
      if (sol > 0) for (const [c, l] of [[`rgba(0,0,0,${.55 * sol})`, 4.500], [`rgba(255,255,255,${.92 * sol})`, 1.700]]) { x.strokeStyle = c; x.lineWidth = l; x.lineJoin = 'miter'; for (const y of catlak) { x.beginPath(); y.forEach(p => x.lineTo(p[0] * buy, cy + p[1] * buy)); x.stroke(); } }
      if (u < .2) { const v = u / .2, R = 34 + 62 * Math.sqrt(v); x.save(); x.translate(0, cy); x.globalAlpha = 1 - v * v; x.beginPath(); for (let i = 0; i <= 18; i++) { const a = -Math.PI / 2 + Math.PI * i / 18, q = i % 2 ? R : R * (.42 + .3 * v); x.lineTo(Math.cos(a) * q, Math.sin(a) * q); } x.closePath(); x.fillStyle = '#fff'; x.fill(); x.globalAlpha *= .9; x.fillStyle = '#0c0c0c'; x.beginPath(); for (let i = 0; i <= 18; i++) { const a = -Math.PI / 2 + Math.PI * i / 18, q = (i % 2 ? R : R * .45) * v * .92; x.lineTo(Math.cos(a) * q, Math.sin(a) * q); } x.closePath(); x.fill(); x.restore(); }
      if (u < .34) { const v = u / .34; x.strokeStyle = `rgba(255,255,255,${.9 * (1 - v)})`; x.lineWidth = 2; for (let i = 0; i < 9; i++) { const a = (i / 8 - .5) * 2.900, q = 60 + 110 * Math.sqrt(v), l = 34 * (1 - v); x.beginPath(); x.moveTo(Math.cos(a) * q, cy + Math.sin(a) * q); x.lineTo(Math.cos(a) * (q + l), cy + Math.sin(a) * (q + l)); x.stroke(); } }
      if (u < .8) for (const [a, h, b, f] of toz) { const v = u / .8; x.save(); x.globalAlpha = 1 - v * v; x.translate(Math.cos(a) * h * 170 * Math.sqrt(v), cy + Math.sin(a) * h * 130 * Math.sqrt(v) + 150 * v * v); x.rotate(f + v * 7); x.fillStyle = '#e9e9e9'; x.fillRect(-b, -b * .6, b * 2, b * 1.2); x.restore(); }
    }
    if (t < HIT || t > don + DON * .72) el = elMi();
    const p = kon(t), o = dokun && t > don ? Math.max(0, 1 - (t - don) / DON) : 1; imlec(...p, o);
    if (t > YER && t < don) { const v = Math.min(1, (t - YER) / 120, (don - t) / 120); for (let i = 0; i < 3; i++) { const a = t / 170 + i * 2.094, px = p[0] + 2 + Math.cos(a) * 21, py = p[1] - 25 + Math.sin(a) * 6.500, R = 4.600 + Math.sin(a) * 1.200; x.globalAlpha = v * (.7 + .3 * Math.sin(a)); x.beginPath(); for (let j = 0; j < 10; j++) { const b = j * Math.PI / 5 - Math.PI / 2, q = j % 2 ? R * .45 : R; x.lineTo(px + Math.cos(b) * q, py + Math.sin(b) * q); } x.closePath(); x.fillStyle = '#ffd76a'; x.strokeStyle = '#3a2408'; x.lineWidth = 1.400; x.stroke(); x.fill(); } x.globalAlpha = 1; }
  };
  let bas = 0, bitti = false;
  const bitir = () => { if (bitti) return; bitti = true; kizginBit = null; cv.remove(); H.classList.remove('faresiz', 'gozkizgin'); removeEventListener('pointermove', izle); document.removeEventListener('click', kes, true); an.forEach(a => a.cancel()); topla(); };
  const kes = e => { if (e.target.closest('a, button, select')) bitir(); }; document.addEventListener('click', kes, true);
  const dongu = n => { if (bitti) return; bas ||= n; const t = n - bas; if (oynadi && t > YER && t < don - 130) don = t + 120; if (t < SOYUL) oynadi = 0; if (t >= don + DON) { if (!dokun) SES.cal('damla'); return bitir(); } kare(t); requestAnimationFrame(dongu); };
  kizginBit = bitir; requestAnimationFrame(dongu); setTimeout(bitir, 6000);
};
/* Fırça: yan yana yüzlerce kıl; her kılın kalınlığı, tonu ve gecikmesi biraz farklıdır. Darbe her karede baştan çizilir ki ek yeri kalmasın. Aynı tohum aynı boyayı çizer, böylece yeni sayfa kaldığı yerden devam eder. */
const firca = (x, yol, en, nx, ny, tohum, renk, n = 34) => {
  let s = tohum, u0 = 0; const r = () => (s = s * 16807 % 2147483647) / 2147483647; r();
  const kil = [...Array(n)].map((_, i) => ({ o: ((i + .5) / n - .5 + (r() - .5) / n) * en, w: en / n * (1.9 + r() * 1.7), c: renk(r()), d: r() ** 2 * .085 }));
  return u => { u = Math.min(1, u); if (u <= u0) return; const N = Math.max(2, Math.ceil(u * 44)); for (const b of kil) { x.strokeStyle = b.c; x.lineWidth = b.w; x.beginPath(); for (let j = 0; j <= N; j++) { const [px, py] = yol(Math.max(0, u * j / N - b.d)); x.lineTo(px + nx * b.o, py + ny * b.o); } x.stroke(); } u0 = u; };
};
const boyaKati = (x, W, H, tohum) => {
  const P = 3, b = H / P; // az ve geniş darbe: göz yormasın
  const kat = [...Array(P)].map((_, p) => { const k = p / (P - 1); return firca(x, v => [(p % 2 ? 1 - v : v) * (W + 2.4 * b) - 1.2 * b, (p + .5 + (v - .5) * .3 + Math.sin(v * 6 + p) * .05) * b], b * 1.85, .1, 1, tohum + p * 971, q => { const t = (q - .5) * (q > .95 ? 62 : 36); return `rgb(${[[222, 88], [98, 70], [190, 168]].map(([a, c]) => Math.max(0, Math.min(255, a + (c - a) * k + t)) | 0)})`; }, 130); });
  const f = u => kat.forEach((k, p) => k(u * P - p)); f.P = P; f.hepsi = () => kat.forEach(k => k(1)); return f;
};
// oyun geçişi: iri pikselli daire
const iris = (cv, W, H) => { const h = Math.max(9, Math.round(W / 90)), gw = cv.width = Math.ceil(W / h), gh = cv.height = Math.ceil(H / h), x = cv.getContext('2d'); Object.assign(cv.style, { width: gw * h + 'px', height: gh * h + 'px', imageRendering: 'pixelated' }); return (cx, cy, r) => { x.fillStyle = '#2a1636'; x.fillRect(0, 0, gw, gh); for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const d = Math.hypot((i + .5) * h - cx, (j + .5) * h - cy); if (d < r) x.clearRect(i, j, 1, 1); else if (r > 0 && d < r + h * 1.3) { x.fillStyle = '#ff8df5'; x.fillRect(i, j, 1, 1); } } }; };
const uzak = (cx, cy, W, H) => Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy));
const kucuk = (cv, W, H, n) => { const m = document.createElement('canvas'); m.width = n; m.height = Math.max(1, Math.round(n * H / W)); m.getContext('2d').drawImage(cv, 0, 0, m.width, m.height); return m.toDataURL('image/jpeg', .8); };
/* Yeni sayfada boya aynı fırçayla silinir, daire büyüyerek açılır. */
const sahneAcil = I => {
  const D = document.documentElement, W = D.clientWidth, H = innerHeight, cv = document.createElement('canvas'), boya = I.tip === 'boya', sure = boya ? 720 : 460; cv.className = 'alev'; cv.style.zIndex = 50; document.body.append(cv);
  let kare; const bitir = () => { cv.remove(); D.classList.remove('gel', 'yandi'); D.style.removeProperty('--alev'); };
  if (boya) { const k = Math.min(devicePixelRatio || 1, 1.5), x = cv.getContext('2d'); cv.width = W * k; cv.height = H * k; x.scale(k, k); boyaKati(x, W, H, I.tohum).hepsi(); x.globalCompositeOperation = 'destination-out'; const sil = boyaKati(x, W, H, I.tohum + 7); kare = u => { sil(u * 1.08); cv.style.opacity = u > .75 ? (1 - u) / .25 : 1; }; }
  else { const ciz = iris(cv, W, H), cx = I.x * W, cy = I.y * H, R = uzak(cx, cy, W, H) * 1.05; ciz(cx, cy, 0); kare = u => ciz(cx, cy, R * u * u * (1.6 - .6 * u)); }
  D.classList.add('yandi'); let bas = 0; const f = n => { if (!bas) { bas = n; SES.varis(() => { if (boya) [0, .15, .3].forEach((g, i) => SES.cal('firca', g, .18, i % 2 ? -.5 : .5)); else SES.cal('acil'); }); } const u = (n - bas) / sure; if (u >= 1 || !cv.isConnected) return bitir(); kare(u); requestAnimationFrame(f); };
  requestAnimationFrame(f); setTimeout(bitir, 2500);
};
/* Gözün numaraları: Teknik tasarım'da ışınla vurur, vurulan düşer ve sayfa glitch'lenir; 3D'de basılanı mıknatıs gibi eline çekip hacimli çevirir; 2D'de püskülünü damlalara bular, büyüyüp sayfanın önüne çıkar, kolunu savurarak duvarı ve en son kendini boyar; Oyun tasarımı'nda basılan buton zıplaya zıplaya kafasına konar. Işında göz ekranda değilse kenardan girer; diğerlerinde hep yerinde durur, görünmüyorsa sayfa ona kayar. */
const gozSahne = (a, tur) => {
  const asil = document.querySelector('.goz'); if (!asil || !asil.animate) return false;
  const W = document.documentElement.clientWidth, H = innerHeight, ust = document.querySelector('header').getBoundingClientRect().bottom, T = a.getBoundingClientRect(), tx = T.x + T.width / 2, ty = T.y + T.height / 2;
  let g0 = asil.getBoundingClientRect(), kay = 0; const s = asil.clientWidth, gorunur = g0.top > ust - 12 && g0.bottom < H + 16, var_ = gorunur || tur !== 'tech', don = getComputedStyle(asil).transform;
  if (!gorunur && tur !== 'tech') { const y = scrollY; scrollTo({ top: y + g0.top - ust - 56, behavior: 'instant' }); kay = scrollY - y; g0 = asil.getBoundingClientRect(); }
  let gx = g0.x + g0.width / 2 - s / 2, gy = g0.y + g0.height / 2 - s / 2; const S = var_ ? 0 : 200;
  if (!var_) { gx = W - s - 14; gy = ty - s * 1.45; if (gy < ust + 4) gy = Math.min(ty + s * .5, H - s - 8); }
  const kat = document.createElement('div'); kat.className = 'gozkat'; kat.setAttribute('aria-hidden', 'true');
  for (const o of ['wheel', 'touchmove']) kat.addEventListener(o, ev => ev.preventDefault(), { passive: false });
  const ekle = (sinif, stil, ic) => { const d = document.createElement('div'); d.className = sinif; Object.assign(d.style, stil); if (ic) d.append(ic); kat.append(d); return d; };
  const oyna = (el, k, t0, sure, easing = 'ease-out', ek) => el.animate(k, { delay: t0, duration: sure, easing, fill: 'both', ...ek });
  // basılan yazının ya da butonun kopyası
  const cs = getComputedStyle(a), chip = a.matches('.chip');
  const kopya = () => { const c = a.cloneNode(true); c.removeAttribute('href'); Object.assign(c.style, { font: cs.font, letterSpacing: cs.letterSpacing, textDecoration: 'none', transition: 'none', visibility: 'visible', display: chip ? 'inline-flex' : 'block', width: T.width + 1 + 'px', height: T.height + 'px', color: chip ? '#080808' : '#f5f5f5' }); if (chip) Object.assign(c.style, { background: '#fff', boxShadow: 'none', whiteSpace: 'nowrap' }); return c; };
  // gözün kopyası; kolu ayrı katman ki oynayabilsin
  const g = asil.cloneNode(true), kol = 'M244 251 262 188 274 155 281 94 262 61 267 0H360V61L319 103 300 178 281 220 253 258Z', NS = 'http://www.w3.org/2000/svg';
  g.classList.remove('kirp'); g.style.cssText = `position:absolute;margin:0;left:${gx}px;top:${gy}px;width:${s}px;height:${s}px;transform:none;transition:none`;
  g.querySelector('defs').insertAdjacentHTML('beforeend', `<clipPath id="gkol"><path d="${kol}"/></clipPath><clipPath id="ggov"><path clip-rule="evenodd" d="M0 0H360V360H0Z${kol}"/></clipPath>`);
  const im = g.querySelector(':scope > image'), k = document.createElementNS(NS, 'g'), im2 = im.cloneNode(); im.setAttribute('clip-path', 'url(#ggov)'); im2.setAttribute('clip-path', 'url(#gkol)'); k.append(im2); k.style.transformOrigin = '253px 238px'; im.after(k);
  const bx = gx + s * .458, by = gy + s * .55, uz = Math.hypot(tx - bx, ty - by) || 1, ux = (tx - bx) / uz, uy = (ty - by) / uz, bebek = g.querySelector('.bebek'), kapak = g.querySelector('.kapak');
  const px = ux * 17, py = uy * 6 + ux * 3.5; bebek.style.transition = 'none';
  oyna(bebek, [{ transform: bebek.style.transform || 'translate(0px,0px)' }, { transform: `translate(${px}px,${py}px)` }], 0, 130);
  if (var_ && !kay) oyna(g, [{ transform: don }, { transform: 'none' }], 0, 130, 'ease-out', { fill: 'backwards' });
  if (kay) ekle('', { position: 'absolute', inset: 0, clipPath: `inset(${ust}px 0 0 0)` }, g); else kat.append(g); // kayarken menünün altından geçer
  a.style.visibility = asil.style.visibility = 'hidden';
  let bit, birak;
  const kareler = f => { let b = 0; kat.kare = f; const q = n => { if (!kat.isConnected) return; b ||= n; f(n - b); requestAnimationFrame(q); }; requestAnimationFrame(q); };
  const kaydir = sure => { if (kay) for (const el of [g, ...document.querySelectorAll('main, footer')]) oyna(el, [{ transform: `translateY(${kay}px)` + (el === g && don !== 'none' ? ' ' + don : '') }, { transform: 'translateY(0px)' }], 0, sure, 'cubic-bezier(.45,0,.25,1)', { fill: 'backwards' }); };
  if (tur === 'tech') {
    const x0 = bx + px * s / 360, y0 = by + py * s / 360, ac = x => Math.atan2(ty - y0, x - x0), bo = x => Math.hypot(ty - y0, x - x0), isin = x => `rotate(${ac(x)}rad) scaleX(${bo(x) / 100})`;
    const [sol, sag] = x0 > tx ? [T.right - 8, T.left + 8] : [T.left + 8, T.right - 8], at = S + 130; bit = at + 830;
    if (S) oyna(g, [{ transform: `translateX(${s + 30}px)` }, { transform: 'none' }], 0, S);
    oyna(g, [{ transform: 'none' }, { transform: `translate(${-ux * 7}px,${-uy * 7}px)`, offset: .25 }, { transform: 'none' }], at, 380, 'ease-out', { fill: 'none' });
    oyna(kapak, [{ transform: 'translateY(-52px)' }, { transform: 'translateY(-24px)', offset: .3 }, { transform: 'translateY(-24px)', offset: .75 }, { transform: 'translateY(-52px)' }], S, 560);
    // düşen parça
    const d = ekle('dusen', { left: T.x + 'px', top: T.y + 'px' }, kopya()), yon = x0 > tx ? 1 : -1;
    oyna(d, [{ filter: 'none' }, { filter: 'drop-shadow(0 0 9px #ff5cf0)' }, { filter: 'drop-shadow(0 0 3px #ff5cf088)' }], at + 40, 420);
    oyna(d, [{ transform: 'none', easing: 'ease-out' }, { transform: `translate(0px,5px) rotate(${yon * 5}deg)`, offset: .22, easing: 'cubic-bezier(.5,0,.9,.6)' }, { transform: `translate(${-yon * 24}px,${H - T.top + 60}px) rotate(${yon * 24}deg)` }], at + 260, 560, 'linear');
    // ışın soldan sağa ya da sağdan sola yazıyı tarar
    const i = ekle('isin', { left: x0 + 'px', top: y0 - 2 + 'px' });
    oyna(i, [{ transform: `rotate(${ac(sol)}rad) scaleX(0)` }, { transform: isin(sol), offset: .2 }, { transform: isin(tx), offset: .55 }, { transform: isin(sag) }], at, 300, 'linear');
    oyna(i, [{ opacity: 0 }, { opacity: 1, offset: .08 }, { opacity: 1, offset: .8 }, { opacity: 0 }], at, 360, 'linear');
    const v = ekle('vurus', { left: 0, top: 0 });
    oyna(v, [{ transform: `translate(${sol}px,${ty}px)` }, { transform: `translate(${sag}px,${ty}px)` }], at + 60, 240, 'linear');
    oyna(v, [{ opacity: 0 }, { opacity: 1, offset: .15 }, { opacity: 1, offset: .7 }, { opacity: 0 }], at + 50, 330, 'linear');
    SES.cal('goz_saskin', S / 1000); SES.cal('lazer', at / 1000); SES.cal('dusus', (at + 250) / 1000); SES.cal('glitch', (bit - 330) / 1000);
    // glitch: ekrandaki bölümler yatay şeritlere ayrılıp kayar
    const par = [...document.querySelectorAll('header, main > *, footer')].map(el => [el, el.getBoundingClientRect()]).filter(([, r]) => r.bottom > 0 && r.top < H && r.height).map(([el, r]) => { const c = el.cloneNode(true); c.querySelectorAll('video,iframe,canvas,script').forEach(x => x.remove()); Object.assign(c.style, { position: 'absolute', left: r.x + 'px', top: r.y + 'px', width: r.width + 'px', margin: 0 }); c.style.zIndex = el.matches('header') ? 2 : 1; return c; });
    const kes = [0]; while (kes[kes.length - 1] < 1) kes.push(Math.min(1, kes[kes.length - 1] + .05 + Math.random() * .13));
    kes.slice(1).forEach((alt, n) => { const b = document.createElement('div'); b.className = 'serit'; b.style.clipPath = `inset(${kes[n] * 100}% 0 ${(1 - alt) * 100}% 0)`; par.forEach(p => b.append(p.cloneNode(true))); kat.prepend(b);
      const r = q => (Math.random() - .5) * 2 * q, kr = [0, 10, 26, 16].map((q, j) => ({ easing: 'steps(1,end)', transform: `translateX(${n % 3 === j % 3 ? r(q * .3) : r(q)}px)`, textShadow: `${q / 14}px 0 #ff3df077,${-q / 14}px 0 #35e8ff77` }));
      oyna(b, kr, bit - 330, 330, 'linear'); oyna(b, [{ visibility: 'hidden' }, { visibility: 'visible' }], bit - 330, 1, 'step-end'); });
  } else if (tur === 'd2') {
    const t0 = kay ? 400 : 60;
    // damlalar yükselip püskülü boyar
    const boyali = document.createElementNS(NS, 'g'); boyali.innerHTML = '<defs><radialGradient id="gp"><stop stop-color="#ff62ea"/><stop offset=".6" stop-color="#ff62ea" stop-opacity=".75"/><stop offset="1" stop-color="#ff62ea" stop-opacity="0"/></radialGradient></defs><ellipse cx="306" cy="48" rx="38" ry="32" fill="url(#gp)"/>'; k.append(boyali);
    oyna(boyali, [{ opacity: 0 }, { opacity: .85 }], t0 + 130, 110);
    [[253, 304, 8], [182, 338, 7], [93, 322, 6]].forEach(([x, y, r], i) => { const c = document.createElementNS(NS, 'circle'); for (const [q, v] of [['cx', x], ['cy', y], ['r', r], ['fill', '#ff62ea']]) c.setAttribute(q, v); g.append(c); oyna(c, [{ transform: 'translate(0px,0px)', opacity: 1 }, { transform: `translate(${(306 - x) * .75 + 40}px,${(50 - y) * .5}px)`, opacity: 1, offset: .55 }, { transform: `translate(${306 - x}px,${50 - y}px)`, opacity: 1, offset: .95 }, { transform: `translate(${306 - x}px,${50 - y}px)`, opacity: 0 }], t0 + i * 35, 170, 'ease-in'); });
    a.style.visibility = '';
    // katmanlar: duvardaki boya, gölge, öne çıkan göz, en son gözün üstüne çekilen boya
    const kk = Math.min(devicePixelRatio || 1, 1.5), tohum = 1 + Math.random() * 1e6 | 0, tuval = () => { const cv = document.createElement('canvas'), x = cv.getContext('2d'); cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'; cv.width = W * kk; cv.height = H * kk; x.scale(kk, kk); kat.append(cv); return [cv, boyaKati(x, W, H, tohum)]; };
    const gk = g.parentNode, [cv, arka] = tuval(), golge = ekle('', { left: 0, top: 0, width: '100px', height: '100px', margin: '-50px', borderRadius: '50%', background: 'radial-gradient(closest-side,#000b,#0006 55%,#0000)', opacity: 0 }); kat.append(gk === kat ? g : gk); const [, on] = tuval();
    k.style.filter = 'drop-shadow(0 0 5px #1c0a10)';
    // büyüyünce kesik görünmesin: gövdenin yuvarlağı tamamlanır, kolun dibi gövdeye erir
    g.querySelector('#ggov').insertAdjacentHTML('beforeend', '<circle cx="173" cy="192" r="86"/>'); g.querySelector('defs').insertAdjacentHTML('beforeend', '<linearGradient id="gke" gradientUnits="userSpaceOnUse" x1="250" y1="246" x2="268" y2="204"><stop stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="gkm" maskUnits="userSpaceOnUse" x="0" y="0" width="360" height="360"><path d="M0 0H360V360H0Z" fill="url(#gke)"/></mask>'); im2.setAttribute('mask', 'url(#gkm)');
    const cik = t0 + 190, boya = cik + 420, SURE = 900, ort = boya + SURE - 20; bit = ort + 320;
    const P = arka.P, b = H / P, q1 = Math.min(H * .62, W * .92) / s, X0 = gx + s / 2, Y0 = gy + s / 2, X1 = W / 2, Y1 = H * .53, TH = Math.atan2(49 - 238, 305 - 253), BOY = Math.hypot(52, 189), sik = v => Math.min(1, Math.max(0, v)); let onceki = TH;
    oyna(kapak, [{ transform: 'translateY(-52px)' }, { transform: 'translateY(-62px)' }], cik, 160); oyna(kapak, [{ transform: 'translateY(-62px)' }, { transform: 'translateY(-30px)' }], ort - 120, 160, 'ease-out', { fill: 'forwards' });
    oyna(bebek, [{ transform: `translate(${px}px,${py}px)` }, { transform: 'translate(0px,0px)' }], cik, 130, 'ease-out', { fill: 'forwards' });
    oyna(bebek, [...Array(P + 1)].map((_, n) => ({ transform: n === P ? 'translate(0px,0px)' : `translate(${n % 2 ? 11 : -11}px,${(n / P - .5) * 6}px)` })), boya + 40, SURE, 'ease-in-out', { fill: 'forwards' });
    kareler(m => {
      arka((m - boya) / SURE); on((m - ort) / 300); if (m < t0) return; if (m > cik && gk !== kat) gk.style.clipPath = 'none';
      // göz önce geri yaylanır, sonra yumuşakça öne süzülür
      const u = sik((m - cik) / 500), e_ = u * u * (3 - 2 * u), ger = Math.sin(sik((m - cik + 110) / 110) * 1.57) * (1 - sik(u * 4)), v = sik((m - boya) / SURE) * P, p = Math.min(P - 1, v | 0), r = v - p, yum = .5 - .5 * Math.cos(r * Math.PI), kar = sik((m - boya + 140) / 260) * (1 - sik((m - ort + 40) / 150));
      const fx = (p % 2 ? 1 - r : r) * (W + 2.4 * b) - 1.2 * b, fy = (p + .5 + (r - .5) * .3) * b, sal = (p % 2 ? 1 - yum : yum) * 2 - 1;
      const cx = X0 + (X1 - X0) * e_ + sal * W * .09 * kar, cy = Y0 + (Y1 - Y0) * e_ - Math.sin(u * 3.14) * 26 + (fy - Y1) * .16 * kar, z = 1 + (q1 - 1) * e_ - .08 * ger, don_ = sal * .06 * kar, c = Math.cos(don_), n = Math.sin(don_), o1 = z * s / 360;
      g.style.transform = `translate(${cx - X0}px,${cy - Y0}px) rotate(${don_}rad) scale(${z})`;
      golge.style.transform = `translate(${cx + 34 * e_}px,${cy + 58 * e_}px) scale(${z * s * .0098},${z * s * .0088})`; golge.style.opacity = sik(e_);
      // kol: ucu her an fırçanın boyadığı yeri kovalar, yetişmek için uzar
      const ox = cx + (73 * c - 58 * n) * o1, oy = cy + (73 * n + 58 * c) * o1; let ac = Math.atan2(fy - oy, fx - ox); while (ac - onceki > Math.PI) ac -= 6.2832; while (ac - onceki < -Math.PI) ac += 6.2832; if (kar) onceki = ac;
      const ha = sik((m - boya + 240) / 240), a_ = m < ort ? TH - .3 * sik((m - t0 - 60) / 120) * (1 - ha) + ((kar ? ac : TH) - TH) * ha : onceki + Math.sin((m - ort) / 40) * .25, uz_ = 1 + (Math.min(1.75, Math.max(.7, Math.hypot(fx - ox, fy - oy) / (BOY * o1))) - 1) * kar;
      k.style.transform = `rotate(${a_ - don_}rad) scale(${uz_},1) rotate(${-TH}rad)`;
    });
    birak = () => { kat.kare(bit + 50); return { tip: 'boya', tohum, r: kucuk(cv, W, H, 480) }; };
    SES.cal('damla', t0 / 1000 + .03); SES.cal('goz_mutlu', cik / 1000); SES.cal('savur', cik / 1000); for (let n = 0; n < P; n++) SES.cal('firca', (boya + n * SURE / P) / 1000, .27, n % 2 ? -.6 : .6); SES.cal('firca', ort / 1000, .3, 0);
  } else if (tur === 'game') {
    const t0 = kay ? 400 : 90, R = a.getBoundingClientRect(), w = R.width, h = R.height, Y = Math.min(R.y, H - h - 26), bas_ = { x: R.x + w / 2, y: Y + h }, kafa = { x: gx + s * .47, y: gy + s * .25 };
    // basamaklar: ekrandaki diğer başlık ve butonlardan göze doğru yükselenler
    const ada = [...document.querySelectorAll('.door a')].filter(q => q !== a).map(q => [q, q.getBoundingClientRect()]).filter(([, r]) => r.top > ust + 40 && r.bottom < H), yol = [bas_]; let son = bas_;
    while (yol.length < 4) { const s_ = ada.map(([q, r]) => ({ q, r, x: Math.min(r.right - 16, Math.max(r.left + 16, son.x + (kafa.x - son.x) * .45)), y: r.top })).filter(p => p.y < son.y - 34 && p.y > kafa.y + 40 && son.y - p.y < Math.max(230, (son.y - kafa.y) / (4 - yol.length) * 1.5)).sort((p, q) => Math.abs(p.x - son.x) * .8 + Math.abs(son.y - p.y - (son.y - kafa.y) / 3.4) - Math.abs(q.x - son.x) * .8 - Math.abs(son.y - q.y - (son.y - kafa.y) / 3.4)); if (!s_.length) break; yol.push(son = s_[0]); }
    yol.push(kafa); const adim = 185, n = yol.length - 1, var2 = t0 + n * adim; bit = var2 + 400;
    const o = ekle('dusen', { left: T.x + 'px', top: T.y + 'px', transformOrigin: '50% 100%' }, kopya()), X0 = T.x + w / 2, Y0 = T.y + h, kf = [], ol = q => 1 - (1 - Math.min(1, s * .72 / w)) * q;
    if (kay) oyna(o, [{ transform: 'none' }, { transform: `translate(${bas_.x - X0}px,${bas_.y - Y0}px)` }], 0, 390, 'cubic-bezier(.45,0,.25,1)', { fill: 'backwards' });
    for (let i = 0; i < n; i++) { const A = yol[i], B = yol[i + 1], yuk = 34 + Math.max(0, A.y - B.y) * .22; for (let j = i ? 1 : 0; j <= 10; j++) { const q = j / 10, ez = i === n - 1 && j === 10 ? [1, 1] : j === 0 || j === 10 ? [1.14, .74] : j === 1 || j === 9 ? [.93, 1.1] : [1, 1], z = ol((i + q) / n); kf.push({ offset: (i + q) / n, transform: `translate(${A.x + (B.x - A.x) * q - X0}px,${A.y + (B.y - A.y) * q - 4 * yuk * q * (1 - q) - Y0}px) rotate(${Math.sin(q * 3.14) * (B.x > A.x ? 7 : -7)}deg) scale(${ez[0] * z},${ez[1] * z})` }); } }
    oyna(o, kf, t0, n * adim, 'linear', { fill: 'forwards' });
    // basılan her tuşta bir zıplayış; basamaklar ağırlıkla hafifçe çöker
    const kol2 = ekle('oyunkolu', { left: gx + s * .19 + 'px', top: gy + s * .66 + 'px', width: s * .56 + 'px' }); kol2.innerHTML = '<svg viewBox="0 0 120 74" width="100%"><path d="M30 8H90C108 8 117 40 112 58 108 72 94 70 84 54H36C26 70 12 72 8 58 3 40 12 8 30 8Z" fill="#e9d9ae" stroke="#2a1830" stroke-width="5" stroke-linejoin="round"/><path d="M27 24H35V32H43V40H35V48H27V40H19V32H27Z" fill="#2a1830"/><circle class="tus" cx="90" cy="30" r="8" fill="#ff5cf0" stroke="#2a1830" stroke-width="3"/><circle cx="75" cy="42" r="6" fill="#8a5fd0" stroke="#2a1830" stroke-width="3"/></svg>';
    oyna(kol2, [{ transform: 'translateY(16px) scale(.3)', opacity: 0 }, { transform: 'translateY(-3px) scale(1.08)', opacity: 1, offset: .7 }, { transform: 'none', opacity: 1 }], Math.max(0, t0 - 90), 150);
    const tus = kol2.querySelector('.tus');
    for (let i = 0; i < n; i++) { const q = t0 + i * adim; oyna(tus, [{ transform: 'translateY(4px)', fill: '#fff' }, { transform: 'none', fill: '#ff5cf0' }], q, 130, 'ease-out', { fill: 'none' }); oyna(kol2, [{ transform: 'rotate(-5deg)' }, { transform: 'none' }], q, 150, 'ease-out', { fill: 'none' }); if (yol[i].q) oyna(yol[i].q, [{ transform: 'translateY(6px)' }, { transform: 'none' }], q - 10, 170, 'ease-out', { fill: 'none' }); SES.cal('tus', q / 1000); SES.cal('zipla', q / 1000 + .01, i * 2); SES.cal('kon', (q + adim) / 1000); }
    oyna(k, [0, 9, -5, 9, -5, 0].map(q => ({ transform: `rotate(${q}deg)` })), t0, n * adim, 'ease-in-out', { fill: 'none' });
    // buton kafasına konar, göz sevinçle hoplar
    for (const el of [g, o, kol2]) oyna(el, [{ translate: '0 0' }, { translate: '0 5px', offset: .15 }, { translate: '0 -15px', offset: .4 }, { translate: '0 0', offset: .62 }, { translate: '0 -8px', offset: .8 }, { translate: '0 0' }], var2, 330, 'ease-in-out', { fill: 'none' });
    oyna(k, [0, 20, -12, 20, 0].map(q => ({ transform: `rotate(${q}deg)` })), var2, 380, 'ease-in-out', { fill: 'none' });
    oyna(kapak, [{ transform: 'translateY(-52px)' }, { transform: 'translateY(-14px)', offset: .3 }, { transform: 'translateY(-14px)' }], var2, 220);
    const cv = document.createElement('canvas'), cx = gx + s / 2, cy = gy + s * .45; cv.style.cssText = 'position:absolute;left:0;top:0;visibility:hidden'; kat.append(cv); const ciz = iris(cv, W, H), M = uzak(cx, cy, W, H);
    kareler(m => { const u = Math.min(1, Math.max(0, (m - var2 - 190) / 190)); if (!u) return; cv.style.visibility = 'visible'; ciz(cx, cy, u === 1 ? 0 : M * (1 - u) ** 1.5); });
    birak = () => { kat.kare(bit + 50); return { tip: 'iris', x: cx / W, y: cy / H, r: kucuk(cv, W, H, 8) }; };
    SES.cal('altin', var2 / 1000); SES.cal('goz_oyun', var2 / 1000 + .03); SES.cal('kapan', var2 / 1000 + .19);
  } else {
    const ex = gx + s * .85, ey = gy + s * .1, ol = chip ? Math.min(1, s * 1.15 / T.width) : Math.min(1.35, s * 1.1 / T.width), yarim = T.width * ol / 2 + 8, hx = Math.min(W - yarim, Math.max(yarim, ex)), hy = Math.max(T.height * ol / 2 + 8, ey - T.height * ol * .35), at = 110, tut = at + (kay ? 480 : 330); bit = tut + 700;
    kaydir(tut - 60);
    oyna(kapak, [{ transform: 'translateY(-52px)' }, { transform: 'translateY(-60px)' }], 0, 100);
    oyna(bebek, [{ transform: `translate(${px}px,${py}px)` }, { transform: 'translate(13px,-3px)' }], at + 60, 280, 'ease-in', { fill: 'forwards' });
    oyna(k, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(13deg)', offset: .22 }, { transform: 'rotate(10deg)', offset: .36 }, { transform: 'rotate(-7deg)', offset: .5 }, { transform: 'rotate(3deg)', offset: .68 }, { transform: 'rotate(0deg)' }], tut - 440, 880, 'ease-in-out');
    SES.cal('goz_cekis'); SES.cal('miknatis', .07, tut / 1000 - .07); SES.cal('yakala', tut / 1000); SES.cal('donus', tut / 1000 + .06);
    // mıknatıs çizgileri ele doğru akar
    const sv = document.createElementNS(NS, 'svg'); sv.setAttribute('class', 'cekim'); const nx = -(ty - ey), ny = tx - ex;
    sv.innerHTML = [-.22, 0, .22].map(q => `<path d="M${tx} ${ty}Q${(tx + ex) / 2 + nx * q} ${(ty + ey) / 2 + ny * q} ${ex} ${ey}"/>`).join(''); kat.append(sv);
    oyna(sv, [{ opacity: 0, strokeDashoffset: 0 }, { opacity: .75, offset: .3 }, { opacity: .6, offset: .7 }, { opacity: 0, strokeDashoffset: -90 }], 60, tut - 40, 'linear');
    // hacim: üst üste dizilen katmanlar
    const o = ekle('hacim', { left: T.x + 'px', top: T.y + 'px', width: T.width + 'px', height: T.height + 'px' }), N = 9, kal = 14 / ol;
    for (let n = 0; n < N; n++) { const c = kopya(), on = n === N - 1, ton = 70 + n * 9; c.style.transform = `translateZ(${(n / (N - 1) - .5) * kal}px)`; if (!on) { if (chip) { if (n) { c.textContent = ''; c.style.background = `rgb(${ton},${ton},${ton + 6})`; } else { c.style.transform += ' rotateY(180deg)'; c.style.background = '#ddd'; } } else c.style.color = `rgb(${ton + 20},${ton + 20},${ton + 28})`; } o.append(c); }
    const d3 = (x, y, q, rx, ry) => `translate(${x}px,${y}px) scale(${q}) perspective(620px) rotateX(${rx}deg) rotateY(${ry}deg)`, dx = hx - tx, dy = hy - ty;
    oyna(o, [{ transform: d3(0, 0, 1, 0, 0) }, { transform: d3(-dx * .03, -dy * .03, 1, 0, -8), offset: .2, easing: 'cubic-bezier(.6,0,.9,.5)' }, { transform: d3(dx, dy, ol, -10, 24) }], at, tut - at, 'linear');
    oyna(o, [{ transform: d3(dx, dy, ol, -10, 24) }, { transform: d3(dx, dy, ol, -10, 360) }], tut, 640, 'cubic-bezier(.35,.2,.4,1)', { fill: 'forwards' });
  }
  if (tur === 'd2' || tur === 'game') kaydir(tur === 'd2' ? 420 : 390);
  document.body.append(kat);
  setTimeout(() => { try { if (tur === 'tech') sessionStorage.setItem('glic', Date.now()); else if (birak) sessionStorage.setItem('alev', JSON.stringify({ z: Date.now(), ...birak() })); } catch {} location.href = a.href; }, bit);
  const l = document.createElement('link'); l.rel = 'prefetch'; l.href = a.href; document.head.append(l);
  return true;
};
document.addEventListener('click', ev => {
  const a = ev.target.closest('.door a'), tur = a?.closest('.door').dataset.g;
  if (!a || !['tech', 'd3', 'd2', 'game'].includes(tur) || ev.defaultPrevented || ev.button || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey || efektsiz) return;
  if (document.querySelector('.gozkat') || gozSahne(a, tur)) ev.preventDefault();
});
addEventListener('pageshow', ev => { if (ev.persisted && document.querySelector('.gozkat')) { document.querySelector('.gozkat').remove(); document.querySelectorAll('.goz,.door a').forEach(x => x.style.visibility = ''); } });
// ışından sonra açılan sayfa: parçalar kısa bir glitch'le yerine oturur
if (document.documentElement.classList.contains('glic')) requestAnimationFrame(() => {
  document.documentElement.classList.remove('glic'); SES.varis(() => SES.cal('glitch'));
  document.querySelectorAll('header .in > *, main h1, .frow, main h2, main .card').forEach(el => { if (el.getBoundingClientRect().top > innerHeight) return; const r = q => (Math.random() - .5) * 2 * q; el.animate([22, 12, 5, 0].map(q => ({ easing: 'steps(1,end)', transform: `translateX(${r(q)}px)`, textShadow: q ? `${q / 14}px 0 #ff3df077,${-q / 14}px 0 #35e8ff77` : 'none' })), { duration: 360 }); });
});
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
document.querySelectorAll('.kedi').forEach(s => {
  if (efekt === '0') return; // hassas modda koşmaz, yalnızca gizli sürpriz çalışır
  const kk = s.firstElementChild, HIZ = 560; let mesgul = false, geldi = false;
  if (!efektsiz) s.classList.add('bekle');
  const kos = (a, b, ters, gecis = 'linear') => { kk.style.setProperty('--yon', ters ? -1 : 1); s.classList.add('kosu'); return s.animate([{ transform: `translateX(${a}px)` }, { transform: `translateX(${b}px)` }], { duration: Math.abs(b - a) / HIZ * (gecis === 'linear' ? 1000 : 1250), fill: 'forwards', easing: gecis }); };
  const tur = async gelis => {
    if (mesgul) return; mesgul = true;
    const r = s.getBoundingClientRect(), yer = (document.documentElement.clientWidth - r.right) * .75, kisa = !gelis && yer > r.width, uz = kisa ? yer : Math.max(innerWidth - r.left + 30, r.width); // kısa tur: sayfanın sonuna varmadan döner; yer yoksa (telefon) ekrandan çıkıp gelir
    try { let k; if (!gelis) { k = kos(0, uz, false, kisa ? 'cubic-bezier(.4,.3,.5,1)' : undefined); await k.finished; } const d = kos(uz, 0, true, kisa ? 'cubic-bezier(.5,0,.6,.7)' : undefined); s.classList.remove('bekle'); await d.finished; k?.cancel(); d.cancel(); } catch {}
    s.classList.remove('bekle', 'kosu'); kk.style.setProperty('--yon', 1); mesgul = false;
  };
  const kalp = (sol, ust) => { const h = document.createElement('span'); h.className = 'kalp'; h.innerHTML = '<svg viewBox="0 0 24 22" width="100%"><path d="M12 21C5 15.500 1 11.500 1 7a6 6 0 0 1 11-3.300A6 6 0 0 1 23 7c0 4.500-4 8.500-11 14Z"/></svg>'; h.style.left = sol; h.style.top = ust; s.append(h); void h.offsetWidth; h.classList.add('gor'); setTimeout(() => h.remove(), 1900); };
  const surtun = async () => {
    if (mesgul) return; mesgul = true;
    const h = s.previousElementSibling, m = document.createRange(), n = h.firstChild; m.setStart(n, n.length - 1); m.setEnd(n, n.length);
    const o = m.getBoundingClientRect(), r = s.getBoundingClientRect(), x = o.right + 6 - r.width * .04 - r.left, dy = o.top + o.height * .56 - r.top - r.height * .6, L = [];
    const git = (a, b, sure, gecis = 'ease-in-out') => { const k = s.animate(Array.isArray(a) ? a : [{ transform: a }, { transform: b }], { duration: sure, fill: 'forwards', easing: gecis }); L.push(k); return k.finished; }, yer = (ek = '') => `translate(${x}px,${dy}px)${ek}`, sure = Math.max(420, Math.hypot(x, dy) / 190 * 1000);
    try {
      kk.style.setProperty('--yon', -1); s.classList.add('kosu'); await git('translate(0,0)', yer(), sure);
      s.classList.remove('kosu'); s.classList.add('mutlu');
      kalp('4%', '4%');
      await git([[0, 1], [4, .97], [5, 1.035], [4, .965], [5, 1.03], [0, 1]].map(([egim, boy]) => ({ transform: yer(` skewX(${egim}deg) scaleY(${boy})`), easing: 'ease-in-out' })), 0, 2300, 'linear'); // ayaklar yerde, baş harfe yaslanıp yukarı aşağı sürter
      s.classList.remove('mutlu'); kk.style.setProperty('--yon', 1); s.classList.add('kosu'); await git(yer(), 'translate(0,0)', sure);
    } catch {}
    L.forEach(k => k.cancel()); s.classList.remove('kosu', 'mutlu'); kk.style.setProperty('--yon', 1); mesgul = false;
  };
  if (!efektsiz) new IntersectionObserver(l => { const i = l[l.length - 1].isIntersecting; s.classList.toggle('canli', i); if (i && !geldi) { geldi = true; tur(true); if (SES.acik) SES.miyavAl(); } }, { threshold: .6 }).observe(s.parentElement);
  /* Gizli sürpriz: kedi ekrandayken Maskbound Meow'a giden bir bağlantıya basılınca yerinde sevinir, sayfa ondan sonra açılır. */
  let gec = false, sevinc = false;
  addEventListener('click', ev => {
    const a = ev.target.closest?.('a[href*="maskbound"]'), r = s.getBoundingClientRect();
    if (gec || !a || (mesgul && !sevinc) || ev.button || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey || r.bottom < 70 || r.top > innerHeight - r.height / 2) return;
    ev.preventDefault(); ev.stopImmediatePropagation(); if (sevinc) return;
    mesgul = sevinc = true; s.classList.add('mutlu'); kalp('66%', '-4%');
    const bekle = ms => new Promise(r => setTimeout(r, ms)), ses = Promise.resolve(SES.cal('kedi')).then(() => bekle(80)).catch(() => {}); // aynı sekmede açılıyorsa miyav bitsin, yoksa sayfa değişince kesilir
    Promise.all([bekle(900), a.target ? 0 : Promise.race([ses, bekle(2400)])]).then(() => { s.classList.remove('mutlu'); mesgul = sevinc = false; gec = true; a.click(); gec = false; });
  }, true);
  if (!efektsiz) s.addEventListener('click', () => { if (mesgul) return; SES.cal('kedi'); Math.random() < .7 ? surtun() : tur(); });
});
document.querySelectorAll('.sus:not(.kedi)').forEach(s => {
  if (efektsiz) return;
  const calkala = () => { s.classList.remove('calka'); void s.getBoundingClientRect(); s.classList.add('calka'); };
  const gir = s.matches('.yumurta') && girdap(s);
  let ac = false;
  new IntersectionObserver(l => { const i = l[l.length - 1].isIntersecting; if (i && !ac) calkala(); ac = i; s.classList.toggle('canli', i); if (i && gir) gir.basla(); }, { threshold: .6 }).observe(s);
  s.addEventListener('pointerenter', calkala);
  s.addEventListener('click', calkala);
  addEventListener('pointermove', ev => { if (!ac) return; const r = s.getBoundingClientRect(); s.classList.toggle('yakin', Math.hypot(ev.clientX - r.left - r.width / 2, ev.clientY - r.top - r.height / 2) < 170); }, { passive: true });
});
/* Yumurtanın üzerine gelince "Bütün işler"e doğru akan alevli ok; yalnızca görünürken çizilir. Yumurtaya basılı tutunca ok soldan sağa dolar, dolunca yazı tutuşup sayfayı açar; bırakınca geri iner. Tablette dokununca da ok çıkar; yeri olmayan telefonda yazının kendisi dolar. */
const okcan = document.querySelector('.alevok');
if (okcan) {
  const y = document.querySelector('.yumurta'), cv = document.createElement('canvas'); let gl, U, ustte = false, saat = 0, dol = 0;
  const kur = () => {
    gl = cv.getContext('webgl', { premultipliedAlpha: true }); if (!gl) return false;
    const P = gl.createProgram(), sh = (k, src) => { const o = gl.createShader(k); gl.shaderSource(o, src); gl.compileShader(o); gl.attachShader(P, o); };
    sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}');
    sh(gl.FRAGMENT_SHADER, `precision highp float;uniform vec2 S;uniform float k,t,dol;
float r(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(r(i),r(i+vec2(1,0)),f.x),mix(r(i+vec2(0,1)),r(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 p=gl_FragCoord.xy/k;p.y-=S.y*.5;float W=S.x-14.,x=clamp(p.x/W,0.,1.),z=n(vec2(p.x*.035-t*3.2,p.y*.05+t*.6))*.65+n(vec2(p.x*.09-t*5.,p.y*.12-t))*.35;
float o=p.y-(n(vec2(p.x*.018-t*1.6,3.))-.5)*7.*sin(x*3.1416),bs=smoothstep(0.,.05,dol),on=W*dol,ff=1.-smoothstep(on-5.,on+5.,p.x+(z-.5)*12.),e=mix((.5+3.8*x)*(.45+1.1*z),(2.2+2.6*ff)*(.7+.6*z),bs),b=max(abs(o)-e-max(o,0.)*z*.5,p.x-W+12.);
vec2 q=vec2(W-p.x,abs(p.y)+(z-.5)*1.6);float h=max((-11.*q.x+22.*q.y)/24.6,q.x-15.-q.y*.7),d=min(b,h);
float ic=1.-smoothstep(-.8,.8,d),par=exp(-max(d,0.)/(2.5+4.*z))*(.3+.5*z)*exp(-max(abs(p.y)-7.,0.)/4.)*exp(-max(p.x-W,0.)/3.)*(1.-smoothstep(20.,30.,abs(p.y))),g=smoothstep(0.,mix(.4,.03,bs),x),A=max(ic,par)*g;
vec3 c=mix(vec3(.80,.36,.15),vec3(.99,.56,.22),smoothstep(.1,.7,x*.6+z*.5));c=mix(c,vec3(.992,.84,.50),ic*smoothstep(.0,3.5,-d+x*1.6+z-.6)*.9);float uc=exp(-length(vec2((p.x-on)*.8,p.y))/6.)*bs*step(dol,.999);c=mix(c,mix(vec3(.36,.15,.09),min(c*1.12+.05,1.),ff),bs);A*=mix(1.,mix(.6,1.,ff),bs);c=mix(c,vec3(1.,.93,.7),uc);A=max(A,uc*.9);gl_FragColor=vec4(c*A,A*mix(.55,1.,max(ic,uc)));}`);
    gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return false;
    gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(P, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(P, 'p'), 2, gl.FLOAT, false, 0, 0);
    U = (ad, ...v) => gl['uniform' + v.length + 'f'](gl.getUniformLocation(P, ad), ...v); okcan.append(cv); return true;
  };
  const kare = m => { saat = 0; U('dol', dol); if (!ustte && !dol && getComputedStyle(okcan).opacity === '0') return; U('t', m / 1000 % 600); gl.drawArrays(gl.TRIANGLES, 0, 3); if (!efektsiz) saat = requestAnimationFrame(kare); };
  const yazi = y.closest('.head').querySelector('.more'), bas = y.closest('.head'); let basili = false, son = 0, ses = null, centik = 0, don = 0;
  const yaz = () => { bas.style.setProperty('--dol', dol); bas.classList.toggle('doluyor', dol > 0); };
  const birak = () => { basili = false; ses?.bit(); ses = null; };
  const doldur = n => {
    don = 0; const dt = Math.min(.05, (n - (son || n)) / 1000); son = n;
    if (document.querySelector('canvas.alev')) return birak();
    dol = Math.min(1, Math.max(0, dol + (basili ? dt / 1.15 : -dt / .5))); yaz(); ses?.ayar(dol);
    const c = Math.floor(dol * 8); if (c > centik && basili && c < 8) SES.cal('centik', 0, c); centik = c;
    if (dol >= 1) { birak(); nereden(yazi); SES.cal('zirve'); const r = yazi.getBoundingClientRect(); if (efektsiz || !alev(yazi, { x: r.x - 12, y: r.y - 4, w: r.width + 24, h: r.height + 8 }, false, [r.x + 4, r.y + r.height / 2], yazi)) location.href = yazi.href; return; }
    if (basili || dol > 0) don = requestAnimationFrame(doldur); else son = 0;
  };
  let dokun = 0; // dokunmatikte üzerine gelme yok: dokununca ok kısa süre görünür
  y.addEventListener('pointerdown', ev => { if (ev.pointerType !== 'mouse') { clearTimeout(dokun); bas.classList.add('dokundu'); } if (ev.button || basili || document.querySelector('canvas.alev')) return; basili = true; try { y.setPointerCapture(ev.pointerId); } catch {} ses = SES.dolum(); son = 0; if (!don) don = requestAnimationFrame(doldur); });
  for (const o of ['pointerup', 'pointercancel', 'lostpointercapture']) y.addEventListener(o, ev => { birak(); if (ev.pointerType !== 'mouse') { clearTimeout(dokun); dokun = setTimeout(() => bas.classList.remove('dokundu'), 1500); } });
  addEventListener('blur', birak); y.addEventListener('contextmenu', ev => ev.preventDefault()); y.addEventListener('dragstart', ev => ev.preventDefault());
  addEventListener('pageshow', ev => { if (ev.persisted) { birak(); bas.classList.remove('dokundu'); dol = son = 0; yaz(); } });
  y.addEventListener('pointerleave', () => ustte = false);
  y.addEventListener('pointerenter', () => { if (!okcan.offsetWidth || (!gl && !kur()) || !U) return; ustte = true; const w = cv.clientWidth, h = cv.clientHeight, k = Math.min(devicePixelRatio || 1, 2); cv.width = w * k; cv.height = h * k; gl.viewport(0, 0, cv.width, cv.height); U('S', w, h); U('k', k); if (!saat) saat = requestAnimationFrame(kare); });
}
/* Alevli geçiş: öne çıkan bir işe basınca görseli basılan yerden içten içe yanar, alev kenarlara varınca ekrana büyür; "Bütün işler"de alev yumurtadan çıkar. Yumurtanın renklerinde bir sıcaklık ekrana yayılır (alev), yeni sayfa o sıcaklığın içinden açılır (acil). */
const ates = () => {
  const cv = document.createElement('canvas'), gl = cv.getContext('webgl', { premultipliedAlpha: true }); if (!gl) return null;
  const P = gl.createProgram(), sh = (k, src) => { const o = gl.createShader(k); gl.shaderSource(o, src); gl.compileShader(o); gl.attachShader(P, o); };
  sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}');
  sh(gl.FRAGMENT_SHADER, `precision highp float;uniform vec2 S,c,h,o;uniform vec2 T,yc;uniform sampler2D yz;uniform float kr,ort,kap,son;uniform vec3 zem;uniform float k,t,b,ov,tur,ac,ic,uz,acl,yn,hf;
vec2 harf(vec2 v){return v.x<0.||v.y<0.||v.x>1.||v.y>1.?vec2(0.):texture2D(yz,v).rg;}
float r(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(r(i),r(i+vec2(1,0)),f.x),mix(r(i+vec2(0,1)),r(i+vec2(1,1)),f.x),f.y);}
float f(vec2 p){return n(p)*.55+n(p*2.1+7.)*.3+n(p*4.3+3.)*.15;}
vec3 renk(float x){vec3 q=mix(vec3(.23,.05,.08),vec3(.72,.18,.09),smoothstep(0.,.3,x));q=mix(q,vec3(1.,.42,.13),smoothstep(.25,.55,x));q=mix(q,vec3(1.,.7,.25),smoothstep(.5,.8,x));return mix(q,vec3(1.,.92,.66),smoothstep(.8,1.,x));}
// renkler yumurta görselinden ölçüldü: altın, bal, turuncu, bakır, kızıl kahve
vec3 yum(float x){vec3 q=mix(vec3(.988,.79,.45),vec3(.984,.729,.42),smoothstep(0.,.22,x));q=mix(q,vec3(.925,.565,.31),smoothstep(.15,.48,x));q=mix(q,vec3(.80,.42,.227),smoothstep(.42,.78,x));return mix(q,vec3(.67,.31,.165),smoothstep(.72,1.1,x));}
vec3 sicak(vec2 p,float D){vec2 y=p*.0024;y+=vec2(n(y*1.3+vec2(0.,t*.5)),n(y*1.3+vec2(4.,-t*.4)))*.9;return yum(D*.95+(n(y*1.5+vec2(0.,t*.6))-.5)*.34);}
// ort: ekran dolunca ortası gözü yormasın diye saydamlaşır (en çok %72), kenarlar alev kalır
float orta(vec2 p,vec2 q){return 1.-ort*.72*(1.-smoothstep(.3,1.,max(abs(q.x)/S.x,abs(q.y)/S.y)*2.+(n(p*.005+vec2(0.,t*.5))-.5)*.35));}
// kap: açılan ortanın altına sayfanın zemin rengi gelir; sayfa değişimi görünmez. son: alev tonu değişmeden söner
vec4 cik(vec4 a,float o){a*=o*(1.-son);return a+vec4(zem,1.)*(1.-a.a)*kap;}
void main(){vec2 p=vec2(gl_FragCoord.x,S.y*k-gl_FragCoord.y)/k,q=p-c,H=h+b*step(.5,ov);float D=length(q)/uz;vec3 F=sicak(p,D);
if(acl>=0.&&ort>0.){gl_FragColor=cik(vec4(F,1.),orta(p,q));return;}
if(acl>=0.){float v=mix(D,max(abs(q.x)/S.x,abs(q.y)/S.y)*2.,kr)+(n(p*.0045+vec2(0.,t*.6))*.75+n(p*.012+vec2(5.,t))*.25-.5)*.5,on=acl*2.05-.5,a=smoothstep(on-.5,on+.25,v)*(1.-smoothstep(.2,1.,acl)*.55);
F=mix(F,vec3(.984,.729,.42),smoothstep(0.,.5,a)*(1.-smoothstep(.5,1.,a))*.55);gl_FragColor=vec4(F*a,pow(a,1.7));return;}
float e=length(q/H),d=ov>.5?(e-1.)*min(H.x,H.y):length(max(abs(q)-H+4.,0.))+min(max(abs(q).x-H.x+4.,abs(q).y-H.y+4.),0.)-4.;
float w=smoothstep(0.,500.,b),z=f(vec2(p.x*.016,p.y*.011+t*1.5)*mix(1.,.6,w)),z2=f(p*.03+vec2(z*2.,t*2.2));
d-=(z-.45)*mix(7.,mix(36.,150.,ov),w);float W=mix(9.,mix(34.,64.,ov),w);
vec2 u=o-c;float an=abs(atan(q.x*u.y-q.y*u.x,dot(q,u)))/3.1416,s=1.-smoothstep(tur*1.25-.25,tur*1.25,an),kor=0.,ici=0.;
if(ov<.5){float R0=length(abs(u)+h),yv=yn*1.75-length(p-o)/R0-(f(p*.02+vec2(0.,t*.9))-.5)*.85-.12;ici=smoothstep(0.,.05,yv);kor=exp(-abs(yv)*(yv>0.?9.:26.))*step(.001,yn)*(1.-smoothstep(-3.,1.,d))*(1.-w);s=smoothstep(-.02,.12,yv);}
float g=(d>0.?exp(-d/W):exp(d/(W*mix(.55,1.3,w))))*s,al=g*min(1.,ac*(.7+.6*z2)),dolu=ic*(1.-smoothstep(-2.,mix(0.,14.,w),d)),x=clamp(g*(.62+.6*z2),0.,1.);
if(ov<.5){dolu=max(dolu,ici*(1.-smoothstep(-2.,mix(0.,14.,w),d)));float ka=kor*(.75+.5*z2);if(ka>al){al=min(1.,ka);x=clamp(kor*(.6+.6*z2),0.,1.);}}
float tn=0.;if(hf>.5){float ay=smoothstep(4.,40.,b);al*=ay;dolu*=ay;if(b<200.){vec2 v=(p-yc)/T+.5;float yv=yn*1.5-v.x-(z2-.5)*.3,tt=smoothstep(0.,.18,yv),M=harf(v).x,al2=0.;
for(int i=0;i<10;i++){float j=float(i);al2=max(al2,harf(v+vec2((f(p*vec2(.05,.03)+vec2(0.,t*3.5))-.5)*j*4.,j*3.2*(.25+1.5*f(vec2(p.x*.07,p.y*.03+t*3.))))/T).y*(1.-j*.085));}al2=smoothstep(.06,.75,al2);
float ya=max(M,al2*(.55+.8*z2))*tt*(1.-smoothstep(10.,70.,b));if(ya>max(al,dolu)){al=min(1.,ya);x=clamp(M*.85+al2*.55*z2+.3,0.,1.);tn=.7*(1.-M);}}}
vec3 R=mix(renk(x),yum(1.05-x*.9),max(tn,w*.85));gl_FragColor=cik(vec4(mix(F*dolu,R,al),max(al,dolu)),orta(p,q));}`);
  gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return null;
  gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(P, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(P, 'p'), 2, gl.FLOAT, false, 0, 0);
  const U = (ad, ...v) => gl['uniform' + v.length + 'f'](gl.getUniformLocation(P, ad), ...v);
  cv.className = 'alev'; document.body.append(cv);
  const w = cv.clientWidth, h = cv.clientHeight, k = Math.min(devicePixelRatio || 1, 1.5);
  cv.width = w * k; cv.height = h * k; gl.viewport(0, 0, cv.width, cv.height); U('S', w, cv.height / k); U('k', k);
  U('zem', ...(getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g) || [0, 0, 0]).slice(0, 3).map(v => v / 255));
  const merkez = (cx, cy) => { const uz = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy)); U('c', cx, cy); U('uz', uz); return uz; };
  const doku = c => { gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); for (const o of ['WRAP_S', 'WRAP_T']) gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_' + o], gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); };
  return { cv, U, w, h, merkez, doku, ciz: () => gl.drawArrays(gl.TRIANGLES, 0, 3) };
};
const yumusak = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
const alev = (a, kutu, oval, nokta, harf) => {
  const A = ates(); if (!A) return false;
  const { cv, U, w, h } = A, cx = kutu.x + kutu.w / 2, cy = kutu.y + kutu.h / 2;
  U('h', kutu.w / 2, kutu.h / 2); U('o', ...nokta); U('ov', oval ? 1 : 0); U('acl', -1);
  // harf: yazının kendisi yanar. kırmızı keskin harfler, yeşil bulanık hali; alev bulanık olandan yukarı uzar
  if (harf) {
    const r = harf.getBoundingClientRect(), s = getComputedStyle(harf), W = r.width + 60, Y = r.height + 80, d = 2, c = document.createElement('canvas'), x = c.getContext('2d'); c.width = W * d; c.height = Y * d; x.scale(d, d);
    x.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`; if ('letterSpacing' in x && s.letterSpacing !== 'normal') x.letterSpacing = s.letterSpacing;
    const m = x.measureText(harf.textContent), ty = Y / 2 + (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2; x.fillStyle = '#000'; x.fillRect(0, 0, W, Y); x.globalCompositeOperation = 'lighter';
    x.shadowColor = '#0f0'; x.shadowOffsetX = W * d * 2; for (const g of [9, 9, 16, 16]) { x.shadowBlur = g; x.fillText(harf.textContent, 30 - W * 2, ty); } x.shadowColor = 'transparent'; x.fillStyle = '#f00'; x.fillText(harf.textContent, 30, ty);
    A.doku(c); U('T', W, Y); U('yc', r.x + r.width / 2, r.y + r.height / 2); U('hf', 1);
  }
  // kenarın ekranın en uzak köşesini de geçmesi için gereken büyüme
  const son = A.merkez(cx, cy) * 1.25 + 260, yan = oval ? 180 : 400, var_ = yan + (oval ? 640 : 740), bit = var_ + (oval ? 0 : 260), PAY = 60; // var_: ekran dolar; dikdörtgende kalan sürede ortası açılır
  // dikdörtgen: dört kenar ayrı ayrı ekranın kenarlarına yürür; sürenin son onda birinde ekran tam doludur
  const yay = e => { const s = kutu.x + (-PAY - kutu.x) * e, u = kutu.y + (-PAY - kutu.y) * e, g = kutu.x + kutu.w + (w + PAY - kutu.x - kutu.w) * e, l = kutu.y + kutu.h + (h + PAY - kutu.y - kutu.h) * e; A.merkez((s + g) / 2, (u + l) / 2); U('h', (g - s) / 2, (l - u) / 2); U('b', e * 500); };
  let bas = 0, sure = 0, gitti = false;
  // son karenin küçük bir kopyası yeni sayfanın ilk zemini olur; arada karanlık görünmez
  const git = () => { if (gitti) return; gitti = true; try { if (!oval) { U('ort', 1); U('kap', 1); } A.ciz(); const m = document.createElement('canvas'); m.width = 320; m.height = Math.round(320 * h / w); m.getContext('2d').drawImage(cv, 0, 0, m.width, m.height); sessionStorage.setItem('alev', JSON.stringify({ z: Date.now(), t: sure, ...(oval ? { x: cx / w, y: cy / h } : { x: .5, y: .5, kr: 1, ort: 1 }), r: m.toDataURL('image/jpeg', .85) })); } catch {} location.href = a.href; };
  const kare = n => { bas ||= n; const m = n - bas, x = Math.min(1, Math.max(0, (m - yan) / (var_ - yan))); if (!gitti) sure = m / 1000; U('t', sure); U('tur', yumusak(m / (yan * .8))); U('yn', Math.min(1, m / yan) ** 1.35); U('ac', yumusak(m / 110)); if (oval) U('b', son * x * x * (1.6 - .6 * x)); else yay(yumusak(x / .9)); U('ic', oval ? yumusak(x * 4) : 0); if (!oval) { const dolu = m - var_ + 74; U('kap', dolu >= 0 ? 1 : 0); U('ort', yumusak(dolu / 334)); /* ekran dolduğu an zemin kapanır, eski sayfa bir daha görünmez */ } if (m > yan) cv.style.zIndex = 50; A.ciz(); if (m >= bit) git(); else if (cv.isConnected) requestAnimationFrame(kare); };
  if (!oval) SES.cal('tutus'); SES.cal('alev', oval ? 0 : .12, bit / 1000 + (oval ? .12 : 0)); requestAnimationFrame(kare); setTimeout(git, bit + 500);
  const l = document.createElement('link'); l.rel = 'prefetch'; l.href = a.href; document.head.append(l);
  return true;
};
const acil = I => {
  const H = document.documentElement, A = ates(), bitir = () => { A?.cv.remove(); H.classList.remove('gel', 'yandi'); H.style.removeProperty('--alev'); }; if (!A) return; // WebGL yoksa zemini CSS söndürür
  const { cv, U, w, h } = A; cv.style.zIndex = 50; A.merkez(I.x * w, I.y * h); U('t', I.t); U('acl', 0); U('kr', I.kr || 0); U('ort', I.ort || 0); U('kap', I.ort || 0); A.ciz(); H.classList.add('yandi');
  SES.varis(() => SES.cal('sonme'));
  let bas = 0; const kare = n => { bas ||= n; const x = (n - bas) / (I.ort ? 850 : 720); if (x >= 1 || !cv.isConnected) return bitir(); U('t', I.t + x * .72); U('acl', x * (.55 + .45 * x)); if (I.ort) { U('kap', 1 - yumusak(x / .8)); U('son', yumusak(x)); } A.ciz(); requestAnimationFrame(kare); };
  requestAnimationFrame(kare); setTimeout(bitir, 2500);
};
if (window.ALEV) (window.ALEV.tip ? sahneAcil : acil)(window.ALEV);
/* Öne çıkan bir işe basınca yumurtadan bir alev damlası kopar, basılan noktaya düşer; yanma değdiği anda başlar. Yumurta ekranda değilse damla menünün altından gelir. */
const alevDamlasi = (y, [hx, hy], bitince) => {
  const W = document.documentElement.clientWidth, H = innerHeight, q = Math.min(devicePixelRatio || 1, 2), cv = document.createElement('canvas'), x = cv.getContext('2d'), Y = y.getBoundingClientRect(), ust = document.querySelector('header').getBoundingClientRect().bottom;
  cv.className = 'damlakat'; cv.width = W * q; cv.height = H * q; x.scale(q, q); for (const o of ['wheel', 'touchmove']) cv.addEventListener(o, ev => ev.preventDefault(), { passive: false }); document.body.append(cv);
  const R = Y.width * .1, bx = Y.x + Y.width * .4975, alt = Y.y + Y.height * .895, var_ = alt > ust, by = var_ ? alt : ust - 30, KOP = var_ ? 170 : 0, dx = hx - bx, dy = hy - by, hop = Math.min(70, Math.abs(dx) * .1), DUS = Math.min(380, 240 + Math.hypot(dx, dy) * .16), SON = KOP + DUS;
  const yer = u => [bx + dx * u, by + dy * u * u - hop * 4 * u * (1 - u)];
  // damla: yuvarlak baş, arkaya doğru incelip dalgalanan alev kuyruğu
  const damla = (px, py, ac, r, boy, t) => { x.save(); x.translate(px, py); x.rotate(ac); [[1.55, '#ff6a1f', .3], [1.18, '#ff8a2a', .85], [.82, '#fdc46d', .95], [.46, '#fff4d0', 1]].forEach(([k, c, o], i) => { const a = r * k, L = boy * (1.12 - i * .2), s = Math.sin(t / 26 + i) * a * .4; x.globalAlpha = o; x.fillStyle = c; if (!i) { x.shadowColor = '#ff8a2a'; x.shadowBlur = r * 2.2 * q; } else x.shadowBlur = 0; x.beginPath(); x.arc(0, 0, a, -1.45, 1.45); x.bezierCurveTo(-a * .9, a * .95, -L * .55, a * .35 + s, -L, s * 1.3); x.bezierCurveTo(-L * .5, -a * .35 + s, -a * .9, -a * .95, a * .12, -a * .99); x.fill(); }); x.restore(); };
  if (var_) y.animate([{ scale: '1 1' }, { scale: '.95 1.05', offset: .45 }, { scale: '1.05 .95', offset: .65 }, { scale: '1 1' }], { duration: 380, easing: 'ease-in-out' });
  SES.cal('alev_damla', 0, KOP / 1000, DUS / 1000);
  let bas = 0, vurdu = false; const vur = () => { if (vurdu || !cv.isConnected) return; vurdu = true; cv.style.pointerEvents = 'none'; bitince(); };
  const kare = n => {
    if (!cv.isConnected) return; bas ||= n; const m = n - bas; x.clearRect(0, 0, W, H);
    if (m < KOP) { const g = (m / KOP) ** .8; damla(bx, by + R * (1.5 * g * g - .4), Math.PI / 2, R * g, R * (1.2 + 1.5 * g), m); }
    else if (m < SON) {
      const u = (m - KOP) / DUS, [px, py] = yer(u), [ox, oy] = yer(Math.max(0, u - .03)), on = var_ ? R * 1.1 * (1 - u) : 0;
      for (let i = 9; i; i--) { const v = u - i * .045; if (v < 0) continue; const [ix, iy] = yer(v); x.globalAlpha = .75 * (1 - i / 10); x.fillStyle = i % 2 ? '#ff8a2a' : '#fdc46d'; x.beginPath(); x.arc(ix + Math.sin(i * 7.3) * R * .7, iy + on - i * 1.8 + Math.cos(i * 4.1) * R * .4, R * (.34 - i * .026), 0, 7); x.fill(); }
      damla(px, py + on, u ? Math.atan2(py - oy, px - ox) : Math.PI / 2, R, R * (2.7 + 3 * u), m);
    } else {
      // değdiği yerden birkaç kıvılcım sıçrar, altında yanma başlar
      vur(); const u = (m - SON) / 260; if (u >= 1) return cv.remove();
      for (let i = 0; i < 9; i++) { const a = -2.9 + i * .33, h = R * (3.2 + (i * 37 % 10) * .32) * (1 - (1 - u) ** 2); x.globalAlpha = 1 - u; x.fillStyle = i % 3 ? '#fdc46d' : '#fff4d0'; x.beginPath(); x.arc(hx + Math.cos(a) * h, hy + Math.sin(a) * h + 46 * u * u, R * .24 * (1 - u * .6), 0, 7); x.fill(); }
    }
    requestAnimationFrame(kare);
  };
  requestAnimationFrame(kare); setTimeout(vur, SON + 400);
};
const sondur = () => { document.querySelectorAll('canvas.alev, .damlakat').forEach(c => c.remove()); document.querySelector('.yumurta')?.classList.remove('dogus'); };
addEventListener('pageshow', ev => { if (ev.persisted) { sondur(); kizginBit?.(); } });
document.addEventListener('click', ev => {
  const a = ev.target.closest('.feat .card, .head > .more'), y = a?.matches('.more') && a.parentElement.querySelector('.yumurta');
  if (!a || (a.matches('.more') && !y) || ev.defaultPrevented || ev.button || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey || efektsiz) return;
  if (document.querySelector('canvas.alev, .damlakat')) return ev.preventDefault();
  const r = (y || a.querySelector('.pic')).getBoundingClientRect();
  const kutu = y ? { x: r.x + r.width * .1665, y: r.y + r.height * .0843, w: r.width * .662, h: r.height * .82 } : { x: r.x, y: r.y, w: r.width, h: r.height };
  const nokta = y ? [r.x + r.width / 2 + .1, r.bottom] : ev.detail && ev.clientY < r.bottom ? [ev.clientX, ev.clientY] : [r.x + r.width / 2, r.y + r.height / 2], yum = !y && document.querySelector('.yumurta');
  if (yum) { ev.preventDefault(); const l = document.createElement('link'); l.rel = 'prefetch'; l.href = a.href; document.head.append(l); return alevDamlasi(yum, nokta, () => { if (!alev(a, kutu, false, nokta)) location.href = a.href; }); }
  if (alev(a, kutu, !!y, nokta)) { ev.preventDefault(); if (y) y.classList.add('dogus'); }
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
