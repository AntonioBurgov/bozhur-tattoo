/* Английска версия. Речникът е D (български: английски, {} пази място за число или име).
   Българският сайт не се променя: преводът се пуска само при избран английски.
   Адрес с ?lang=en отваря направо английската версия, ?lang=bg българската. */
(() => {
const KEY = 'lang:bozhur-tattoo', ANCHORS = [["header.top .rail > a.cta", "before"]], NAME = 'божур', AT = [["p", "Божур", "A peony"]];
const D = {
"Меню":"Menu",
"Към съдържанието":"Skip to content",
"Въпроси":"Questions",
"Телефон":"Phone",
"Лични данни":"Personal details",
"безплатно":"free",
"Вечер":"Evening",
"Безплатно":"Free",
"Име":"Name",
"Назад":"Back",
"Затвори":"Close",
"Страницата":"This page",
"Затвори календара":"Close the calendar",
"Цени":"Prices",
"Виж цените":"See prices",
"Виж свободните часове":"See free times",
"Приемате ли без час?":"Do you take walk-ins?",
"Включи JavaScript за достъп до календара.":"Turn on JavaScript to use the calendar.",
"Картата се зарежда от Google Maps, когато стигнеш до нея. Google получава IP адреса ти.":"The map loads from Google Maps when you reach it. Google receives your IP address.",
"Демо · Снимки: Pexels · Искаш такъв сайт?":"Demo · Photos: Pexels · Want a site like this?",
"Сутрин":"Morning",
"Следобед":"Afternoon",
"Избираш час, оставяш име и телефон, готово. Това е демо и нищо не се изпраща.":"Pick a time, leave your name and phone, done. This is a demo and nothing is sent.",
"Избираш час, оставяш име и телефон, готово. Часовете са по българско време, плащаш на място.":"Pick a time, leave your name and phone, done. Times are in Bulgarian time and you pay on site.",
"Демото пази телефона и часа само в този браузър. Отказът премахва записа. Можеш също да изчистиш данните на сайта.":"The demo keeps your phone and booking in this browser only. Cancelling removes the entry. You can also clear the site data.",
"Данните за резервацията се записват в Google Calendar на салона. Имейлът служи за покана. За промяна или изтриване се свържи със салона.":"Booking details are saved in the salon’s Google Calendar. The email is used for the invitation. To change or delete them, contact the salon.",
"днес":"today",
"утре":"tomorrow",
"понеделник":"Monday",
"вторник":"Tuesday",
"сряда":"Wednesday",
"четвъртък":"Thursday",
"петък":"Friday",
"събота":"Saturday",
"неделя":"Sunday",
"Опитай отново":"Try again",
"Към календара":"To the calendar",
"Час при {}":"Book with {}",
"Работи от {} до {}":"Open from {} to {}",
"Зареждаме свободните часове…":"Loading free times…",
"Не успяхме да заредим календара. Провери връзката си.":"We couldn’t load the calendar. Check your connection.",
"Първи свободен час: {}, {}":"First free time: {}, {}",
"Предишните 7 дни":"Previous 7 days",
"Следващите 7 дни":"Next 7 days",
"Услуга":"Service",
"Свободни часове":"Free times",
"Имейл за покана (по желание)":"Email for the invitation (optional)",
"Бележка (по желание)":"Note (optional)",
"Остави това поле празно":"Leave this field empty",
"Запази часа":"Book this time",
"Който е свободен":"Anyone free",
"Няма свободни часове. Избери друга седмица{}.":"No free times. Choose another week{}.",
"или друг човек":"or another person",
"Избери ден и час":"Choose a day and time",
"Първият свободен: {}, {}":"First free: {}, {}",
"Въведи поне две букви за име.":"Enter at least two letters for the name.",
"Провери телефонния номер.":"Check the phone number.",
"Провери имейла.":"Check the email.",
"Провери данните.":"Check the details.",
"Записваме часа…":"Booking your time…",
"Този час вече не е свободен. Избери друг.":"This time has just been taken. Choose another.",
"Вече имаш два предстоящи часа с този телефон. Откажи единия, за да запишеш нов.":"You already have two upcoming bookings with this phone. Cancel one to make a new one.",
"Не получихме потвърждение. Провери резервацията със салона, преди да опиташ пак.":"We got no confirmation. Check your booking with the salon before you try again.",
"{} при {}":"{} with {}",
"Демо ·":"Demo ·",
"Часът е запазен!":"You’re booked!",
"Добави в календара":"Add to calendar",
"Откажи часа":"Cancel booking",
"Нов час":"New booking",
"Това е демо: часът остава само в този браузър, нищо не е изпратено.":"This is a demo: the booking stays in this browser only and nothing was sent.",
"Поканата идва на имейла ти. В нея има и връзка за отказ.":"The invitation is on its way to your email. It has a cancellation link too.",
"Запази часа в календара си, там е и връзката за отказ.":"Save the booking to your calendar, the cancellation link is there too.",
"Виж резервацията си":"See your booking",
"Часът е запазен. {}, {}":"You’re booked. {}, {}",
"Да откажем ли часа?":"Cancel this booking?",
"Да, откажи часа":"Yes, cancel it",
"Часът ще се освободи веднага за някой друг.":"The time will open up for someone else right away.",
"Отказваме часа…":"Cancelling…",
"Часът е отказан.":"The booking is cancelled.",
"Невалидна връзка или вече отказан час.":"The link is invalid or the booking is already cancelled.",
"Не успяхме да потвърдим отказа.":"We couldn’t confirm the cancellation.",
"Пн":"Mon",
"Вт":"Tue",
"Ср":"Wed",
"Чт":"Thu",
"Пт":"Fri",
"Сб":"Sat",
"Нд":"Sun",
"Посещение":"Visit",
"Линията":"The line",
"Преди да дойдеш":"Before you come",
"Пиши ни":"Write to us",
"{} · {} мин · {}":"{} · {} min · {}",
"· днес":"· today",
"Почивен ден":"Day off",
"Фина линия, блекуърк и традиционал от трима татуисти в Капана. Запиши безплатна 30-минутна консултация с избрания татуист за минута.":"Fine line, blackwork and traditional by three tattoo artists in Kapana. Book a free 30-minute consultation with the artist you choose in a minute.",
"Божур: тату студио в Капана, Пловдив":"Bozhur: tattoo studio in Kapana, Plovdiv",
"Избери татуист и запиши безплатна консултация за минута.":"Choose an artist and book a free consultation in a minute.",
"Божур, начало":"Bozhur, home",
"Чиста ръка на облегалката в студиото, преди татуирането":"A clean arm on the armrest in the studio, before the tattoo",
"Студиото: стена с рисунки, тъмен под и много растения":"The studio: a wall of drawings, a dark floor and lots of plants",
"Татуист показва скица на таблет на клиент":"A tattoo artist showing a client a sketch on a tablet",
"Ръце рисуват цветя в червено и черно върху малки листове":"Hands drawing red and black flowers on small sheets",
"Ръце в черни ръкавици слагат шаблон върху кожата":"Hands in black gloves placing a stencil on the skin",
"Машинка изписва тънко червено цвете на рамото":"The machine draws a fine red flower on a shoulder",
"Ножица изрязва шаблон от трансферна хартия":"Scissors cutting a stencil out of transfer paper",
"Шаблони на риби в синьо върху тънка хартия":"Blue fish stencils on thin paper",
"Слънце от тънки линии върху ръката":"A sun in fine lines on an arm",
"Черно-бели скици върху дървена маса":"Black and white sketches on a wooden table",
"Скици на череп с рози":"Skull and roses sketches",
"Скица на демонска маска":"A demon mask sketch",
"Скици на орел и змия":"Eagle and snake sketches",
"Скици на роза и листа":"Rose and leaves sketches",
"Скица на лице с шапка":"A sketch of a face with a cap",
"Скици на клонки и цветя":"Sketches of twigs and flowers",
"Грижата":"Aftercare",
"Заздравяла татуировка с тънки линии на рамото":"A healed fine line tattoo on a shoulder",
"Татуист подрежда работното място до кушетката":"A tattoo artist setting up next to the bed",
"Карта: ул. Железарска, Пловдив":"Map: Zhelezarska Street, Plovdiv",
"Божур":"Bozhur",
"Татуисти":"Artists",
"Флаш":"Flash",
"Запази консултация":"Book a consultation",
"Тату студио в Капана, Пловдив":"Tattoo studio in Kapana, Plovdiv",
"Чиста":"Clean",
"кожа.":"skin.",
"Първо":"First,",
"шаблонът.":"the stencil.",
"за цял живот.":"for life.",
"Консултацията е безплатна и трае 30 минути.":"The consultation is free and takes 30 minutes.",
"ул. Железарска, Капана":"Zhelezarska Street, Kapana",
"ул. Железарска":"Zhelezarska Street",
"Капана, Пловдив":"Kapana, Plovdiv",
"На две минути пеша от Главната.":"Two minutes’ walk from the main street.",
"Само със записан час. Така татуистът е твой, докато сте заедно.":"By appointment only. That way the artist is all yours while you’re together.",
"Татуистите":"The artists",
"Всеки води свой календар. Избери човек и виж свободните му часове.":"Each keeps their own calendar. Choose one and see their free times.",
"От идея до":"From an idea to",
"божур":"a peony",
"Четири стъпки с един и същ човек. Първата е безплатна.":"Four steps with the same person. The first is free.",
"Консултацията":"The consultation",
"Половин час в студиото. Носиш идеята, няколко снимки за пример и казваш къде ще е.":"Half an hour in the studio. You bring the idea and a few pictures, and say where it will go.",
"Следва рисунката":"Next, the drawing",
"Преди сесията":"Before the session",
"Рисунката":"The drawing",
"Татуистът я рисува за твоето тяло. Виждаш я преди сесията и я поправяме, докато легне.":"The artist draws it for your body. You see it before the session and we adjust it until it sits right.",
"Следва шаблонът":"Next, the stencil",
"В деня":"On the day",
"Шаблонът":"The stencil",
"Денят започва с шаблона върху кожата. Гледаш се в огледалото и чак тогава казваш „да“.":"The day starts with the stencil on your skin. You look in the mirror and only then say “yes”.",
"Следва линията":"Next, the line",
"След твоето „да“":"After your “yes”",
"Машината тръгва по шаблона. Почиваме, когато кажеш. Депозитът се приспада от цената.":"The machine follows the stencil. We take a break when you say so. The deposit comes off the price.",
"Точната цена чуваш на консултацията, преди да платиш каквото и да е.":"You hear the exact price at the consultation, before you pay anything.",
"Запиши консултация":"Book a consultation",
"По размер":"By size",
"До 5 см":"Up to 5 cm",
"от 60 €":"from €60",
"До 10 см":"Up to 10 cm",
"от 120 €":"from €120",
"До 15 см":"Up to 15 cm",
"от 180 €":"from €180",
"По време":"By time",
"Половин ден, до 3 часа":"Half a day, up to 3 hours",
"Цял ден, до 6 часа":"Full day, up to 6 hours",
"Покриване на стара татуировка":"Covering an old tattoo",
"от 150 €":"from €150",
"Без пари":"Free of charge",
"Консултация, 30 минути":"Consultation, 30 minutes",
"Корекция до 3 месеца":"Touch-up within 3 months",
"Депозит, приспада се":"Deposit, taken off the price",
"Флаш стена":"Flash wall",
"Готови рисунки на твърда цена. Всяка се татуира веднъж и после я сваляме.":"Ready drawings at a fixed price. Each is tattooed once, then we take it down.",
"Череп с рози":"Skull and roses",
"10 см":"10 cm",
"Маска":"Mask",
"12 см":"12 cm",
"Орел и змия":"Eagle and snake",
"14 см":"14 cm",
"Роза с листа":"Rose with leaves",
"8 см":"8 cm",
"Моряк":"Sailor",
"9 см":"9 cm",
"Взета":"Taken",
"Клонка":"Twig",
"7 см":"7 cm",
"Татуираш се за три часа. Кожата заздравява за три седмици. Носиш я":"The tattoo takes three hours. The skin heals in three weeks. You wear it",
"цял живот":"for life",
", затова първите дни ѝ посвети малко грижа.":", so give it a little care in the first days.",
"След сесията":"After the session",
"Първия ден":"The first day",
"Фолиото стои, колкото каже татуистът. После мий с хладка вода и мек сапун.":"Keep the film on for as long as the artist says. Then wash with lukewarm water and mild soap.",
"Дни 2 до 7":"Days 2 to 7",
"Тънък слой крем два пъти на ден. Ще се лющи. Не чопли.":"A thin layer of cream twice a day. It will peel. Don’t pick at it.",
"Седмици 2 до 4":"Weeks 2 to 4",
"Без басейн, море, солариум и търкане, докато кожата се успокои.":"No pool, sea, sunbed or rubbing until the skin calms down.",
"Завинаги":"Forever",
"Слънцезащитен крем отгоре, всеки път. Така линиите остават тънки.":"Sunscreen over it, every time. That keeps the lines fine.",
"Боли ли?":"Does it hurt?",
"Малко. Зависи от мястото: ребрата и глезенът болят повече от ръката. Спираме, когато поискаш.":"A little. It depends on the spot: ribs and ankles hurt more than an arm. We stop whenever you want.",
"На колко години трябва да съм?":"How old do I have to be?",
"На 18 или повече, с лична карта. Без изключения.":"18 or over, with an ID card. No exceptions.",
"Може ли да покриете стара татуировка?":"Can you cover an old tattoo?",
"Често може. Донеси я на консултацията и ще ти кажем честно какво става.":"Often, yes. Bring it to the consultation and we’ll tell you honestly what’s possible.",
"Не. Татуистът работи с един човек на ден, затова всичко е със записан час.":"No. The artist works with one person a day, so everything is by appointment.",
"Какво става с депозита, ако не дойда?":"What happens to the deposit if I don’t come?",
"Депозитът от 50 € не се връща, но можеш веднъж да преместиш часа, ако ни кажеш 3 дни по-рано.":"The €50 deposit isn’t refunded, but you can move your booking once if you tell us 3 days ahead.",
"Донеси идеята.":"Bring the idea.",
"Ние ще я нарисуваме.":"We’ll draw it.",
"ул. Железарска, Капана, Пловдив":"Zhelezarska Street, Kapana, Plovdiv",
"Вт – Пт 11:00 – 19:00 ·":"Tue – Fri 11:00 – 19:00 ·",
"Сб 11:00 – 17:00":"Sat 11:00 – 17:00",
"Татуист":"Artist",
"Консултация":"Consultation",
"Мила":"Mila",
"фина линия и цветя":"fine line and flowers",
"Стефан":"Stefan",
"блекуърк и орнамент":"blackwork and ornament",
"Владо":"Vlado",
"традиционал и цвят":"traditional and colour",
"Тънки линии с една игла, цветя и надписи, които стареят красиво.":"Single-needle fine lines, flowers and lettering that age beautifully.",
"Плътно черно, геометрия и орнаменти, рисувани по формата на тялото.":"Solid black, geometry and ornament drawn to follow the body.",
"Дебели контури и наситен цвят. Вижда се от другия край на стаята.":"Bold outlines and rich colour. You can see it from across the room.",
"при {}":"with {}",
"Тату студио в Капана, Пловдив: цени и консултация | Божур":"Tattoo studio in Kapana, Plovdiv: prices and consultation | Bozhur",
"януари":"January",
"февруари":"February",
"март":"March",
"април":"April",
"май":"May",
"юни":"Jun",
"юли":"Jul",
"август":"August",
"септември":"September",
"октомври":"October",
"ноември":"November",
"декември":"December",
"яну":"Jan",
"фев":"Feb",
"мар":"Mar",
"апр":"Apr",
"авг":"Aug",
"сеп":"Sep",
"окт":"Oct",
"ное":"Nov",
"дек":"Dec",
"пн":"Mon",
"вт":"Tue",
"ср":"Wed",
"чт":"Thu",
"пт":"Fri",
"сб":"Sat",
"нд":"Sun",
"пон":"Mon",
"вто":"Tue",
"сря":"Wed",
"чет":"Thu",
"пет":"Fri",
"съб":"Sat",
"нед":"Sun",
"{} януари":"{} January",
"{} февруари":"{} February",
"{} март":"{} March",
"{} април":"{} April",
"{} май":"{} May",
"{} юни":"{} June",
"{} юли":"{} July",
"{} август":"{} August",
"{} септември":"{} September",
"{} октомври":"{} October",
"{} ноември":"{} November",
"{} декември":"{} December",
"изчерпан":"sold out",
"{} часа и {} мин":"{} hours and {} min",
"1 час и {} мин":"1 hour and {} min",
"Махни {}":"Remove {}",
"няма часове":"no free times",
"Гръб, врат и рамене, {} мин":"Back, neck and shoulders, {} min",
"Демо":"Demo",
"Час при":"Book with",
"при":"with",
"Махни":"Remove"
};
const html = document.documentElement, q = new URLSearchParams(location.search), want = q.get('lang');
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const write = (v) => { try { localStorage.setItem(KEY, v); return true; } catch { return false; } };
if (want === 'en' || want === 'bg') write(want);
const lang = (want === 'en' || want === 'bg' ? want : read()) === 'en' ? 'en' : 'bg', en = lang === 'en';

function go() {
  const next = en ? 'bg' : 'en', u = new URL(location.href);
  if (write(next)) u.searchParams.delete('lang'); else u.searchParams.set('lang', next);
  if (u.href === location.href || (u.hash && u.pathname + u.search === location.pathname + location.search)) location.reload();
  else location.replace(u.href);
}
// върнат от паметта на браузъра изглед може да е на стария език
addEventListener('pageshow', (e) => { if (e.persisted && read() && read() !== lang) location.reload(); });

/* превод */
const CYR = /[А-Яа-яЁё]/, flat = (s) => s.replace(/[\s\u00a0\u202f]+/g, ' ').trim();
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let pats = null;
const memo = new Map();
const low = new Map(Object.keys(D).map((k) => [k.toLowerCase(), D[k]]));
const euro = (s) => s.replace(/(\d{1,3}(?:[ \u00a0\u202f]\d{3})+|\d+(?:,\d{3}(?!\d))?)(?:[.,](\d{1,2}))?[ \u00a0\u202f]*€/g, (_, a, b) => '€' + a.replace(/[ \u00a0\u202f]/g, ',') + (b ? '.' + b : '')).replace(/(\d),(\d{1,2})(?!\d)/g, '$1.$2');
function look(s, deep) {
  if (Object.hasOwn(D, s)) return D[s];
  if (!CYR.test(s)) return euro(s);
  const l = low.get(s.toLowerCase());
  if (l) return s === s.toLowerCase() && !/^(January|February|March|April|May|June|July|August|September|October|November|December|(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day|BIAB|French)\b/.test(l) && !/^[A-Z][A-Z]/.test(l) ? l[0].toLowerCase() + l.slice(1) : l[0].toUpperCase() + l.slice(1);
  pats ||= Object.keys(D).filter((k) => k.includes('{}')).sort((a, b) => b.length - a.length)
    .map((k) => [new RegExp('^' + k.split('{}').map(esc).join('(.*?)') + '$'), D[k]]);
  if (deep < 4) for (const [re, out] of pats) {
    const m = s.match(re); if (!m) continue;
    const got = m.slice(1).map((c) => (c.trim() ? c.replace(c.trim(), () => look(c.trim(), deep + 1) ?? c.trim()) : c));
    if (got.some((g) => CYR.test(g))) continue;
    let i = 0; return euro(out.replace(/\{\}/g, () => got[i++]));
  }
  // съставен текст: превежда частите между запетаи, точки и тирета
  for (const sep of [/(\. )/, /( · )/, /(: )/, /(, )/, /( [–+×/] )/, /( \()/]) {
    const p = s.split(sep); if (p.length < 3) continue;
    const got = p.map((x, i) => (i % 2 || !x ? x : look(x, deep + 1)));
    if (!got.includes(null)) return got.join('');
  }
  let m = s.match(/^(.*?)([.,:;!?)…]+)$/); if (m && m[1]) { const g = look(m[1], deep + 1); if (g !== null) return g + m[2]; }
  m = s.match(/^([\d.,:–+×%#№ €-]+)(\D.*)$/); if (m && m[2] !== s) { const g = look(m[2].trim(), deep + 1); if (g !== null) return euro(m[1]).trimEnd() + ' ' + g; }
  return null;
}
function tr(s) {
  if (!s || (!CYR.test(s) && !/€|\d,\d{1,2}(?!\d)/.test(s))) return s;
  if (memo.has(s)) return memo.get(s);
  const k = flat(s), r = look(k, 0), lead = s.match(/^\s*/)[0], tail = s.match(/\s*$/)[0];
  const out = r === null ? s : (lead && ' ') + r + (tail && ' ');
  if (memo.size > 4000) memo.clear();
  memo.set(s, out); return out;
}
const ATTR = ['alt', 'aria-label', 'placeholder', 'title', 'aria-valuetext', 'aria-roledescription', 'content', 'label', 'data-label', 'data-n'];
const SKIP = /^(SCRIPT|STYLE|NOSCRIPT)$/;
const wait = new Set();
const unfinished = (n) => { if (document.readyState !== 'loading') return false; for (let x = n; x && x !== html; x = x.parentNode) if (x.nextSibling) return false; return true; };
// останалият български текст (логото) пази българската форма на буквите
function keep(p, v) { if (CYR.test(v) && !p.closest('[lang=bg]')) { p.setAttribute('lang', 'bg'); p.dataset.bgText = 1; } }
function text(n) {
  const p = n.parentNode; if (!p || SKIP.test(p.nodeName) || p.className === 'lang-sw') return;
  if (unfinished(n)) return void wait.add(n);   // текстът още се чете от файла
  const v = n.data, at = AT.find(([s, w]) => w === flat(v) && p.matches(s)), t = at ? at[2] : tr(v); if (t === v) return keep(p, v);
  if (flat(v).toLowerCase() === NAME && p.closest('.logo,.brand,.home,.lg,.tab,.foot-logo,.wordmark')) return keep(p, v);   // логото остава същото
  if (p.nodeName === 'OPTION' && !p.hasAttribute('value')) p.setAttribute('value', flat(v));
  if (p.dataset?.bgText) { delete p.dataset.bgText; p.removeAttribute('lang'); }
  n.data = t;
}
function attrs(e) { for (const a of ATTR) { const v = e.getAttribute?.(a); if (v) { const t = tr(v); if (t !== v) e.setAttribute(a, t); } } }
function walk(n) {
  if (n.nodeType === 3) return text(n);
  if (n.nodeType !== 1 && n.nodeType !== 11) return;
  if (SKIP.test(n.nodeName)) return n.nodeType === 1 && attrs(n);
  attrs(n); if (n.nodeName === 'TEMPLATE') walk(n.content);
  for (let c = n.firstChild; c; c = c.nextSibling) walk(c);
}
if (en) {
  html.lang = 'en';
  const box = HTMLTextAreaElement.prototype, val = Object.getOwnPropertyDescriptor(box, 'value');
  Object.defineProperty(box, 'value', { ...val, set(v) { val.set.call(this, tr(String(v))); } });
  const swap = (l) => (l === undefined || /^bg/i.test(String(l)) ? 'en-GB' : l);
  for (const [C, names] of [[Date, ['toLocaleString', 'toLocaleDateString', 'toLocaleTimeString']], [Number, ['toLocaleString']]])
    for (const k of names) { const f = C.prototype[k]; C.prototype[k] = function (l, o) { return f.call(this, swap(l), o); }; }
  for (const k of ['DateTimeFormat', 'NumberFormat', 'PluralRules']) Intl[k] = new Proxy(Intl[k], { construct: (T, [l, o]) => new T(swap(l), o), apply: (T, _, [l, o]) => T(swap(l), o) });
  // изтеглените файлове (календар, таблица) също са на английски
  const B = window.Blob, cell = (s) => s.split(';').map((c) => tr(c)).join(';');
  const file = (s) => s.replace(/\r?\n[ \t]/g, '').split(/(\r?\n)/).map((l) => { if (!CYR.test(l)) return l; const w = tr(l); if (w !== l) return w; const m = l.match(/^([A-Z-]+(?:;[^:]*)?:)(.*)$/); return m ? m[1] + tr(m[2].replace(/\\([,;])/g, '$1')).replace(/([,;])/g, '\\$1') : cell(l); }).map((l) => (/^[A-Z-]+[:;]/.test(l) ? l.replace(/(.{70})(?=.)/g, '$1\r\n ') : l)).join('');
  window.Blob = new Proxy(B, { construct: (T, [parts, o]) => new T(/calendar|csv/.test(o?.type || '') ? parts.map((x) => (typeof x === 'string' ? file(x) : x)) : parts, o) });
  new MutationObserver((list) => {
    for (const m of list) {
      if (m.type === 'characterData') text(m.target);
      else if (m.type === 'attributes') { const v = m.target.getAttribute(m.attributeName); if (v) { const t = tr(v); if (t !== v) m.target.setAttribute(m.attributeName, t); } }
      else for (const n of m.addedNodes) walk(n);
    }
    if (wait.size) { const w = [...wait]; wait.clear(); w.forEach(text); }
  }).observe(document, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR });
  document.addEventListener('DOMContentLoaded', () => { wait.clear(); walk(html); });
}

/* бутонът в горната лента */
const css = document.createElement('style');
css.textContent = `:root button.lang-sw.lang-sw{all:unset;box-sizing:border-box;position:relative;flex:none;display:inline-grid;place-items:center;min-width:44px;min-height:44px;padding:0 4px;color:inherit;font:inherit;font-size:14px;font-weight:600;line-height:1;letter-spacing:.02em;text-transform:none;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
button.lang-sw.lang-sw::before{content:"";position:absolute;inset:5px 1px;border:1px solid currentColor;border-radius:99px;opacity:.38;transition:opacity .2s}
button.lang-sw.lang-sw:active{transform:scale(.96)}
button.lang-sw.lang-sw:focus-visible{outline:2px solid currentColor;outline-offset:2px;border-radius:99px}
@media (hover:hover) and (pointer:fine){button.lang-sw.lang-sw:hover::before{opacity:1}}
@media (max-width:374px){:root button.lang-sw.lang-sw{min-width:36px;padding:0}button.lang-sw.lang-sw::before{inset:6px 0}button.lang-sw.lang-sw::after{content:"";position:absolute;inset:0 -4px}}
:root button.lang-sw.lang-sw{margin-left:auto;margin-right:20px}@media (min-width:851px){.rail>nav{margin-left:auto}}`;
document.head.append(css);
function put() {
  for (const [sel, where] of ANCHORS) for (const a of document.querySelectorAll(sel)) {
    if (a.closest('header,nav')?.querySelector('.lang-sw') || (where === 'prepend' || where === 'append' ? a : a.parentNode).querySelector(':scope > .lang-sw')) continue;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'lang-sw'; b.textContent = en ? 'БГ' : 'EN'; b.lang = en ? 'bg' : 'en';
    b.setAttribute('aria-label', en ? 'Български' : 'English'); b.onclick = go;
    a[where](b);
  }
}
new MutationObserver(put).observe(document, { subtree: true, childList: true });
document.addEventListener('DOMContentLoaded', put);
})();
