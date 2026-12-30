'use strict';

const games = new Map([
  ['tomorrow-is-something', 'Tomorrow Is Something'],
  ['last-stand', 'Last Stand'],
  ['the-dead-keep-coming', 'The Dead Keep Coming']
]);
const slug = new URLSearchParams(location.search).get('game');
const title = games.get(slug);
const stage = document.querySelector('#stage');
const frame = document.querySelector('#game');
const message = document.querySelector('#message');
const retry = document.querySelector('#retry');
const fullscreen = document.querySelector('#full');
const quality = document.querySelector('#quality');
const qualityKey = 'thienha-quality-' + slug;
const unity = slug !== 'tomorrow-is-something';
const widths = { smooth: 960, balanced: 1280, native: Infinity };
const english = new URLSearchParams(location.search).get('lang') !== 'vi';
if (!english) {
  document.title = 'Game · Nguyễn Thiên Hà';
  document.documentElement.lang = 'vi';
  document.querySelectorAll('[data-vi]').forEach(node => node.textContent = node.dataset.vi);
  document.querySelector('#back').href = '../index.html?lang=vi#projects';
}
const text = (vi, en) => english ? en : vi;
fullscreen.setAttribute('aria-label', fullscreen.textContent.trim());
document.querySelector('#back').setAttribute('aria-label', text('Về mục dự án', 'Back to projects'));
retry.onclick = () => location.reload();

// Reduce the embedded viewport before Unity sizes its drawing buffer. Scale the
// frame as a whole so the browser maps clicks and touches to the same viewport.
function fitGame() {
  const w = stage.clientWidth;
  const h = stage.clientHeight;
  if (!w || !h) return;
  const dpr = window.devicePixelRatio || 1;
  const limit = widths[quality.value] / dpr;
  const target = Math.min(w, h * 16 / 9);
  // HTML5 uses a desktop layout and pauses when the device is upright.
  const landscape = w >= h;
  const maxWidth = Math.max(480, limit);
  if (!landscape || target <= maxWidth) {
    frame.style.cssText = '';
    return;
  }
  const width = Math.floor(maxWidth / 16) * 16;
  const scale = target / width;
  const frameWidth = unity ? width : Math.round(w / scale);
  const frameHeight = unity ? width * 9 / 16 : Math.round(h / scale);
  frame.style.width = frameWidth + 'px';
  frame.style.height = frameHeight + 'px';
  frame.style.left = (w - frameWidth * scale) / 2 + 'px';
  frame.style.top = (h - frameHeight * scale) / 2 + 'px';
  frame.style.transform = 'scale(' + scale + ')';
}

function setupQuality() {
  // Prioritize frame rate in the 3D games and keep the documents legible in HTML5.
  quality.value = unity ? 'smooth' : 'balanced';
  try {
    const saved = localStorage.getItem(qualityKey);
    if (Object.hasOwn(widths, saved)) quality.value = saved;
  } catch {}
  quality.hidden = false;
  quality.addEventListener('change', () => {
    try { localStorage.setItem(qualityKey, quality.value); } catch {}
    fitGame();
    frame.contentWindow.focus();
  });
  fitGame();
  new ResizeObserver(fitGame).observe(stage);
  window.addEventListener('resize', fitGame);
}

function showError(problem) {
  quality.hidden = true;
  frame.hidden = fullscreen.hidden = true;
  message.hidden = retry.hidden = false;
  message.querySelector('p').textContent = problem;
}

function localPreview() {
  // The builds use fetch, which browsers block when opened from file://.
  const local = 'http://127.0.0.1:8743/';
  const probe = new Image();
  probe.onload = () => location.replace(local + 'game/play.html?game=' + slug + (english ? '' : '&lang=vi'));
  probe.onerror = () => showError(text(
    'Để chơi trên máy tính, hãy chạy Mo-Portfolio.cmd trong thư mục Web rồi bấm Thử lại. Trình duyệt cần tải game qua HTTP.',
    'Run Mo-Portfolio.cmd in the portfolio folder, then select Try again. These games require an HTTP server.'
  ));
  probe.src = local + 'assets/gamepad.svg';
}

function launch() {
  frame.title = title;
  setupQuality();
  frame.addEventListener('load', () => {
    const doc = frame.contentDocument;
    if (!doc?.querySelector(unity ? '#unity-canvas' : '#gameFrame')) {
      showError(text('Không tải được bản game. Hãy kiểm tra đường dẫn và thử lại.', 'Game files could not be loaded. Check the link and try again.'));
      return;
    }
    if (unity) {
      // Keep the exported builds intact. Only resize their embedded viewport.
      const fit = doc.createElement('style');
      fit.textContent = `
        html, body { background:#03040a; margin:0; overflow:hidden; width:100%; height:100% }
        #unity-container.unity-desktop, #unity-container.unity-mobile {
          width:min(100vw, 177.77778vh); height:min(100vh, 56.25vw);
          left:50%; top:50%; transform:translate(-50%,-50%)
        }
        #unity-canvas { display:block; width:100% !important; height:100% !important }
        #unity-footer { display:none }
        #unity-warning { color:#101010; z-index:1 }
      `;
      doc.head.append(fit);
    }
    message.hidden = true;
    frame.hidden = false;
    fullscreen.hidden = !(stage.requestFullscreen || stage.webkitRequestFullscreen);
    frame.contentWindow.focus();
  }, {once:true});
  frame.src = './' + slug + '/index.html';
}

fullscreen.onclick = async () => {
  try {
    if (stage.requestFullscreen) await stage.requestFullscreen();
    else await stage.webkitRequestFullscreen();
    frame.contentWindow.focus();
  } catch {
    // If fullscreen is blocked by the browser, leave the game running.
    fullscreen.hidden = true;
  }
};
if (!title) {
  showError(text('Không tìm thấy game. Hãy quay lại mục Dự án.', 'Game not found. Return to the portfolio.'));
  retry.hidden = true;
} else {
  document.title = title + ' · ' + (english ? 'Thien Ha Nguyen' : 'Nguyễn Thiên Hà');
  document.querySelector('#title').textContent = title;
  if (location.protocol === 'file:') localPreview();
  else launch();
}
