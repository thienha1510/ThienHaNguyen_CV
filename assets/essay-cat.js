'use strict';

// The original illustration stays in place. All coordinates are in its 1254px space.
(() => {
  const frame = document.querySelector('.art');
  const image = frame.querySelector('img');
  const canvas = frame.querySelector('canvas');
  const pet = frame.querySelector('.pet');
  const toggle = frame.querySelector('.motion');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const {sin, cos, PI, atan2, hypot} = Math;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduced.matches, visible = false, ready = false, raf = 0;
  let time = 0, last = null, greeted = -10;
  const ink = '#0e0a25';
  const clamp = x => Math.min(1, Math.max(0, x));
  const ease = x => clamp(x) ** 2 * (3 - 2 * clamp(x));
  const pulse = (x, duration, ramp) => ease(x / ramp) * ease((duration - x) / ramp);

  function path(d, fill, stroke, width) {
    const shape = new Path2D(d);
    if (fill) { ctx.fillStyle = fill; ctx.fill(shape); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(shape); }
  }
  function oval(x, y, rx, ry, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, 2 * PI);
    ctx.fill();
  }
  function glow(x, y, r, color) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.fillRect(x-r, y-r, r*2, r*2);
  }

  // Cache the small strip of city, windowsill and wall revealed by the moving tail.
  const backdrop = document.createElement('canvas');
  backdrop.width = 234;
  backdrop.height = 454;
  function prepareBackdrop() {
    const bg = backdrop.getContext('2d');
    bg.translate(-910, -460);
    // Extend the two banks of reflections towards the center of the river.
    bg.drawImage(image, 912, 471, 48, 85, 910, 460, 234, 128);
    const glints = bg.createLinearGradient(959,0,1140,0);
    glints.addColorStop(0,'#101c57');
    glints.addColorStop(1,'#365ba4');
    bg.globalAlpha = .52;
    bg.fillStyle = glints;
    bg.fillRect(912,460,232,135);
    bg.globalAlpha = 1;
    bg.drawImage(image, 1141, 502, 69, 49, 1054, 471, 90, 86);
    bg.drawImage(image, 914, 549, 40, 111, 929, 548, 65, 115);
    bg.drawImage(image, 922, 520, 32, 140, 994, 525, 54, 138);
    bg.drawImage(image, 1079, 560, 59, 105, 1048, 557, 76, 107);
    bg.save();
    bg.transform(1,.022,0,1,0,-23);
    bg.drawImage(image, 1049, 662, 29, 211, 926, 662, 130, 211);
    bg.drawImage(image, 1016, 873, 46, 45, 911, 873, 114, 45);
    bg.restore();

    // Feather the joins at the original illustration's resolution.
    const mask = new Path2D('M914 910 Q950 877 945 823 L961 811 Q996 774 970 701 Q924 609 972 548 L978 529 L1007 491 L1099 459 L1146 496 L1141 550 L1068 583 L1033 609 Q1013 638 1042 700 Q1084 862 922 914Z');
    bg.globalCompositeOperation = 'destination-in';
    bg.filter = 'blur(4px)';
    bg.fillStyle = '#fff';
    bg.fill(mask);
  }

  // Each link has a fixed length. A delayed wave travels from the base to the eraser.
  const rest = [[921,877],[971,849],[1000,805],[1013,752],[1005,700],[986,649],[989,596],[1018,553]];
  const joints = rest.slice(1).map(([x,y], i) => {
    const dx = x - rest[i][0], dy = y - rest[i][1];
    return {angle: atan2(dy, dx), length: hypot(dx, dy)};
  });
  function tail(t, joy) {
    ctx.drawImage(backdrop, 910, 460);
    ctx.save();
    // The back paw sits in front of the first joint.
    ctx.clip(new Path2D('M948 820 Q955 875 916 920 H1254 V388 H880 V729Z'));
    let [x,y] = rest[0];
    const wave = t * 2.22 + .32 * sin(t * 1.2);
    const swing = i => (.085 + .032*i) * sin(wave - .42*i)
      + joy * .15 * sin(t*8 - .51*i);
    const links = joints.map(({angle, length}, i) => {
      const a = angle + swing(i);
      const link = {x, y, a, length};
      x += cos(a)*length;
      y += sin(a)*length;
      return link;
    });
    for (const {x, y, a, length} of links) {
      ctx.save();
      ctx.translate(x,y);
      ctx.rotate(a);
      const metal = ctx.createLinearGradient(0,-28,0,28);
      ['#ffa363','#f6a079','#5c427d','#453978','#30265a','#14133b'].forEach((color,i) =>
        metal.addColorStop([0,.09,.15,.49,.82,1][i], color));
      ctx.beginPath();
      ctx.roundRect(-12,-27,length+27,54,15);
      ctx.fillStyle = metal;
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = ink;
      ctx.stroke();
      ctx.restore();
    }
    for (const i of [2,4]) {
      const joint = links[i];
      ctx.save();
      ctx.translate(joint.x,joint.y);
      ctx.rotate(joint.a);
      glow(18,15,26,'#00cfffba');
      ctx.fillStyle='#26eaff';ctx.fillRect(8,9,19,10);
      ctx.fillStyle='#afffff';ctx.fillRect(10,11,15,4);
      ctx.restore();
    }
    ctx.translate(x,y);
    ctx.rotate(-.46 + swing(7));
    path('M0 -35 H90 Q104 -35 110 -23 L119 6 Q120 17 106 31 L99 37 H0Z','#c55287',ink,5);
    path('M3 -32 H87 Q101 -32 104 -22 L115 5 H6Z','#ff93ac');
    path('M11 -30 H90', null, '#ffe0c4', 5);
    path('M-16 -29 L-5 -39 H25 Q43 -10 30 23 L18 38 H-9 Q2 6 -16 -29Z','#be98b1',ink,4);
    path('M-13 -28 L-5 -36 H22 L31 1 L-3 3Z','#ffdbcb');
    path('M-6 18 L32 15 L22 33 H-5Z','#87668e');
    path('M8 -37 Q24 -2 12 34',null,'#63416b',4);
    ctx.restore();
  }

  function eye(x, y, blink, happy, look) {
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(-.29);
    const base = ctx.createRadialGradient(0,0,46,0,0,63);
    base.addColorStop(0,'#1d2048');
    base.addColorStop(1,'#1d204800');
    oval(0,0,64,64,base);
    glow(0,0,60,'#00c8ff47');
    const open = 1 - Math.max(blink, happy);
    if (open > .1) {
      // The visor sweeps closed over the pupils instead of shrinking the face.
      ctx.save();
      ctx.beginPath();
      ctx.rect(-34,-42*open,68,84*open);
      ctx.clip();
      oval(0,0,28,42,'#35f6ff');
      oval(11 + look, -9,12,23,'#075173');
      oval(16 + look,-21,8,9,'#c9ffff');
      ctx.restore();
    }
    if (open < .55) {
      ctx.globalAlpha = 1 - open;
      path('M-24 5 Q0 ' + (10 - 50*happy) + ' 24 5', null, '#83fcff',10);
    }
    ctx.restore();
  }

  function face(t, joy, age) {
    const cycle = t % 12;
    const blink = Math.max(...[1.35,4.9,5.2,9.6].map(at=>pulse(cycle-at,.22,.085)));
    const grin = Math.max(joy, pulse(cycle-7.2,1.12,.16));
    const look = -18 * pulse(cycle - 2.1,2.65,.38);
    eye(638,494,blink,grin,look);
    eye(790,452,blink,grin,look);
    if (grin > 0) {
      ctx.save();
      ctx.globalAlpha = grin;
      ctx.translate(732,514);
      ctx.rotate(-.26);
      glow(-104,29,31,'#ff72d3bd');
      glow(80,27,29,'#ff72d3bd');
      path('M-23 7 Q0 -6 23 7 Q0 56 -23 7Z','#581e5a','#7afbff',4);
      path('M-12 21 Q0 9 12 21 Q0 37 -12 21Z','#ff90bd');
      ctx.restore();
    }
    if (age < 1.8) {
      for (let i=0;i<3;i++) {
        const u = (age-i*.2)/1.35;
        if (u <= 0 || u >= 1) continue;
        ctx.save();
        ctx.globalAlpha = pulse(u,1,.18);
        ctx.translate(504+i*58+12*sin(5*u+i),270-140*u);
        const scale = 2.9+sin(i+1);
        ctx.scale(scale,scale);
        path('M0 6 L-6 0 V-4 H-4 V-6 H-1 V-4 H1 V-6 H4 V-4 H6 V0Z','#ff719f','#fff3ef',.8);
        ctx.restore();
      }
    }
  }

  const island = new Path2D('M145 666 L156 656 H173 V606 L137 592 L140 565 L173 521 L224 512 L280 554 L277 602 L332 577 L367 618 L368 653 L404 657 V697 L311 790 H278 L147 709Z');
  function hologram(t,joy) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const power = .64+.27*sin(t*3)+joy*.17;
    ctx.globalAlpha = power;
    glow(272,878,82,'#2defffbd');
    // A projected light cone, descending waterfall, and a moving scan across the model.
    const beam = ctx.createLinearGradient(0,880,0,648);
    beam.addColorStop(0,'#21faffaa');
    beam.addColorStop(1,'#40fdff00');
    path('M237 880 L105 648 H430 L306 880Z',beam);
    for(let i=0;i<3;i++){
      const u=(t*.63+i/3)%1;
      ctx.strokeStyle='rgba(112,255,255,'+(1-u)+')';
      ctx.lineWidth=3;
      ctx.beginPath();
      ctx.ellipse(269,888-u*25,23+52*u,5+7*u,0,0,PI*2);
      ctx.stroke();
    }
    for(let i=0;i<28;i++){
      const u=(t*(.24+(i%5)*.044)+i*.618)%1;
      const x=268+(sin(i*72)*(.32+u)*136);
      const y=874-358*u;
      const size=3+(i%3)*2;
      ctx.globalAlpha=sin(u*PI)*.86;
      ctx.fillStyle='#60ffff';
      ctx.fillRect(x,y,size,size);
    }
    ctx.globalAlpha=.75;
    for(let i=0;i<11;i++){
      const u=(t*1.35+i*.27)%1;
      ctx.fillStyle=i%2?'#27bfff':'#a6ffff';
      ctx.fillRect(282+i*3.5,683+u*90,3,13);
    }
    ctx.strokeStyle = '#71fdff';
    ctx.lineWidth = 3;
    ctx.globalAlpha = .11 + .09*sin(4*t);
    ctx.stroke(island);
    ctx.globalAlpha = .84;
    ctx.clip(island);
    const scanY=817-((t*.39)%1)*346;
    const scan=ctx.createLinearGradient(0,scanY,0,scanY+59);
    scan.addColorStop(0,'#4cf8ff00');
    scan.addColorStop(.08,'#65f5ffcd');
    scan.addColorStop(.12,'#00c6ff60');
    scan.addColorStop(1,'#00cdff00');
    ctx.fillStyle=scan;
    ctx.fillRect(135,scanY,280,60);
    ctx.restore();
  }

  function draw(now) {
    raf = requestAnimationFrame(draw);
    if (last !== null && now-last < 1000/30-1) return;
    if (last !== null) time += Math.min(.1,(now-last)/1000);
    last = now;
    ctx.clearRect(0,0,1254,1254);
    ctx.lineCap='round';
    ctx.lineJoin='round';
    const age = time-greeted;
    const joy = pulse(age,1.55,.14);
    tail(time,joy);
    face(time,joy,age);
    hologram(time,joy);
  }

  function labels() {
    const vi = document.documentElement.lang==='vi';
    pet.setAttribute('aria-label',vi ? 'Vuốt ve mèo máy' : 'Pet the mechanical cat');
    toggle.title = paused ? (vi ? 'Bật chuyển động' : 'Play animation')
      : (vi ? 'Tạm dừng chuyển động' : 'Pause animation');
    toggle.setAttribute('aria-label',toggle.title);
    toggle.querySelector('use').setAttribute('href',paused?'#play':'#pause-fx');
  }
  function sync() {
    cancelAnimationFrame(raf);
    last = null;
    canvas.hidden = paused;
    pet.hidden = paused || !ready;
    toggle.hidden = !ready;
    frame.classList.toggle('still',paused);
    labels();
    if (ready && !paused && visible && !document.hidden) raf = requestAnimationFrame(draw);
  }
  pet.addEventListener('click',()=>{ greeted = time; });
  toggle.addEventListener('click',()=>{ paused = !paused; sync(); });
  reduced.addEventListener('change',()=>{ paused=reduced.matches; sync(); });
  new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  document.addEventListener('visibilitychange',sync);
  new IntersectionObserver(([entry])=>{visible = entry.isIntersecting; sync();}).observe(frame);
  function init() {
    if(!image.naturalWidth) return;
    prepareBackdrop();
    ctx.scale(.5,.5);
    ready = true;
    sync();
  }
  if (image.complete) init();
  else image.addEventListener('load',init,{once:true});
})();
