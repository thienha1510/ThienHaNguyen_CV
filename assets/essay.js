'use strict';

const root = document.documentElement;
const theme = document.querySelector('#theme');
const art = document.querySelector('.art img');
const altEn = art.alt;
const back = document.querySelector('.back');
const languages = document.querySelectorAll('[data-lang]');
const translations = [...document.querySelectorAll('[data-vi]')].map(node => ({
  node, en: node.textContent, vi: node.dataset.vi
}));

function updateTheme() {
  const day = root.dataset.scene === 'day';
  theme.title = root.lang === 'vi'
    ? (day ? 'Chuyển sang ban đêm' : 'Chuyển sang ban ngày')
    : (day ? 'Switch to night mode' : 'Switch to day mode');
  theme.setAttribute('aria-label', theme.title);
  theme.querySelector('use').setAttribute('href', day ? '#moon' : '#sun');
  document.querySelector('meta[name="theme-color"]').content = day ? '#f5f7ff' : '#060c1b';
}

theme.addEventListener('click', () => {
  root.dataset.scene = root.dataset.scene === 'day' ? 'night' : 'day';
  try { localStorage.setItem('portfolio-scene', root.dataset.scene); } catch {}
  updateTheme();
});

function setLanguage(lang) {
  const vi = lang === 'vi';
  root.lang = vi ? 'vi' : 'en';
  translations.forEach(item => { item.node.textContent = item[root.lang]; });
  languages.forEach(button => button.setAttribute('aria-pressed', button.dataset.lang === root.lang));
  art.alt = vi ? 'Mèo máy nhỏ có bút chì sau tai và gôm hồng ở chót đuôi, đang hình dung một hòn đảo lơ lửng trên tờ giấy A4 vẽ một màn chơi và tên lửa giữa TP.HCM.' : altEn;
  back.setAttribute('aria-label', vi ? 'Quay về hồ sơ' : 'Back to portfolio');
  back.href = document.querySelector('.brand').href = vi ? 'index.html?lang=vi' : 'index.html';
  updateTheme();
}

languages.forEach(button => button.addEventListener('click', () => {
  setLanguage(button.dataset.lang);
  const url = new URL(location.href);
  if (root.lang === 'vi') url.searchParams.set('lang', 'vi');
  else url.searchParams.delete('lang');
  history.replaceState(null, '', url);
}));
setLanguage(new URLSearchParams(location.search).get('lang'));
