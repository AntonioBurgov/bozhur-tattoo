'use strict';
/* Божур · everything except the booking calendar: hero, menu, hours, artists, phone bar. */
{
  const $ = (s) => document.querySelector(s);
  const cfg = SHOP_CONFIG;
  const DAYS = ['', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'];
  const offsetFn = BookingCore.intlOffset(cfg.tz);
  const hero = $('#top');

  ScrollHero.init(hero, HERO_FRAMES);                        // js/hero-frames.js is written by scripts/video.mjs
  ScrollHeroSteps.init(hero, { points: 3, duration: 1500 });   // one small scroll = one step of the video

  // Phone menu
  const menu = $('#menu');
  const links = $('#links');
  const toggleMenu = (show) => {
    menu.setAttribute('aria-expanded', String(show));
    links.classList.toggle('open', show);
    menu.textContent = show ? 'Затвори' : 'Меню';
  };
  const menuOpen = () => menu.getAttribute('aria-expanded') === 'true';
  menu.onclick = () => toggleMenu(!menuOpen());
  document.addEventListener('click', (e) => { if (menuOpen() && !menu.contains(e.target)) toggleMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menuOpen()) { toggleMenu(false); menu.focus(); } });

  // The week's hours, today marked (Sofia time)
  const today = BookingCore.isoWeekday(BookingCore.utcToLocal(Date.now(), offsetFn).date);
  $('#hours').innerHTML = DAYS.slice(1).map((day, i) => {
    const hours = cfg.hours[i + 1];
    const isToday = i + 1 === today;
    return `<div class="row${isToday ? ' today' : ''}"><dt>${day}${isToday ? ' · днес' : ''}</dt><dd>${hours ? hours.join(' – ') : 'Почивен ден'}</dd></div>`;
  }).join('');

  // Artists: each one opens the calendar in a window with their photo
  const ABOUT = {
    mila: 'Тънки линии с една игла, цветя и надписи, които стареят красиво.',
    stefan: 'Плътно черно, геометрия и орнаменти, рисувани по формата на тялото.',
    vlado: 'Дебели контури и наситен цвят. Вижда се от другия край на стаята.',
  };
  $('#people').innerHTML = cfg.barbers.map((b) =>
    `<a href="#booking" data-book-barber="${b.id}" aria-haspopup="dialog"><figure><img loading="lazy" src="assets/img/person-${b.id}.webp" width="800" height="898" alt="${b.name}, ${b.role}"></figure>` +
    `<h3>${b.name}</h3><p class="role">${b.role}</p><p class="about">${ABOUT[b.id] || ''}</p>` +
    `<p class="days">${b.days.map((d) => DAYS[d]).join(', ')}</p><span class="go">Свободни часове<span class="at">&nbsp;при ${b.name}</span> <i class="arr"></i></span></a>`).join('');

  // Header: see-through over the video, solid on the page. Phone bar: between the hero and the calendar.
  const header = $('header');
  const booking = $('#booking');
  const dock = $('.dock');
  function onScroll() {
    const heroEnd = hero.getBoundingClientRect().bottom;
    header.classList.toggle('solid', heroEnd <= header.offsetHeight);
    dock.classList.toggle('visible', heroEnd < 0 && booking.getBoundingClientRect().top > innerHeight * 0.7);
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll, { passive: true });
  onScroll();

  // The header slides away while you scroll down and comes back when you scroll up (as on elunex);
  // it stays while its menu is open or something in it has the keyboard focus
  let lastY = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    if (Math.abs(y - lastY) < 6) return;
    const busy = document.body.classList.contains('menu-open') || header.querySelector('.open, [aria-expanded="true"]') || header.querySelector(':focus-visible');
    header.classList.toggle('away', y > lastY && y > 160 && !busy);
    lastY = y;
  }, { passive: true });
  header.addEventListener('focusin', () => header.classList.remove('away'));

  // The menu marks the section on screen
  const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
    const a = links.querySelector(`a[href="#${e.target.id}"]`);
    if (e.isIntersecting) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  }), { rootMargin: '-45% 0px -54%' });
  links.querySelectorAll('a').forEach((a) => spy.observe($(a.getAttribute('href'))));

  BookingUI.mount();
}
