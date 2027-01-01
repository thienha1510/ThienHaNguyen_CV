'use strict';

(() => {
  const root = document.documentElement;
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover:hover) and (pointer:fine)');
  const button = document.querySelector('#motion');
  let enabled;
  let paused = false;
  try { paused = localStorage.getItem('portfolio-motion') === 'off'; } catch {}

  function motionSettings() {
    enabled = !paused && !preference.matches;
    root.classList.toggle('no-motion', !enabled);
    button.setAttribute('aria-pressed', enabled);
    button.querySelector('use').setAttribute('href', enabled ? '#pause-fx' : '#play');
    button.disabled = preference.matches;
    const vi = root.lang === 'vi';
    button.title = preference.matches
      ? (vi ? 'Đã giảm chuyển động theo cài đặt của thiết bị' : 'Reduced motion is on in your device settings')
      : (enabled ? (vi ? 'Tắt hiệu ứng' : 'Pause motion') : (vi ? 'Bật hiệu ứng' : 'Enable motion'));
    if (!enabled) document.querySelectorAll('.ready').forEach(el => el.classList.remove('ready'));
    requestRail();
  }
  button.addEventListener('click', () => {
    paused = !paused;
    try { localStorage.setItem('portfolio-motion', paused ? 'off' : 'on'); } catch {}
    motionSettings();
  });
  preference.addEventListener('change', motionSettings);
  new MutationObserver(motionSettings).observe(root, {attributes:true, attributeFilter:['lang']});

  // The line stops at the last job, even when a translation wraps differently.
  const rail = document.querySelector('#experience .timeline');
  const lastJob = rail.lastElementChild;
  const entries = [...rail.querySelectorAll('details')];
  const expand = document.querySelector('.job-toggle');
  const allOpen = () => entries.every(job => job.open);
  function updateJobs() {
    expand.setAttribute('aria-expanded', allOpen());
    requestRail();
  }
  entries.forEach(job => job.addEventListener('toggle', updateJobs));
  expand.addEventListener('click', () => {
    const open = !allOpen();
    entries.forEach(job => { job.open = open; });
    updateJobs();
  });
  expand.hidden = false;
  const beacon = document.createElement('i');
  beacon.className = 'navigator';
  beacon.setAttribute('aria-hidden', 'true');
  rail.append(beacon);
  let railVisible = false;
  let frame = 0;
  function drawRail() {
    frame = 0;
    const box = rail.getBoundingClientRect();
    const center = job => job.offsetTop + job.querySelector('summary').offsetHeight / 2;
    const start = center(rail.firstElementChild);
    const end = center(lastJob);
    const length = Math.max(1, end - start);
    const progress = Math.max(0, Math.min(1, (innerHeight * .65 - box.top - start) / length));
    rail.style.setProperty('--start', start + 'px');
    rail.style.setProperty('--end', (box.height - end) + 'px');
    rail.style.setProperty('--draw', enabled ? progress : 1);
    beacon.hidden = !enabled || progress <= .015 || progress >= .985;
    beacon.style.transform = 'translateY(' + progress * length + 'px)';
  }
  function requestRail() {
    if (!frame) frame = requestAnimationFrame(drawRail);
  }
  motionSettings();
  new ResizeObserver(requestRail).observe(rail);
  const nodeSizes = new ResizeObserver(changes => {
    for (const {target} of changes) {
      target.closest('article').style.setProperty('--node', target.offsetHeight / 2 + 'px');
    }
    requestRail();
  });
  entries.forEach(job => nodeSizes.observe(job.querySelector('summary')));
  window.addEventListener('scroll', () => {
    if (railVisible && enabled) requestRail();
  }, {passive:true});
  window.addEventListener('resize', requestRail);

  const groups = document.querySelectorAll('.section-head, .career-heading, .timeline, .hologram, .contact, .horizon, .insignia, .cards, .credentials');
  const visibility = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      target.classList.toggle('idle', !isIntersecting);
      if (target === rail) {
        railVisible = isIntersecting;
        if (railVisible) requestRail();
      }
    }
  }, {rootMargin:'45px'});
  groups.forEach(el => visibility.observe(el));

  // Reveal once. Don't delay link targets or hide content if JavaScript is unavailable.
  const entrance = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      entrance.unobserve(target);
      if (!enabled || target.getBoundingClientRect().top < 0) continue;
      const siblings = [...target.parentElement.children];
      const stagger = target.matches('.cards:not(.compact) article, .skills-grid article, .credentials article');
      const delay = stagger && innerWidth > 760 ? siblings.indexOf(target) * 85 : 0;
      target.style.setProperty('--lag', delay + 'ms');
      target.classList.add('entering');
      setTimeout(() => target.classList.remove('entering'), 1650);
    }
  });
  document.querySelectorAll('.section-head, .career-heading, .card, .graduation, .timeline article, .skills-grid article, .credentials article, .contact').forEach(el => entrance.observe(el));

  document.querySelectorAll('.card, .graduation, .skills-grid article, .credentials article, .contact, #experience article>div:last-child').forEach(panel => {
    let latest;
    let pending;
    panel.addEventListener('pointermove', e => {
      if (!enabled || !finePointer.matches || e.pointerType === 'touch') return;
      latest = e;
      if (pending) return;
      pending = requestAnimationFrame(() => {
        pending = null;
        const rect = panel.getBoundingClientRect();
        panel.style.setProperty('--x', (latest.clientX - rect.left) + 'px');
        panel.style.setProperty('--y', (latest.clientY - rect.top) + 'px');
        if (panel.closest('.skills-grid')) {
          panel.style.setProperty('--steer', ((latest.clientX - rect.left) / rect.width - .5) * 16 + 'deg');
        }
      });
    }, {passive:true});
  });

  // Read the clock in the developer's time zone regardless of viewer location.
  const clocks = document.querySelectorAll('.local-time time, .studio-info time');
  const saigonTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Ho_Chi_Minh', hour:'2-digit', minute:'2-digit', hourCycle:'h23'
  });
  let nextMinute;
  function refreshTime() {
    clearTimeout(nextMinute);
    if (document.hidden) return;
    const local = saigonTime.format(new Date());
    clocks.forEach(clock => { clock.dateTime = clock.textContent = local; });
    nextMinute = setTimeout(refreshTime, 60020 - Date.now() % 60000);
  }
  refreshTime();
  document.addEventListener('visibilitychange', refreshTime);

  // One on-demand still at a time. Never load a game runtime into the portfolio.
  document.querySelectorAll('#demos .preview').forEach(preview => {
    const id = preview.closest('article').querySelector('h3').id;
    const sample = document.createElement('i');
    sample.className = 'sample';
    sample.setAttribute('aria-hidden', 'true');
    preview.querySelector('img').after(sample);
    let timer, target = -1, touch;
    const reset = () => {
      clearTimeout(timer);
      target = -1;
      preview.classList.remove('ready');
      delete preview.dataset.shot;
    };
    function show(index, delay = 0) {
      if (target === index || document.querySelector('dialog[open]')) return;
      clearTimeout(timer);
      target = index;
      timer = setTimeout(async () => {
        const img = new Image();
        img.src = 'assets/games/' + id + '-' + (index + 1) + '.webp';
        try { await img.decode(); } catch { if (target === index) reset(); return; }
        if (target !== index || document.querySelector('dialog[open]')) return;
        sample.style.backgroundImage = 'url("' + img.src + '")';
        preview.dataset.shot = index;
        preview.classList.add('ready');
      }, delay);
    }
    preview.addEventListener('pointermove', e => {
      if (!finePointer.matches || !enabled || e.pointerType === 'touch' || navigator.connection?.saveData) return;
      const box = preview.getBoundingClientRect();
      const index = Math.min(2, Math.max(0, Math.floor((e.clientX - box.left) * 3 / box.width)));
      show(index, target === -1 ? 420 : 125);
    }, {passive:true});
    preview.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') reset(); });
    preview.addEventListener('touchstart', e => {
      touch = e.touches.length === 1 ? e.touches[0] : null;
    }, {passive:true});
    preview.addEventListener('touchcancel', () => { touch = null; });
    preview.addEventListener('touchend', e => {
      if (!touch) return;
      const dx = e.changedTouches[0].clientX - touch.clientX;
      const dy = e.changedTouches[0].clientY - touch.clientY;
      touch = null;
      // Preserve the selected frame even when a mobile browser cancels a tap after a swipe.
      if (target >= 0 && Math.hypot(dx, dy) < 10 && e.cancelable) {
        e.preventDefault();
        preview.click();
        return;
      }
      if (Math.abs(dx) < 36 || Math.abs(dy) > Math.abs(dx)) return;
      if (e.cancelable) e.preventDefault();
      const base = target < 0 ? (dx < 0 ? -1 : 0) : target;
      show((base + (dx < 0 ? 1 : -1) + 3) % 3);
    }, {passive:false});
    preview.addEventListener('keydown', e => {
      if (e.key === 'Escape') reset();
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      const next = e.key === 'ArrowRight';
      show(target < 0 ? (next ? 0 : 2) : (target + (next ? 1 : -1) + 3) % 3);
    });
    preview.addEventListener('click', reset);
    preview.closest('article').querySelector('.inspect').addEventListener('click', reset);
    document.querySelectorAll('[data-view], #motion').forEach(btn => btn.addEventListener('click', reset));
  });
})();
