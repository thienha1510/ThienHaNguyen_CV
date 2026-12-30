'use strict';

const find = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const about = find('#about');
const gallery = find('#gallery');
const menu = find('#nav');
const hamburger = find('#hamburger');
// Chrome opens local PDF files in its viewer. Keep the portfolio open beside it.
if (location.protocol === 'file:') {
  const cv = find('.download');
  cv.removeAttribute('download');
  cv.target = '_blank';
  cv.rel = 'noopener';
  cv.querySelector('span').textContent = 'View CV';
  cv.querySelector('span').dataset.vi = 'Xem CV';
  cv.querySelector('use').setAttribute('href', '#external');
}
const translations = all('[data-vi]').map(node => ({ node, en: node.textContent, vi: node.dataset.vi }));
let lang = 'en';
const sceneToggle = find('#theme');
function syncThemeButton() {
  const day = document.documentElement.dataset.scene === 'day';
  sceneToggle.title = lang === 'vi'
    ? (day ? 'Chuyển sang ban đêm' : 'Chuyển sang ban ngày')
    : (day ? 'Switch to night mode' : 'Switch to day mode');
  sceneToggle.setAttribute('aria-label', sceneToggle.title);
  sceneToggle.querySelector('use').setAttribute('href', day ? '#moon' : '#sun');
  find('meta[name="theme-color"]').content = day ? '#f5f7ff' : '#060c1b';
}
function changeScene() {
  const root = document.documentElement;
  root.dataset.scene = root.dataset.scene === 'day' ? 'night' : 'day';
  try { localStorage.setItem('portfolio-scene', root.dataset.scene); } catch {}
  syncThemeButton();
}
sceneToggle.addEventListener('click', () => {
  const root = document.documentElement;
  if (!document.startViewTransition || root.classList.contains('no-motion')) {
    changeScene();
    return;
  }
  const bounds = sceneToggle.getBoundingClientRect();
  root.style.setProperty('--scene-x', (bounds.left + bounds.width / 2) + 'px');
  root.style.setProperty('--scene-y', (bounds.top + bounds.height / 2) + 'px');
  document.startViewTransition(changeScene);
});

function toggleMenu(open) {
  menu.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open);
  hamburger.querySelector('use').setAttribute('href', open ? '#close' : '#menu');
}

find('#about-open').addEventListener('click', () => about.showModal());
about.querySelector('a').addEventListener('click', () => about.close());
all('dialog').forEach(dialog => dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const { left, top, right, bottom } = dialog.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
}));

// Keep the chosen layout on return from a demo in this tab.
const demos = find('#demos');
const layouts = all('[data-view]');
const roleButtons = all('.role-toggle');
function setView(view) {
  const compact = view === 'list';
  demos.classList.toggle('compact', compact);
  layouts.forEach(button => button.setAttribute('aria-pressed', button.dataset.view === view));
}
try { if (sessionStorage.getItem('project-view') === 'list') setView('list'); } catch {}
layouts.forEach(button => button.addEventListener('click', () => {
  setView(button.dataset.view);
  try { sessionStorage.setItem('project-view', button.dataset.view); } catch {}
}));
roleButtons.forEach(button => button.addEventListener('click', () => {
  const details = document.getElementById(button.getAttribute('aria-controls'));
  details.hidden = !details.hidden;
  if (!details.hidden && !document.documentElement.classList.contains('no-motion')) {
    details.animate([{opacity:0, transform:'translateY(-6px)'}, {opacity:1, transform:'none'}],
      {duration:230, easing:'ease-out'});
  }
  button.setAttribute('aria-expanded', !details.hidden);
}));

