// The line horse: one outline and level lines, traced from a photo. Every point also says how far it bulges, so the drawing can tilt.
{
const $ = (id) => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function prepare(data) {
  // each line as [x, y, bulge, ...], with its length, so it can be drawn bit by bit
  return { wide: data.wide, high: data.high, lines: data.lines.map(([kind, ...p]) => {
    let long = 0;
    for (let i = 3; i < p.length; i += 3) long += Math.hypot(p[i] - p[i - 3], p[i + 1] - p[i - 2]);
    return { kind, p, long, low: p[1] };
  }) };
}

function draw(context, horse, { part = 1, tilt = 0, ink = '#fff', fill = '#1026ff', thick = 1 }) {
  const { width, height } = context.canvas, k = Math.min(width / horse.wide, height / horse.high) * 0.97;
  context.setTransform(1, 0, 0, 1, 0, 0);
  context.clearRect(0, 0, width, height);
  context.setTransform(k, 0, 0, k, (width - horse.wide * k) / 2, (height - horse.high * k) / 2);
  context.lineCap = context.lineJoin = 'round';
  context.strokeStyle = ink; context.fillStyle = fill;
  const turn = Math.cos(tilt), lean = Math.sin(tilt), middle = horse.wide / 2;
  const x = (p, i) => middle + (p[i] - middle) * turn + p[i + 2] * lean * 1.7;
  for (const kind of [2, 0]) for (const line of horse.lines) {
    if (line.kind !== kind) continue;
    // the outline first, then the lines from the ground up
    const share = kind === 2 ? clamp(part / 0.6, 0, 1) : clamp((part - 0.5 - 0.38 * (1 - line.low / horse.high)) / 0.12, 0, 1);
    if (!share) continue;
    let left = line.long * share;
    const { p } = line;
    context.beginPath(); context.moveTo(x(p, 0), p[1]);
    for (let i = 3; i < p.length && left > 0; i += 3) {
      const far = Math.hypot(p[i] - p[i - 3], p[i + 1] - p[i - 2]), s = Math.min(1, left / (far || 1));
      const a = x(p, i - 3), b = x(p, i);
      context.lineTo(a + (b - a) * s, p[i - 2] + (p[i + 1] - p[i - 2]) * s);
      left -= far;
    }
    if (kind === 2 && share === 1 && fill) context.fill();
    context.globalAlpha = kind ? 1 : 0.72; context.lineWidth = (kind ? 5.4 : 1.9) * thick;
    context.stroke(); context.globalAlpha = 1;
  }
}

/** Draws only while it is on the screen, as sharp as the screen. */
function stage(canvas, picture) {
  const context = canvas.getContext('2d');
  let frame = 0, before = 0;
  const show = (passed) => picture(context, passed);
  const loop = (now) => { frame = requestAnimationFrame(loop); show(Math.min(0.1, (now - before) / 1000)); before = now; };
  new ResizeObserver(() => {
    const dense = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.max(1, canvas.clientWidth * dense); canvas.height = Math.max(1, canvas.clientHeight * dense); show(0);
  }).observe(canvas);
  new IntersectionObserver(([e]) => { cancelAnimationFrame(frame); if (e.isIntersecting) { before = performance.now(); frame = requestAnimationFrame(loop); } }).observe(canvas);
}

function start(horse) {
  // the big one: it draws itself, then follows your hand
  const big = { part: calm ? 1 : 0, playing: !calm, tilt: 0, goal: null, time: 0 };
  const range = $('part'), track = $('track');
  stage($('horse'), (context, passed) => {
    big.time += passed;
    if (big.playing) { big.part = Math.min(1, big.part + passed / 4.2); if (big.part === 1) big.playing = false; }
    const goal = big.goal ?? (calm ? 0 : Math.sin(big.time * 0.7) * 0.28);
    big.tilt += (goal - big.tilt) * Math.min(1, passed * 5);
    draw(context, horse, { part: big.part, tilt: big.tilt });
    if (document.activeElement !== range || big.playing) range.value = big.part * 1000;
    track.style.setProperty('--part', big.part);
  });
  $('play').onclick = () => { big.part = 0; big.playing = true; };
  range.oninput = () => { big.playing = false; big.part = range.value / 1000; };
  const hero = document.querySelector('.hero');
  hero.addEventListener('pointermove', (e) => { big.goal = clamp((e.clientX / innerWidth - 0.5) * 1.3, -0.6, 0.6); });
  hero.addEventListener('pointerleave', () => { big.goal = null; });

  const room = { time: 0 };
  stage($('room'), (context, passed) => {
    room.time += passed;
    draw(context, horse, { tilt: calm ? 0 : Math.sin(room.time * 0.6) * 0.45, ink: '#1026ff', fill: '#e7e4df' });
  });
  for (const canvas of document.querySelectorAll('[data-step]')) {
    const step = canvas.dataset.step, own = { time: step === 'line' ? 0 : 1 };
    stage(canvas, (context, passed) => {
      own.time += calm ? 0 : passed;
      const beat = (own.time % 5) / 5;
      draw(context, horse, step === 'line' ? { part: calm ? 0.5 : Math.min(0.5, beat * 0.8), thick: 1.5 }
        : step === 'fill' ? { part: calm ? 1 : clamp(0.5 + beat * 0.8, 0.5, 1), thick: 1.5 } : { tilt: calm ? 0.4 : Math.sin(own.time * 1.1) * 0.75, thick: 1.5 });
    });
  }
}

// letters that grow near your hand
const letters = [];
for (const row of document.querySelectorAll('#big > span')) {
  const text = row.textContent;
  row.setAttribute('aria-label', text); row.textContent = '';
  for (const letter of text) {
    const i = Object.assign(document.createElement('i'), { textContent: letter });
    i.setAttribute('aria-hidden', 'true'); row.append(i); letters.push({ i, now: 0 });
  }
}
let hand = null;
addEventListener('pointermove', (e) => { hand = [e.clientX, e.clientY]; });
const swell = (time) => {
  if (scrollY < innerHeight) for (const [n, l] of letters.entries()) {
    const box = l.i.getBoundingClientRect();
    const near = hand ? Math.exp(-((box.x + box.width / 2 - hand[0]) ** 2 + (box.y + box.height / 2 - hand[1]) ** 2) / 26000) : 0;
    const wave = calm ? 0.6 : 0.5 + 0.5 * Math.sin(time / 900 + n * 0.42);
    l.now += (Math.max(near, wave * 0.8) - l.now) * 0.12;
    l.i.style.fontVariationSettings = `"wght" ${Math.round(250 + 700 * l.now)}, "wdth" ${Math.round(66 + 50 * l.now)}`;
  }
  if (!calm || hand) requestAnimationFrame(swell);
};
requestAnimationFrame(swell);

fetch('horse.json').then((r) => r.json()).then((data) => start(prepare(data))).catch(() => { $('horse').replaceWith(Object.assign(new Image(), { id: 'horse', src: 'art/horse-white.svg', alt: 'A jumping horse drawn in white lines' })); });
}
