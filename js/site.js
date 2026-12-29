// ===== Configuración: cambia estos enlaces =====
const KOFI = 'https://ko-fi.com/choxypop';
const FORM_URL = 'https://script.google.com/macros/s/AKfycbwNz4tI4todN3qgEKkn5WNDzZoqeFYfw3O9ZnZ3aus0sHYWtagJhmMgHDHVsvxBdi8t4g/exec';
const $ = s => document.querySelector(s);
const icon = n => `<i data-lucide="${n}"></i>`;

// ----- Encabezado y pie (se repiten en todas las páginas) -----
$('#hdr').innerHTML = `<div class="max-w-5xl mx-auto px-5 py-3 flex items-center gap-3">
 <a href="/" class="flex items-center gap-2 mr-auto text-xl font-black no-underline"><img src="img/icono.svg" alt="KumoCount" class="h-10 w-auto" onerror="this.remove()"><span class="hidden sm:inline text-[#58cc02]">KumoCount</span></a>
 <a href="/contacto" class="btn ghost !py-2 !px-3 text-sm" aria-label="Contacto">${icon('mail')}<span class="hidden sm:inline">Contacto</span></a>
 <button id="lang" class="btn ghost !py-2 !px-3 text-sm" aria-label="Language">${icon('languages')}<span>${LANG === 'en' ? 'ES' : 'EN'}</span></button>
 <button id="theme" class="btn ghost !py-2 !px-3" aria-label="Cambiar tema">${icon('moon')}</button>
 <a href="/prueba-cerrada" class="btn !py-2 text-sm">${icon('smartphone')}<span class="hidden sm:inline">Descargar app</span></a></div>`;
$('#ftr').innerHTML = `<div class="max-w-5xl mx-auto px-5 py-10 mt-10 border-t-2 text-center space-y-4" style="border-color:var(--line)">
 <div class="flex flex-wrap justify-center gap-x-6 gap-y-2"><a href="/terminos">Términos y condiciones</a><a href="/privacidad">Política de privacidad</a><a href="/licencias">Licencias</a><a href="/contacto">Contacto</a><a href="${KOFI}" target="_blank" rel="noopener">Ko-fi</a></div>
 <p class="mute">Hecho con cariño por ChoxyPop · © ${new Date().getFullYear()} KumoCount</p></div>`;
for (const [id, url] of [['kofi', KOFI]]) { const a = $('#' + id); if (a) a.href = url; }

$('#lang').onclick = () => setLang(LANG === 'en' ? 'es' : 'en');
// Los textos legales solo existen en español por ahora
if (LANG === 'en' && document.querySelector('.legal')) document.querySelector('.legal').insertAdjacentHTML('afterbegin', '<p class="box p-3 mb-4 text-sm">These legal texts are currently available in Spanish only.</p>');

// ----- Tema claro / oscuro -----
$('#theme').onclick = () => {
  const dark = document.documentElement.dataset.theme !== 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  try { localStorage.setItem('kc_theme', dark ? 'dark' : 'light'); } catch {}
};