// Fetch the three stills only when a gallery opens. The game loads on its own page.
const strip = find('#filmstrip');
const scenes = {
  'tomorrow-is-something': [
    ['Stamping a verified work permit', 'Đóng dấu giấy phép lao động đã xác minh'],
    ['Receiving the first file of the shift', 'Nhận hồ sơ đầu tiên trong ca trực'],
    ['Checking a lab report against the registry', 'Đối chiếu báo cáo thí nghiệm với sổ gốc']
  ],
  'last-stand': [
    ['Shelter management in daylight', 'Quản lý nơi trú ẩn ban ngày'],
    ['Choosing how to respond to a radio call', 'Chọn cách phản hồi cuộc gọi bộ đàm'],
    ['The shelter at night', 'Nơi trú ẩn ban đêm']
  ],
  'the-dead-keep-coming': [
    ['Holding the barricade against a wave of zombies', 'Phòng thủ trước đợt tấn công của zombie'],
    ['Campaign map at the operations base', 'Bản đồ chiến dịch tại căn cứ'],
    ['Boss battle at Crashwood', 'Trận đánh trùm ở Crashwood']
  ]
};
let project;
let slide = 0;
function buildStrip() {
  const buttons = scenes[project].map((names, i) => {
    const button = document.createElement('button');
    const thumb = new Image();
    thumb.alt = names[lang === 'vi' ? 1 : 0];
    thumb.src = 'assets/games/' + project + '-' + (i + 1) + '.webp';
    button.append(thumb);
    button.addEventListener('click', () => showSlide(i));
    return button;
  });
  strip.replaceChildren(...buttons);
}
function showSlide(index) {
  const images = scenes[project];
  const slideBefore = slide;
  slide = (index + images.length) % images.length;
  const image = find('#shot');
  const thumb = strip.children[slide].firstElementChild;
  if (gallery.open && image.src !== thumb.src && !document.documentElement.classList.contains('no-motion')) {
    const direction = index < slideBefore ? -1 : 1;
    image.getAnimations().forEach(animation => animation.cancel());
    image.animate([
      {opacity: .55, transform: 'translateX(' + direction * 14 + 'px)'},
      {opacity: 1, transform: 'translateX(0)'}
    ], {duration: 240, easing: 'ease-out'});
  }
  gallery.style.setProperty('--frame', slide);
  image.src = thumb.src;
  image.alt = thumb.alt;
  find('#caption').textContent = thumb.alt;
  [...strip.children].forEach((button, i) => button.setAttribute('aria-pressed', i === slide));
  find('#count').textContent = (slide + 1) + ' / ' + images.length;
}
all('.preview, .inspect').forEach(button => button.addEventListener('click', event => {
  const card = button.closest('.card');
  const heading = card.querySelector('h3');
  project = heading.id;
  find('#gallery-title').textContent = heading.textContent;
  // Both the handheld and the project cards open this same localized preview.
  find('#gallery-facts .stage span').textContent = card.querySelector('.in-progress').textContent;
  for (const field of ['maker', 'ai']) {
    find('#gallery-facts .' + field + ' span').textContent = card.querySelector('.' + field + ' span').textContent;
  }
  find('#gallery-play').href = card.querySelector('.play-now').href;
  buildStrip();
  const current = card.querySelector('.preview').dataset.shot;
  showSlide(current && (event.isTrusted || button.matches('.preview')) ? Number(current) : 0);
  gallery.showModal();
  gallery.scrollTop = 0;
}));
find('#gallery-play').addEventListener('click', () => gallery.close());
find('#prev').addEventListener('click', () => showSlide(slide - 1));
find('#next-shot').addEventListener('click', () => showSlide(slide + 1));
gallery.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showSlide(slide - 1);
  if (event.key === 'ArrowRight') showSlide(slide + 1);
});
let swipeStart;
gallery.addEventListener('touchstart', event => {
  swipeStart = event.touches.length === 1 ? event.touches[0].clientX : null;
}, {passive:true});
gallery.addEventListener('touchend', event => {
  if (swipeStart == null) return;
  const offset = event.changedTouches[0].clientX - swipeStart;
  if (Math.abs(offset) > 55) showSlide(slide + (offset < 0 ? 1 : -1));
  swipeStart = null;
});

hamburger.addEventListener('click', () => {
  toggleMenu(!menu.classList.contains('open'));
  if (menu.classList.contains('open')) menu.querySelector('a').focus({ preventScroll: true });
});
document.addEventListener('click', event => {
  if (menu.classList.contains('open') && !event.target.closest('#hamburger')) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (menu.classList.contains('open')) {
    toggleMenu(false);
    hamburger.focus();
  }
});
document.addEventListener('focusin', event => {
  if (menu.classList.contains('open') && !event.target.closest('#nav, #hamburger')) toggleMenu(false);
});
matchMedia('(min-width: 1061px)').addEventListener('change', () => toggleMenu(false));

