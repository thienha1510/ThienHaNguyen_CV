'use strict';

(() => {
  const $ = id => document.getElementById(id);
  const mixer = $('mixer'), panel = $('mix'), clicks = $('clicks'), music = $('music');
  const volume = $('volume'), root = document.documentElement;
  const song = new Audio();
  song.loop = true;
  song.preload = 'none';
  const tick = new Audio('assets/switch.wav');
  const set = (node, on) => node.setAttribute('aria-pressed', String(on));
  const save = (key, value) => {
    try { localStorage.setItem('portfolio-' + key, value); } catch {}
  };
  let effects = true, requested = true, failed = false, gain;
  try {
    requested = localStorage.getItem('portfolio-music') !== 'off';
    effects = localStorage.getItem('portfolio-clicks') !== 'off';
    volume.value = localStorage.getItem('portfolio-volume') ?? '35';
  } catch {}

  function labels() {
    const vi = root.lang === 'vi';
    mixer.title = vi ? 'Nhạc nền và âm thanh khi bấm' : 'Music and button sounds';
    mixer.setAttribute('aria-label', mixer.title);
    $('audio-status').textContent = failed
      ? (vi ? 'Chưa phát được nhạc. Bấm để thử lại.' : 'Unable to play music. Press play to retry.') : '';
  }
  labels();
  new MutationObserver(labels).observe(root, { attributes:true, attributeFilter:['lang'] });

  function menu(open) {
    mixer.setAttribute('aria-expanded', String(open));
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
  volume.addEventListener('input', level);
  volume.addEventListener('change', () => save('volume', volume.value));
  level();

  function display() {
    set(music, requested);
    music.querySelector('use').setAttribute('href', requested ? '#pause-fx' : '#play');
    mixer.classList.toggle('playing', requested && !song.paused);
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
          level();
        } catch {}
      }
    }
    if (gain?.context.state === 'suspended') gain.context.resume().catch(() => {});
    song.play().catch(error => {
      if (!requested || document.hidden || error.name === 'AbortError') return;
      // Autoplay may require a gesture. Keep music enabled until the visitor opts out.
      if (error.name === 'NotAllowedError') return;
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
  document.addEventListener('click', startOnInteraction, true);
  document.addEventListener('touchend', startOnInteraction, { capture: true, passive: true });
  document.addEventListener('keydown', startOnInteraction, true);
  song.addEventListener('playing', display);
  song.addEventListener('pause', display);
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('pagehide', () => song.pause());
  window.addEventListener('pageshow', event => {
    if (event.persisted) sync();
  });
  sync();
})();

