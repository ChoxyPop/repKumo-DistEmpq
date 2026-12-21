// Dibujo de los círculos (4 estilos)
const wave = c => `<svg viewBox="0 0 400 200" preserveAspectRatio="none" style="top:0"><path fill="${c}" d="M0 10Q50 0 100 10T200 10T300 10T400 10V200H0Z"/></svg>`;
// Color de contorno: oscuro para textos claros y claro para textos oscuros
const edge = h => { const n = parseInt(h.slice(1),16); return .299*(n>>16)+.587*(n>>8&255)+.114*(n&255) > 150 ? '#1b1032' : '#ffffff'; };

// Figuras de batería y reloj de arena. f va de 1 (falta todo) a 0 (terminó).
// Se usan igual en pantalla y en la imagen para compartir.
// Silueta circular del reloj de arena
const HG = 'M0 0H100C100 30 54 40 54 50C54 60 100 70 100 100H0C0 70 46 60 46 50C46 40 0 30 0 0Z';
document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute"><clipPath id="hg"><path d="${HG}"/></clipPath></svg>`);
function shapes(style, f) {
  if (style === 'battery') // 5 niveles que llenan todo el círculo
    return [0,1,2,3,4].map(i => ({ d:`M0 ${82-i*18}H100V${97-i*18}H0Z`, op: i < Math.ceil(f*5) ? 1 : .18 }));
  if (style === 'hourglass') {
    const g = 1-f;
    const list = [
      { d:HG, op:.2 },
      { d:`M0 ${50-46*f}H100V50H0Z`, clip:true },
      { d:`M0 100V${100-30*g}Q50 ${100-64*g} 100 ${100-30*g}V100Z`, clip:true }];
    if (f > 0) list.push({ d:'M50 48V98', line:2, fall:true });
    return list;
  }
  return [];
}
const BUBBLES = [18,34,52,68,80].map((x,i) => `<i class="bub" style="left:${x}%;width:${5+i%3*2}cqw;height:${5+i%3*2}cqw;bottom:${20+i*7}%;animation-delay:-${i*.7}s"></i>`).join('');

function circle(c) {
  const ring = c.style === 'ring';
  const border = c.border !== false;
  const span = (cls, color) => `<span class="${cls}" style="color:${color};--o:${edge(color)};${border?'':'text-shadow:0 2px 4px #0006'}"></span>`;
  return `<div class="circle ${ring?'ring':''} ${c.flip?'flip':''} ${c.hideUnit?'nolbl':''}">
  ${ring?`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="none" stroke="${c.bar}" stroke-opacity=".22" stroke-width="7"/><circle class="arc ${c.mode==='up'?'spin':''}" cx="50" cy="50" r="45" fill="none" stroke="${c.bar}" stroke-width="7" stroke-linecap="round" pathLength="100" stroke-dasharray="${c.mode==='up'?'28 72':'100'}"/></svg>`:''}
  <div class="face" style="background-color:${c.bg};${c.img?`background-image:url(${c.img});`:''}">
    ${c.style==='liquid'||c.style==='bubbles'?`<div class="liq" style="top:100%;opacity:${c.img?.8:1}">${wave(c.bar)}${wave(c.bar)}${c.style==='bubbles'?BUBBLES:''}</div>`:''}
    <svg class="fig absolute inset-0 w-full h-full opacity-80" viewBox="0 0 100 100"></svg>
  </div>
  <div class="txt" style="font-family:'${c.font}',sans-serif">${span('num',c.num)}${span('unit',c.text)}${span('sub',c.text)}</div></div>`;
}

// Fracción de tiempo que falta (entre 0 y 1)
// Desde cuándo empieza a bajar la barra: 'created' (al crear), 'd:30' (30 días antes de la fecha) o 'date:AAAA-MM-DD'
function progressStart(c, o) {
  const p = c.pstart || 'created';
  if (p.startsWith('d:')) return +o.t - (+p.slice(2) || 1)*864e5;
  if (p.startsWith('date:')) return +new Date(p.slice(5)) || o.prev;
  return o.prev;
}
function fraction(c) {
  if (!c.date) return 0;
  if (c.mode === 'up') return .55; // 'Desde': nivel fijo (anillo giratorio) en vez de una barra casi vacía
  const o = occ(c);
  return Math.max(0, Math.min(1, (o.t-Date.now())/(o.t-progressStart(c,o)||1))) || 0;
}

function update(el, c) {
  const f = fraction(c);
  const v = c.date ? left(c) : ['?','elige fecha',''];
  // Referencias guardadas (si el contenido se volvió a dibujar, se buscan de nuevo) y salida rápida si nada cambió
  let q = el._q; if (!q || !q.n.isConnected) { q = el._q = { n: el.querySelector('.num'), u: el.querySelector('.unit'), s: el.querySelector('.sub'), arc: el.querySelector('.arc'), liq: el.querySelector('.liq'), fg: el.querySelector('.fig') }; el._k = ''; }
  const key = v.join('|') + '|' + f.toFixed(4) + '|' + (c.mode || '');
  if (el._k === key) return; el._k = key;
  [q.n, q.u, q.s].forEach((n, i) => { if (n.textContent !== v[i]) n.textContent = v[i]; });
  const arc = q.arc, liq = q.liq;
  if (arc && c.mode !== 'up') { arc.style.strokeDashoffset = 100-f*100; arc.style.opacity = f?1:0; }
  if (liq) liq.style.top = (100-f*95)+'%';
  const fg = q.fg, h = shapes(c.style, f).map(p => `<path d="${p.d}" class="${p.fall?'fall':''}" fill="${p.line?'none':c.bar}" stroke="${p.line?c.bar:'none'}" stroke-width="${p.line||0}" stroke-linejoin="round" opacity="${p.op??1}" ${p.clip?'clip-path="url(#hg)"':''}/>`).join(''); if (fg._h !== h) { fg.innerHTML = h; fg._h = h; }
}