function setLanguage(next) {
  lang = next === 'vi' ? 'vi' : 'en';
  document.documentElement.lang = lang;
  syncThemeButton();
  translations.forEach(item => { item.node.textContent = item[lang]; });
  find('.portrait-orbit img').alt = find('h1').textContent;
  find('meta[name="description"]').content = lang === 'vi'
    ? 'Nguyễn Thiên Hà, lập trình viên game tại VNGGames. Chơi thử game trên web và xem các dự án Unity, Cocos, game di động và mini game TikTok của mình.'
    : 'Thien Ha Nguyen, Game Developer at VNGGames. Play my browser games and explore my work with Unity, Cocos, mobile games and TikTok mini games.';
  all('[data-lang]').forEach(button => button.setAttribute('aria-pressed', button.dataset.lang === lang));
  find('.download').setAttribute('aria-label', find('.download span').textContent);
  all('dialog form button').forEach(button => button.setAttribute('aria-label', lang === 'en' ? 'Close' : 'Đóng'));
  find('#prev').setAttribute('aria-label', lang === 'en' ? 'Previous screenshot' : 'Ảnh trước');
  find('#next-shot').setAttribute('aria-label', lang === 'en' ? 'Next screenshot' : 'Ảnh sau');
  find('#cat').setAttribute('aria-label', lang === 'vi' ? 'Vuốt ve mèo' : 'Pet the cat');
  find('.layout').setAttribute('aria-label', lang === 'vi' ? 'Kiểu hiển thị dự án' : 'Project view');
  layouts.forEach((button, i) => {
    button.title = (lang === 'vi' ? ['Dạng lưới', 'Dạng danh sách'] : ['Grid view', 'List view'])[i];
    button.setAttribute('aria-label', button.title);
  });
  roleButtons.forEach(button => {
    const title = button.closest('article').querySelector('h3').textContent;
    const action = lang === 'vi' ? 'Vai trò và công việc' : 'Role and responsibilities';
    button.title = action;
    button.setAttribute('aria-label', [button.textContent.trim().replace(/\s+/g, ' '), action, title].join(' · '));
  });
  const copy = find('#copy');
  copy.title = lang === 'en' ? 'Copy email' : 'Sao chép email';
  copy.setAttribute('aria-label', copy.title);
  all('.play-now').forEach(link => {
    const url = new URL(link.href);
    if (lang === 'vi') url.searchParams.set('lang', 'vi');
    else url.searchParams.delete('lang');
    link.href = url.href;
  });
  refreshDevice();
  updateNavigation();
}

all('[data-lang]').forEach(button => button.addEventListener('click', () => {
  setLanguage(button.dataset.lang);
  const url = new URL(location.href);
  if (lang === 'vi') url.searchParams.set('lang', 'vi');
  else url.searchParams.delete('lang');
  // File previews may disallow replaceState. The visible switch still works.
  try { history.replaceState(history.state, '', url); } catch {}
}));

