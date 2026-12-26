const menu = document.querySelector('#navigation');
const toggle = document.querySelector('#toggle');
const header = document.querySelector('.mast');
const desktop = matchMedia('(min-width: 1041px)');

function setMenu(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
desktop.addEventListener('change', () => setMenu(false));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
header.addEventListener('focusout', event => {
  if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
});
document.documentElement.classList.add('enhanced');

// Links from the original one-page portfolio still lead to the right content.
function legacyLink() {
  if (location.pathname !== '/') return;
  const oldPath = new Map([
    ['about','about'], ['experience','experience'], ['projects','projects'],
    ['more-projects','projects'], ['skills','skills'], ['certifications','certificates'],
    ['certificates','certificates'], ['achievements','achievements'],
    ['competitive','achievements#competitive'], ['contact','contact']
  ]).get(location.hash.slice(1));
  if (oldPath) location.replace('/' + oldPath);
}
legacyLink();
window.addEventListener('hashchange', legacyLink);

for (const trigger of document.querySelectorAll('[data-dialog]')) {
  const dialog = document.getElementById(trigger.dataset.dialog);
  if (!dialog?.showModal) continue;
  trigger.hidden = false;
  trigger.addEventListener('click', () => dialog.showModal());
  dialog.addEventListener('click', e => {
    if (e.target === dialog) dialog.close();
  });
}

const filters = document.querySelector('.filters');
if (filters) {
  const buttons = filters.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('.credential');
  filters.hidden = false;
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const selected = button.dataset.filter;
      let count = 0;
      for (const card of cards) {
        card.hidden = selected !== 'all' && selected !== card.dataset.field;
        if (!card.hidden) count++;
      }
      for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
      filters.querySelector('[role=status]').textContent = count + (count === 1 ? ' credential' : ' credentials');
    });
  }
  // Keep the course illustration if a remote badge can't be loaded.
  for (const image of document.querySelectorAll('.badge')) {
    function done() {
      if (image.naturalWidth) image.classList.add('loaded');
      else image.remove();
    }
    if (image.complete) done();
    else {
      image.addEventListener('load', done, {once:true});
      image.addEventListener('error', done, {once:true});
    }
  }
}

const copy = document.querySelector('#copy-email');
const statusText = document.querySelector('#copy-msg');
let clearMessage;
if (copy && navigator.clipboard?.writeText) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    const address = document.querySelector('.email a');
    try {
      await navigator.clipboard.writeText(address.textContent.trim());
      statusText.textContent = 'Email copied';
    } catch {
      window.getSelection().selectAllChildren(address);
      statusText.textContent = 'Address selected. Copy to save it.';
    }
    clearTimeout(clearMessage);
    clearMessage = setTimeout(() => { statusText.textContent = ''; }, 2800);
  });
}

