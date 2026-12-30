'use strict';

(() => {
  const $ = id => document.getElementById(id);
  const mixer = $('mixer'), panel = $('mix'), clicks = $('clicks'), music = $('music');
  const volume = $('volume'), root = document.documentElement;
  const song = new Audio();
  song.loop = true;
  song.preload = 'metadata';
  const tick = new Audio('assets/switch.wav');
  const set = (node, on) => node.setAttribute('aria-pressed', String(on));
  const save = (key, value) => {
    try { localStorage.setItem('portfolio-' + key, value); } catch {}
  };
  const hint = document.createElement('span');
  hint.className = 'music-hint';
  hint.hidden = true;
  hint.setAttribute('role', 'status');
  mixer.after(hint);
  let hinted = false;
  function waitForGesture() {
    if (hinted || !requested || document.hidden || !panel.hidden) return;
    hinted = true;
    hint.hidden = false;
    setTimeout(() => { hint.hidden = true; }, 6000);
  }

  let effects = true, requested = true, failed = false, gain;
  try {
    requested = localStorage.getItem('portfolio-music') !== 'off';
    effects = localStorage.getItem('portfolio-clicks') !== 'off';
    volume.value = localStorage.getItem('portfolio-volume') ?? '35';
  } catch {}

  function labels() {
    const vi = root.lang === 'vi';
    hint.textContent = vi ? 'Chạm vào trang để nghe nhạc' : 'Tap anywhere for music';
    mixer.title = vi ? 'Nhạc nền và âm thanh khi bấm' : 'Music and button sounds';
    mixer.setAttribute('aria-label', mixer.title);
    $('audio-status').textContent = failed
      ? (vi ? 'Chưa phát được nhạc. Bấm để thử lại.' : 'Unable to play music. Press play to retry.') : '';
  }
  labels();
  new MutationObserver(labels).observe(root, { attributes:true, attributeFilter:['lang'] });

  function menu(open) {
    mixer.setAttribute('aria-expanded', String(open));
    if (open) hint.hidden = true;
    panel.hidden = !open;
  }
  mixer.addEventListener('click', () => menu(panel.hidden));
  const outside = e => { if (!panel.hidden && !e.target.closest('.sound')) menu(false); };
  document.addEventListener('click', outside);
  document.addEventListener('focusin', outside);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !panel.hidden) {
      menu(false);
      mixer.focus({preventScroll:true});
    }
  });

  function clickSound() {
    if (document.hidden || !effects) return;
    tick.currentTime = 0;
    tick.play().catch(() => {});
  }
  set(clicks, effects);
  clicks.addEventListener('click', () => {
    effects = !effects;
    set(clicks, effects);
    save('clicks', effects ? 'on' : 'off');
    clickSound();
  });
  document.addEventListener('click', e => {
    const control = e.target.closest('button, a[href]');
    if (control && control !== clicks && !control.disabled) clickSound();
  }, true);

  function level() {
    const amount = volume.valueAsNumber / 100;
    if (gain) gain.gain.setTargetAtTime(amount, gain.context.currentTime, .035);
    else song.volume = amount;
    panel.querySelector('output').value = volume.value + '%';
    volume.setAttribute('aria-valuetext', volume.value + '%');
  }
  volume.addEventListener('input', () => { level(); display(); });
  volume.addEventListener('change', () => save('volume', volume.value));
  level();

  function display() {
    set(music, requested);
    music.querySelector('use').setAttribute('href', requested ? '#pause-fx' : '#play');
    const audible = requested && !song.paused && !song.muted && volume.valueAsNumber > 0 && (!gain || gain.context.state === 'running');
    mixer.classList.toggle('playing', audible);
    if (audible || !requested) hint.hidden = true;
    labels();
  }
  function play() {
    if (!song.src) {
      song.src = 'assets/saigon-afterglow.mp3';
      // Some mobile browsers reserve element volume for hardware buttons.
      if (song.volume !== volume.valueAsNumber / 100 && window.AudioContext && location.protocol !== 'file:') {
        try {
          const context = new AudioContext();
          const node = context.createGain();
          context.createMediaElementSource(song).connect(node).connect(context.destination);
          gain = node;
          context.addEventListener('statechange', display);
          level();
        } catch {}
      }
    }
    if (gain?.context.state === 'suspended') gain.context.resume().catch(() => {});
    song.play().then(() => {
      display();
      if (gain?.context.state === 'suspended') waitForGesture();
    }).catch(error => {
      if (!requested || document.hidden || error.name === 'AbortError') return;
      // Autoplay may require a gesture. Keep music enabled until the visitor opts out.
      if (error.name === 'NotAllowedError') {
        if (song.paused && volume.valueAsNumber > 0) waitForGesture();
        return;
      }
      requested = false;
      failed = true;
      display();
    });
  }
  function sync() {
    if (requested && !document.hidden) play();
    else song.pause();
    display();
  }
  music.addEventListener('click', () => {
    requested = !requested;
    save('music', requested ? 'on' : 'off');
    failed = false;
    sync();
  });
  function startOnInteraction(event) {
    if (!requested || document.hidden || !event.isTrusted || music.contains(event.target)) return;
    if (song.paused || gain?.context.state === 'suspended') play();
  }
  // Mouse activation occurs on press. Touch and pen activation may come on release.
  for (const name of ['pointerdown', 'pointerup', 'touchend', 'keydown', 'click']) {
    window.addEventListener(name, startOnInteraction, { capture: true, passive: true });
  }
  song.addEventListener('playing', display);
  song.addEventListener('pause', display);
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('pagehide', () => song.pause());
  window.addEventListener('pageshow', event => {
    if (!event.persisted) return;
    try { requested = localStorage.getItem('portfolio-music') !== 'off'; } catch {}
    sync();
  });
  sync();
})();