const navigation = all('nav a').map(link => ({ link, section: find(link.hash) }));
const bar = find('.topbar');
const progress = find('.progress');
function updateNavigation() {
  const threshold = bar.offsetHeight + 85;
  const distance = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  progress.style.transform = 'scaleX(' + Math.min(1, Math.max(0, scrollY / distance)) + ')';
  bar.classList.toggle('pinned', scrollY > 16);
  const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const active = atEnd
    ? navigation.at(location.hash === '#education' ? -2 : -1)
    : navigation.filter(item => item.section.getBoundingClientRect().top <= threshold).at(-1);
  navigation.forEach(item => {
    if (item === active && !item.link.hasAttribute('aria-current')) item.link.setAttribute('aria-current', 'location');
    if (item !== active) item.link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
window.addEventListener('hashchange', updateNavigation);
// The handheld selects an existing project. Opening a preview never boots a game.
const studio = find('.studio');
const screenButton = find('.display');
const cat = find('#cat');
const selector = find('.console');
const games = all('#demos article');
// Keep the handheld in sync with the three real cards and their localized previews.
const tray = find('.titles');
const cartridges = games.map((card, i) => {
  const button = document.createElement('button');
  button.className = 'cartridge';
  button.type = 'button';
  const img = card.querySelector('img').cloneNode(false);
  button.append(img);
  button.addEventListener('click', () => {
    if (selected === i + 1) return operate('open');
    selected = i + 1;
    refreshDevice();
  });
  tray.append(button);
  return button;
});
let selected = 0;
let petTimer;
new IntersectionObserver(([entry]) => {
  studio.classList.toggle('paused', !entry.isIntersecting);
  find('.city').classList.toggle('paused', !entry.isIntersecting);
}).observe(studio);
function refreshDevice() {
  const vi = lang === 'vi';
  const card = games[selected - 1];
  const name = card?.querySelector('h3').textContent;
  const labels = {
    prev: vi ? 'Màn hình trước' : 'Previous screen',
    next: vi ? 'Màn hình tiếp theo' : 'Next screen',
    open: card ? (vi ? 'Xem ảnh ' : 'Preview ') + name : (vi ? 'Chọn game' : 'Browse games'),
    home: vi ? 'Về màn hình chính' : 'Home screen'
  };
  selector.setAttribute('aria-label', vi ? 'Máy chọn game' : 'Game selector');
  all('[data-device]').forEach(button => {
    button.title = labels[button.dataset.device];
    const label = button === screenButton ? (card ? '' : 'PRESS START') : button.textContent.trim();
    button.setAttribute('aria-label', label && label !== button.title ? label + ' · ' + button.title : button.title);
  });
  tray.setAttribute('aria-label', vi ? 'Chọn game' : 'Select game');
  cartridges.forEach((button, i) => {
    const active = selected === i + 1;
    button.setAttribute('aria-pressed', active);
    const prefix = active ? (vi ? 'Xem ảnh' : 'Preview') : (vi ? 'Chọn' : 'Select');
    button.title = prefix + ' · ' + games[i].querySelector('h3').textContent;
    button.setAttribute('aria-label', button.title);
  });
  const quickPlay = find('.quick-play');
  quickPlay.hidden = !card;
  find('.screen-name').hidden = !!card;
  if (card) {
    quickPlay.href = card.querySelector('.play-now').href;
    quickPlay.setAttribute('aria-label', quickPlay.textContent.trim() + ' · ' + name);
  }
  find('.start-label').hidden = !!card;
  find('.game-label').hidden = !card;
  cat.hidden = !!card;
  const nextGame = card?.querySelector('h3').id || '';
  const changed = nextGame !== (screenButton.dataset.game || '');
  screenButton.dataset.game = nextGame;
  screenButton.classList.toggle('selected', !!card);
  screenButton.style.backgroundImage = card ? 'url("' + card.querySelector('img').src + '")' : '';
  find('.game-label strong').textContent = name || '';
  if (changed && !document.documentElement.classList.contains('no-motion') && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    screenButton.getAnimations().forEach(fx => fx.cancel());
    screenButton.animate([
      { opacity: .38, filter: 'brightness(1.65)' },
      { opacity: 1, filter: 'brightness(1)' }
    ], { duration: 280, easing: 'ease-out' });
  }
}
function operate(action) {
  if (action === 'open' && selected) {
    games[selected - 1].querySelector('.inspect').click();
    return;
  }
  const moveFocus = document.activeElement.matches('.screen-name, .quick-play');
  const size = games.length + 1;
  selected = action === 'home' ? 0 : (selected + (action === 'prev' ? -1 : 1) + size) % size;
  refreshDevice();
  if (moveFocus) find(selected ? '.quick-play' : '.screen-name').focus({preventScroll:true});
}
studio.addEventListener('click', event => {
  const button = event.target.closest('[data-device]');
  if (button) operate(button.dataset.device);
});
studio.addEventListener('keydown', event => {
  const action = { ArrowLeft: 'prev', ArrowRight: 'next', Home: 'home' }[event.key];
  if (action) {
    event.preventDefault();
    if (event.target === cat) screenButton.focus({preventScroll:true});
    operate(action);
    if (event.target.closest('.cartridge')) {
      (cartridges[selected - 1] || screenButton).focus({preventScroll:true});
    }
  }
});
// A short horizontal swipe turns the device into a game selector on touchscreens.
let startTouch;
screenButton.addEventListener('touchstart', e => {
  startTouch = e.touches.length === 1 ? e.touches[0] : null;
}, { passive:true });
screenButton.addEventListener('touchend', e => {
  if (!startTouch) return;
  const dx = e.changedTouches[0].clientX - startTouch.clientX;
  const dy = e.changedTouches[0].clientY - startTouch.clientY;
  startTouch = null;
  if (Math.abs(dx) < 35 || Math.abs(dx) < Math.abs(dy) * 1.6) return;
  if (e.cancelable) e.preventDefault();
  operate(dx < 0 ? 'next' : 'prev');
}, { passive:false });
screenButton.addEventListener('touchcancel', () => { startTouch = null; });
cat.addEventListener('click', () => {
  clearTimeout(petTimer);
  cat.classList.add('happy');
  petTimer = setTimeout(() => cat.classList.remove('happy'), 1300);
});
setLanguage(new URLSearchParams(location.search).get('lang'));

new ResizeObserver(updateNavigation).observe(document.body);
let copyTimer;
find('#copy').addEventListener('click', async event => {
  const icon = event.currentTarget.querySelector('use');
  const status = find('[role="status"]');
  const email = find('.details a');
  clearTimeout(copyTimer);
  try {
    await navigator.clipboard.writeText(email.textContent);
    icon.setAttribute('href', '#check');
    status.textContent = lang === 'vi' ? 'Đã sao chép' : 'Copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(email);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = lang === 'vi' ? 'Chọn Sao chép để lưu email' : 'Select Copy to save the address';
  }
  copyTimer = setTimeout(() => {
    icon.setAttribute('href', '#copy-icon');
    status.textContent = '';
  }, 2400);
});

// Small pixel sprites share a palette with the landscape.
const sprites = {
  star: [
    '......x......',
    '.....xxx.....',
    '.....xxx.....',
    '....xxxxx....',
    'xxxxxxxxxxxxx',
    '.xxxxxxxxxxx.',
    '..xxxxxxxxx..',
    '...xxxxxxx...',
    '...xxxxxxx...',
    '..xxxx.xxxx..',
    '..xx.....xx..',
    '..x.......x..'
  ],
  alien: [
    '..x.......x..',
    '...x.....x...',
    '..xxxxxxxxx..',
    '.xxxxxxxxxxx.',
    'xxx..xxx..xxx',
    'xxxxxxxxxxxxx',
    'x.xxxxxxxxx.x',
    'x.x.......x.x',
    '...xx...xx...'
  ],
  case: [
    '....xxxxx....',
    '...xx...xx...',
    '.xxxxxxxxxxx.',
    'xxxxxxxxxxxxx',
    'xxxxxxxxxxxxx',
    '.....xxx.....',
    'xxxxx...xxxxx',
    'xxxxxxxxxxxxx',
    '.xxxxxxxxxxx.'
  ],
  bolt: [
    '......xxxx..',
    '.....xxxx...',
    '....xxxx....',
    '...xxxx.....',
    '..xxxxxxxxx.',
    '.xxxxxxxxx..',
    '.....xxxx...',
    '....xxxx....',
    '...xxx......',
    '..xx........',
    '.x..........'
  ],
  cap: [
    '.....xxx.....',
    '...xxxxxxx...',
    '.xxxxxxxxxxx.',
    'xxxxxxxxxxxxx',
    '..xxxxxxxx..x',
    '..x..xxx.x..x',
    '..xxx...xx..x',
    '..xxxxxxxx.xx',
    '....xxxx.....'
  ]
};

all('.pixel').forEach(container => {
  const rows = sprites[container.dataset.icon];
  const squares = rows.flatMap((row, y) => [...row].map((cell, x) =>
    cell === 'x' ? 'M' + x + ' ' + y + 'h1v1h-1z' : ''
  )).join('');
  container.innerHTML = '<svg aria-hidden="true" viewBox="0 0 ' + rows[0].length + ' ' + rows.length + '"><path fill="currentColor" d="' + squares + '"/></svg>';
});