// The native pointer stays available to touch, pen, reduced-motion and
// high contrast users. The canvas never participates in hit testing.
function webTrail() {
  const media = matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)');
  const switcher = document.querySelector('.trail-toggle');
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden','true');
  canvas.className = 'silk';
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let optedIn = true;
  try { optedIn = localStorage.getItem('web-trail') !== 'off'; } catch {}
  let history = [], pointer, frame = 0, angle = 0, stride = 0;
  const fade = 680;
  const root = document.documentElement;

  function reset() {
    root.classList.remove('spinning');
    cancelAnimationFrame(frame);
    frame = 0;
    pointer = null;
    history = [];
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  function resize() {
    reset();
    if (!canvas.isConnected) return;
    const scale = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(innerWidth * scale);
    canvas.height = Math.round(innerHeight * scale);
    ctx.setTransform(scale,0,0,scale,0,0);
    ctx.lineJoin = ctx.lineCap = 'round';
  }
  function configure() {
    reset();
    switcher.hidden = !media.matches;
    switcher.setAttribute('aria-pressed', String(optedIn));
    if (media.matches && optedIn) {
      document.body.append(canvas);
      resize();
    } else {
      canvas.remove();
      canvas.width = canvas.height = 0;
    }
  }

  function spider() {
    ctx.save();
    ctx.translate(pointer.x, pointer.y);
    ctx.rotate(angle);
    ctx.shadowColor = '#010510';
    ctx.shadowBlur = 3;
    const legs = [[5,-9,7,-13],[9,-6,13,-7],[9,3,13,5],[6,7,7,13]];
    ctx.beginPath();
    for (const side of [-1,1]) {
      legs.forEach(([x,y,tipX,tipY],i) => {
        const step = Math.sin(stride + Math.PI * i) * side;
        ctx.moveTo(side * 1.5, i * 1.4 - 3);
        ctx.lineTo(side * x, y + step);
        ctx.lineTo(side * tipX, tipY + step * 1.4);
      });
    }
    ctx.lineWidth = 3.25;
    ctx.strokeStyle = '#0b111a';
    ctx.stroke();
    ctx.lineWidth = 1.55;
    ctx.strokeStyle = '#e4f4ff';
    ctx.stroke();
    ctx.fillStyle = pointer.link ? '#8ae0ff' : '#e5f3ff';
    for (const [y,rx,ry] of [[3.6,4.1,5.4],[-3,3,3.3]]) {
      ctx.beginPath();
      ctx.ellipse(0,y,rx,ry,0,0,Math.PI*2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Each sample is a cross section. Join adjacent samples by silk rails
  // and add curved cross threads, widening and fading with age.
  function draw(now) {
    ctx.clearRect(0,0,innerWidth,innerHeight);
    history = history.filter(p => now - p.time < fade);
    const points = [...history, pointer];
    let prev;
    for (const p of points) {
      const age = Math.max(0, Math.min(1, (now - p.time) / fade));
      const size = 1 + 27 * Math.sin(age * Math.PI * .78);
      const dx = Math.cos(p.a) * size, dy = Math.sin(p.a) * size;
      ctx.lineWidth = .9;
      ctx.strokeStyle = 'rgba(189,224,251,' + (.64 * (1-age)) + ')';
      ctx.beginPath();
      if (prev) {
        for (const offset of [-1,0,1]) {
          ctx.moveTo(prev.x + prev.dx * offset, prev.y + prev.dy * offset);
          ctx.lineTo(p.x + dx * offset, p.y + dy * offset);
        }
        ctx.moveTo(p.x - dx, p.y - dy);
        ctx.quadraticCurveTo(p.x - dx*.35 + dy*.22, p.y - dy*.35 - dx*.22, p.x,p.y);
        ctx.quadraticCurveTo(p.x + dx*.35 + dy*.22, p.y + dy*.35 - dx*.22, p.x+dx,p.y+dy);
      }
      ctx.stroke();
      prev = {x:p.x, y:p.y, dx, dy};
    }
    spider();
    frame = history.length ? requestAnimationFrame(draw) : 0;
  }
  function move(e) {
    if (!canvas.isConnected) return;
    if (e.pointerType !== 'mouse' || e.target.closest('dialog, input, textarea, [contenteditable]')) {
      if (pointer) reset();
      return;
    }
    const x=e.clientX, y=e.clientY, time=performance.now();
    const last = history.at(-1) || pointer;
    if (last) {
      const distance = Math.hypot(x-last.x,y-last.y);
      if (distance > 240 || time-last.time > fade) history=[];
      else if (distance >= 11) {
        const heading = Math.atan2(y-last.y,x-last.x) + Math.PI/2;
        angle += Math.atan2(Math.sin(heading-angle),Math.cos(heading-angle)) * .68;
        stride += distance / 12;
        const pieces = Math.ceil(distance/16);
        for (let i=1; i<=pieces; i++) {
          history.push({x:last.x+(x-last.x)*i/pieces, y:last.y+(y-last.y)*i/pieces, a:angle, time});
        }
        if (history.length > 36) history.splice(0,history.length-36);
      }
    }
    if (!history.length) history.push({x,y,a:angle,time});
    pointer = {x,y,a:angle,time,link:Boolean(e.target.closest('a,button'))};
    root.classList.add('spinning');
    if (!frame) frame=requestAnimationFrame(draw);
  }

  switcher.addEventListener('click', () => {
    optedIn = !optedIn;
    try { localStorage.setItem('web-trail', optedIn ? 'on' : 'off'); } catch {}
    configure();
  });
  addEventListener('pointermove',move,{passive:true});
  addEventListener('resize',resize);
  addEventListener('blur',reset);
  addEventListener('pagehide',reset);
  addEventListener('keydown',e=>{ if (e.key==='Tab'||e.key==='Escape') reset(); });
  document.addEventListener('visibilitychange',reset);
  root.addEventListener('pointerleave',reset);
  document.addEventListener('pointerdown',e=>{if(e.pointerType !== 'mouse'||e.target.closest('[data-dialog]')) reset();});
  media.addEventListener('change',configure);
  configure();
}
webTrail();