// ----- Círculos (mismos 5 estilos de la app) -----
const edge = h => { const n = parseInt(h.slice(1), 16); return .299*(n>>16)+.587*(n>>8&255)+.114*(n&255) > 150 ? '#131f24' : '#fff'; };
const wave = c => `<svg viewBox="0 0 400 200" preserveAspectRatio="none"><path fill="${c}" d="M0 10Q50 0 100 10T200 10T300 10T400 10V200H0Z"/></svg>`;
const HG = 'M0 0H100C100 30 54 40 54 50C54 60 100 70 100 100H0C0 70 46 60 46 50C46 40 0 30 0 0Z';
document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute"><clipPath id="hg"><path d="${HG}"/></clipPath></svg>`);
const BUBBLES = [18,34,52,68,80].map((x,i) => `<i class="bub" style="left:${x}%;width:${5+i%3*2}cqw;height:${5+i%3*2}cqw;bottom:${20+i*7}%;animation-delay:-${i*.7}s"></i>`).join('');
function shapes(style, f) {
  if (style === 'battery') return [0,1,2,3,4].map(i => ({ d:`M0 ${82-i*18}H100V${97-i*18}H0Z`, op: i < Math.ceil(f*5) ? 1 : .18 }));
  if (style !== 'hourglass') return [];
  const g = 1-f;
  return [{ d:HG, op:.2 }, { d:`M0 ${50-46*f}H100V50H0Z`, clip:1 }, { d:`M0 100V${100-30*g}Q50 ${100-64*g} 100 ${100-30*g}V100Z`, clip:1 }, { d:'M50 48V98', line:2, fall:1 }];
}
// c = { style, bar, bg, nc (color número), tc (color texto), f (0-1), n, unit, sub }
function drawCircle(el, c, animate = true) {
  const ring = c.style === 'ring', wet = c.style === 'liquid' || c.style === 'bubbles', f = c.f;
  const sp = (k, t, col) => `<span class="${k}" style="color:${col};--o:${edge(col)}">${t}</span>`;
  const paths = shapes(c.style, f).map(p => `<path d="${p.d}" class="${p.fall?'fall':''}" fill="${p.line?'none':c.bar}" stroke="${p.line?c.bar:'none'}" stroke-width="${p.line||0}" opacity="${p.op??1}" ${p.clip?'clip-path="url(#hg)"':''}/>`).join('');
  el.innerHTML = `<div class="circle ${ring?'ring':''}">
   ${ring ? `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="none" stroke="${c.bar}" stroke-opacity=".22" stroke-width="7"/><circle class="arc" cx="50" cy="50" r="45" fill="none" stroke="${c.bar}" stroke-width="7" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${animate?100:100-f*100}"/></svg>` : ''}
   <div class="face" style="background:${c.bg}">${wet ? `<div class="liq" style="top:${animate?100:100-f*95}%">${wave(c.bar)}${wave(c.bar)}${c.style==='bubbles'?BUBBLES:''}</div>` : ''}<svg class="fig" viewBox="0 0 100 100">${paths}</svg></div>
   <div class="txt">${sp('num',c.n,c.nc)}${sp('unit',c.unit,c.tc)}${c.sub?sp('sub',c.sub,c.tc):''}</div></div>`;
  if (animate) setTimeout(() => {
    const arc = el.querySelector('.arc'), liq = el.querySelector('.liq');
    if (arc) arc.style.strokeDashoffset = 100 - f*100;
    if (liq) liq.style.top = (100 - f*95) + '%';
  }, 300);
}
// Círculos de ejemplo escritos en el HTML con data-*
document.querySelectorAll('[data-demo]').forEach(el => { const d = el.dataset; drawCircle(el, { style:d.style, bar:d.bar, bg:d.bg, nc:d.nc, tc:d.tc, f:+d.f, n:d.n, unit:d.unit, sub:d.sub }); });

// ----- Vista previa interactiva (como al crear un evento en la app) -----
const pv = $('#pv');
if (pv) {
  const st = { style:'liquid', bar:'#1cb0f6', bg:'#ffffff', f:.65 };
  const STYLES = [['ring','Barra','circle-dashed'],['liquid','Líquido','waves'],['bubbles','Burbujas','droplets'],['battery','Batería','battery-full'],['hourglass','Arena','hourglass']];
  const dots = (k, list) => list.map(c => `<button class="dot" data-k="${k}" data-v="${c}" style="background:${c}" aria-label="Color ${c}"></button>`).join('');
  pv.innerHTML = `<p class="text-center text-sm mute flex gap-2 justify-center items-center">${icon('eye')}Vista previa · pruébala</p>
   <div id="pvc" class="w-56 mx-auto my-3"></div><p class="text-center font-black text-lg">Mi cumpleaños</p>
   <div class="grid grid-cols-5 gap-2 mt-4">${STYLES.map(([v,l,i]) => `<button class="btn ghost !px-0 !py-2 text-xs flex-col" data-style="${v}">${icon(i)}${l}</button>`).join('')}</div>
   <div class="flex flex-wrap justify-center items-center gap-2 mt-5">${dots('bar',['#58cc02','#1cb0f6','#ff9600','#ff4b4b','#ffc800','#ff6fae'])}<span class="w-2"></span>${dots('bg',['#ffffff','#eef4f7','#1f2f36'])}</div>
   <label class="block mt-4 text-sm mute">Progreso<input id="pvf" type="range" min="5" max="100" value="65" aria-label="Progreso del evento"></label>`;
  const draw = () => {
    const dark = st.bg === '#1f2f36', n = Math.max(1, Math.round(st.f*120));
    drawCircle($('#pvc'), { style:st.style, bar:st.bar, bg:st.bg, nc:dark?'#ffffff':st.bar, tc:dark?'#d5f3ff':'#777777', f:st.f, n, unit:n===1?'día':'días', sub:'3 horas' }, false);
    pv.querySelectorAll('[data-style]').forEach(b => b.classList.toggle('on', b.dataset.style === st.style));
    pv.querySelectorAll('.dot').forEach(b => b.classList.toggle('pick', b.dataset.v === st[b.dataset.k]));
  };
  pv.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.style) st.style = b.dataset.style; if (b.dataset.k) st[b.dataset.k] = b.dataset.v; draw(); };
  $('#pvf').oninput = e => { st.f = e.target.value/100; draw(); };
  draw();
}

// ----- Aparición suave al hacer scroll -----
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 80 + 'ms'; io.observe(el); });

// ----- Formulario de contacto (Google Apps Script) -----
const form = $('#form');
if (form) form.onsubmit = async e => {
  e.preventDefault();
  const status = $('#status'), btn = $('#send'), f = new FormData(form);
  const say = (msg, color) => { status.style.color = color; status.textContent = msg; };
  if (f.get('web')) return; // trampa para bots
  if (!form.checkValidity()) return say('Completa todos los campos con un correo válido.', '#ff4b4b');
  const token = f.get('cf-turnstile-response');   // lo agrega Turnstile dentro del formulario al resolverse
  if (!token) return say('Completa la verificación de seguridad (captcha) antes de enviar.', '#ff4b4b');
  btn.disabled = true; say('Enviando…', 'var(--mu)');
  try {
    // El script espera: email, asunto, mensaje y el token del captcha. Se manda en el cuerpo como texto simple.
    const res = await fetch(FORM_URL, { method: 'POST', redirect: 'follow', body: new URLSearchParams({ email: f.get('email'), asunto: f.get('asunto'), mensaje: f.get('mensaje'), 'cf-turnstile-response': token }) });
    const text = (await res.text()).trim();
    if (!text.startsWith('Success')) throw new Error(text);
    say('¡Mensaje enviado! Te responderemos pronto.', '#58cc02'); form.reset();
  } catch (err) {
    const m = String(err.message || '');
    // Si el script respondió con un error propio (captcha, permisos...), se muestra el motivo; si no, mensaje genérico
    say(/^Error: /.test(m) ? m : 'No se pudo enviar. Escríbenos a kumocount@choxypop.com o por WhatsApp.', '#ff4b4b');
    console.error('Formulario:', m);
  }
  window.turnstile?.reset();   // el token es de un solo uso: hay que pedir uno nuevo tras cada intento
  btn.disabled = false;
};
if (window.lucide) lucide.createIcons();

// ----- Bolas de colores del fondo (como en la app) -----
document.body.insertAdjacentHTML('afterbegin', [
  ['#58cc02', 160, '-4rem', '6rem', 'left'], ['#1cb0f6', 224, '-6rem', '33%', 'right'],
  ['#ffc800', 112, '1.5rem', '4rem', 'left', 1], ['#1cb0f6', 64, '2.5rem', '5rem', 'right']
].map(([c, s, x, y, side, bottom], i) => `<div class="deco float" style="width:${s}px;height:${s}px;background:${c};${side}:${x};${bottom ? 'bottom' : 'top'}:${y};animation-delay:-${i}s"></div>`).join(''));

// ----- Kumo: aparece donde haya un [data-kumo] -----
// data-kumo="texto del globo" · data-mood="open|happy|wink"
if (typeof kcMascot !== 'undefined') document.querySelectorAll('[data-kumo]').forEach(box => {
  const msc = box.querySelector('.kmasc'), bub = box.querySelector('.kbub');
  const m = kcMascot.mount(msc, { bg: false, ring: '#58cc02', track: 'rgba(88,204,2,.22)', mood: 'open', progress: .7, idle: true });
  const lines = (box.dataset.kumo || '').split('|').map(t => T(t));
  let n = 0, job = 0;
  const say = txt => { const id = ++job; bub.textContent = ''; let i = 0; m.talk && m.talk(Math.min(2200, txt.length * 45));
    (function step() { if (id !== job) return; bub.textContent = txt.slice(0, ++i); if (i < txt.length) setTimeout(step, 28); })(); };
  const first = () => say(lines[0]);
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); setTimeout(() => { m.wink && m.wink(); setTimeout(first, 500); }, 300); } }).observe(box);
  msc.onclick = () => { n = (n + 1) % lines.length; (n % 2 ? m.wink : m.bounce)(); say(lines[n]); };
  if (box.hasAttribute('data-look')) addEventListener('pointermove', e => { const r = msc.getBoundingClientRect(); m.look(Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / 300))); }, { passive: true });
});

// Kumo grande de la sección "Conoce a Kumo": guiña al tocarlo
if (typeof kcMascot !== 'undefined') document.querySelectorAll('[data-kmain]').forEach(el => {
  const m = kcMascot.mount(el, { bg: false, ring: '#58cc02', track: 'rgba(88,204,2,.22)', mood: 'open', progress: 0, idle: true }); let k = 0;
  el.style.cursor = 'pointer'; el.onclick = () => { (k++ % 2 ? m.bounce : m.wink)(); };
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); m.progress(.7, 1400); } }).observe(el);   // el aro llega a 70 %, como en el logo
});
