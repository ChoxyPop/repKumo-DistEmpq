// Imagen para compartir dibujada en <canvas>
function shareMenu() {
  if (!items.length) return toast('Primero crea un evento');
  open('Compartir', items.map(c => `<button class="box w-full p-4 mb-3 text-left" data-s="${c.id}">${esc(c.name)}</button>`).join(''));
  body.querySelectorAll('[data-s]').forEach(b => b.onclick = () => shareCard(items.find(c => c.id === b.dataset.s)));
}

// --- Opciones de la imagen (se recuerdan) ---
const SHARE_BG = [['dark','Oscuro'],['grad','Degradado'],['circles','Círculos'],['dots','Puntos'],['party','Fiesta'],['light','Claro']];
const SHARE_FMT = [['classic','Clásico'],['name','Nombre arriba'],['party','Celebración']];
const SHARE_ICONS = {
  gift:['M20 12v10H4V12','M2 7h20v5H2z','M12 22V7','M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z','M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z'],
  sparkles:['M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z','M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z','M5 3l.6 1.4L7 5l-1.4.6L5 7l-.6-1.4L3 5l1.4-.6z'],
  heart:['M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z'],
  star:['M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'],
  rocket:['M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z','m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z','M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0','M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5'],
  bell:['M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9','M10.3 21a1.94 1.94 0 0 0 3.4 0']
};
const SHARE_ICON_NAMES = { gift:'Regalo', sparkles:'Destellos', heart:'Corazón', star:'Estrella', rocket:'Cohete', bell:'Campana' };
const shareOpt = () => ({ bg:'dark', fmt:'classic', icon:'gift', ...load('shareopt', {}) });
const mix = (h, k) => { const n = parseInt(h.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k))); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; };
const hsh = s => { let h = 7; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return () => (h = (h * 1664525 + 1013904223) >>> 0) / 4294967296; };

async function drawShare(c, o) {
  const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1350;
  const x = cv.getContext('2d'), v = left(c), f = fraction(c), light = o.bg === 'light';
  await document.fonts.load(`900 100px "${c.font}"`);
  const ink = light ? '#3b2a5e' : '#ffffff', soft = light ? '#8a7aa8' : '#b2a3d6', rnd = hsh(c.id + o.bg);
  const say = (t, px, y, color, font = 'Nunito', line = false) => {
    x.font = `900 ${px}px "${font}", sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
    if (line) { x.lineWidth = px * .18; x.lineJoin = 'round'; x.strokeStyle = edge(color); x.strokeText(t, 540, y, 960); }
    x.fillStyle = color; x.fillText(t, 540, y, 960);
  };
  // texto en varias líneas (máx. 2), centrado
  const wrap = (t, px, y, color, max = 2) => {
    x.font = `900 ${px}px Nunito, sans-serif`; const w = t.split(' '), L = []; let cur = '';
    for (const p of w) { const n = cur ? cur + ' ' + p : p; if (x.measureText(n).width > 900 && cur) { L.push(cur); cur = p; } else cur = n; }
    L.push(cur); const ls = L.slice(0, max); if (L.length > max) ls[max - 1] = ls[max - 1].replace(/.{1,3}$/, '…');
    ls.forEach((l, i) => say(l, px, y + (i - (ls.length - 1) / 2) * px * 1.1, color));
  };
  // --- fondo ---
  if (light) { const g = x.createLinearGradient(0, 0, 0, 1350); g.addColorStop(0, '#f7f1ff'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; }
  else if (o.bg === 'grad') { const g = x.createLinearGradient(0, 0, 0, 1350); g.addColorStop(0, mix(c.bar, -.55)); g.addColorStop(1, '#1b1032'); x.fillStyle = g; }
  else x.fillStyle = '#1b1032';
  x.fillRect(0, 0, 1080, 1350);
  if (o.bg === 'circles') {
    [[900, 180, 330, .16], [120, 1180, 380, .13], [980, 1250, 190, .1], [90, 120, 150, .1]].forEach(([cx, cy, r, a]) => { x.globalAlpha = a; x.fillStyle = c.bar; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); });
    x.globalAlpha = .06; x.strokeStyle = '#fff'; x.lineWidth = 36; x.beginPath(); x.arc(540, 660, 560, 0, 7); x.stroke(); x.globalAlpha = 1;
  }
  if (o.bg === 'dots') { x.globalAlpha = .08; x.fillStyle = '#fff'; for (let yy = 30; yy < 1370; yy += 70) for (let xx = (yy / 70 % 2) * 35; xx < 1100; xx += 70) { x.beginPath(); x.arc(xx, yy, 7, 0, 7); x.fill(); } x.globalAlpha = 1; }
  if (o.bg === 'party') {
    const cols = [c.bar, '#ffc800', '#ff6fae', '#1cb0f6', '#ce82ff', '#ffffff'];
    for (let i = 0; i < 70; i++) { x.save(); x.translate(rnd() * 1080, rnd() * 1350); x.rotate(rnd() * 6.3); x.globalAlpha = .55; x.fillStyle = cols[i % cols.length]; const w = 14 + rnd() * 16, h = 26 + rnd() * 20; if (i % 3) x.fillRect(-w / 2, -h / 2, w, h); else { x.beginPath(); x.arc(0, 0, w / 2 + 3, 0, 7); x.fill(); } x.restore(); }
    x.globalAlpha = 1;
  }
  const iconAt = (name, cx, cy, size, color) => {
    x.save(); x.translate(cx - size / 2, cy - size / 2); x.scale(size / 24, size / 24); x.strokeStyle = color; x.lineWidth = 2; x.lineCap = 'round'; x.lineJoin = 'round';
    for (const d of SHARE_ICONS[name] || []) x.stroke(new Path2D(d)); x.restore();
  };
  // --- cabecera según el formato ---
  const done = v[0] === '🎉', up = c.mode === 'up';
  if (o.fmt === 'name') wrap(c.name, 96, 150, ink);
  else if (o.fmt === 'party') {
    x.fillStyle = mix(c.bar, -.25); x.beginPath(); x.arc(540, 105, 74, 0, 7); x.fill();
    x.fillStyle = c.bar; x.beginPath(); x.arc(540, 96, 74, 0, 7); x.fill();
    iconAt(o.icon, 540, 96, 84, edge(c.bar));
    say(T(up ? 'Han pasado' : done ? '¡Ya llegó!' : '¡Se acerca!'), 76, 232, ink);
  } else say(T(up ? 'Han pasado' : done ? '¡Ya llegó!' : 'Faltan'), 110, 150, ink);
  // --- círculo del evento ---
  const ring = c.style === 'ring', r = ring ? 330 : 400, CY = o.fmt === 'party' ? 700 : 660;
  const disc = rr => { x.beginPath(); x.arc(540, CY, rr, 0, 7); };
  x.save(); disc(r); x.clip();
  x.fillStyle = c.bg; x.fillRect(140, CY - 400, 800, 800);
  if (c.img) { const im = new Image(); im.src = c.img; await im.decode(); const s = Math.max(2 * r / im.width, 2 * r / im.height); x.drawImage(im, 540 - im.width * s / 2, CY - im.height * s / 2, im.width * s, im.height * s); }
  if (c.style === 'liquid' || c.style === 'bubbles') {
    const top = CY - r + 2 * r * (1 - f * .95);
    x.beginPath(); x.moveTo(540 - r, CY + r);
    for (let i = 0; i <= 2 * r; i += 8) x.lineTo(540 - r + i, top + Math.sin(i / 45) * 14);
    x.lineTo(540 + r, CY + r); x.fillStyle = c.bar; x.globalAlpha = c.img ? .8 : 1; x.fill(); x.globalAlpha = 1;
    if (c.style === 'bubbles') for (let i = 0; i < 5; i++) { x.beginPath(); x.arc(540 - r + r * (.35 + i * .32), CY + r * (.7 - i * .12), 18 + i % 3 * 9, 0, 7); x.fillStyle = '#fff9'; x.fill(); }
  }
  x.translate(540 - r, CY - r); x.scale(r / 50, r / 50); x.globalAlpha = .8;
  for (const p of shapes(c.style, f)) {
    const path = new Path2D(p.d);
    x.save(); x.globalAlpha = .8 * (p.op ?? 1);
    if (p.clip) x.clip(new Path2D(HG));
    if (p.line) { x.lineWidth = p.line; x.strokeStyle = c.bar; x.stroke(path); } else { x.fillStyle = c.bar; x.fill(path); }
    x.restore();
  }
  x.restore();
  if (ring) {
    x.lineWidth = 56; x.lineCap = 'round'; x.strokeStyle = c.bar;
    x.globalAlpha = .22; disc(380); x.stroke(); x.globalAlpha = 1;
    if (f) { x.beginPath(); x.arc(540, CY, 380, -Math.PI / 2, -Math.PI / 2 + (c.flip ? -1 : 1) * f * 2 * Math.PI, !!c.flip); x.stroke(); }
  }
  const line = c.border !== false;
  say(v[0], 220, CY - 50, c.num, c.font, line);
  if (!c.hideUnit) say(T(v[1]), 80, CY + 100, c.text, c.font, line);
  say(T(v[2]), 50, c.hideUnit ? CY + 100 : CY + 180, c.text, c.font, line);
  // --- pie según el formato ---
  if (o.fmt === 'classic') { say(T(up ? 'desde' : 'para'), 70, 1140, soft); say(c.name, 85, 1240, ink); }
  else if (o.fmt === 'name') { say(T(up ? 'Han pasado' : done ? '¡Ya llegó!' : 'Faltan') + ' ' + (done ? '' : v[0] + ' ' + T(v[1])), 70, 1170, soft); }
  else wrap(c.name, 92, 1200, ink);
  x.globalAlpha = .45; say('KumoCount', 38, 1312, soft); x.globalAlpha = 1;
  return cv;
}

async function shareCard(c) {
  let o = shareOpt(), cv, blob;
  const chip = (k, id, l) => `<button class="btn ghost !px-3 !py-2 text-xs ${o[k] === id ? 'on' : ''}" data-o="${k}" data-v="${id}">${l}</button>`;
  const controls = () => `<p class="mt-1 mb-2 text-sm" style="color:var(--mu)">Fondo</p><div class="flex flex-wrap gap-2 mb-3">${SHARE_BG.map(([id, l]) => chip('bg', id, l)).join('')}</div>
    <p class="mb-2 text-sm" style="color:var(--mu)">Formato</p><div class="flex flex-wrap gap-2 mb-3">${SHARE_FMT.map(([id, l]) => chip('fmt', id, l)).join('')}</div>
    ${o.fmt === 'party' ? `<p class="mb-2 text-sm" style="color:var(--mu)">Icono</p><div class="flex flex-wrap gap-2 mb-3">${Object.entries(SHARE_ICON_NAMES).map(([id, l]) => chip('icon', id, l)).join('')}</div>` : ''}`;
  async function redraw() {
    cv = await drawShare(c, o); blob = await new Promise(r => cv.toBlob(r, 'image/png'));
    $('#shimg').src = cv.toDataURL(); $('#shopt').innerHTML = controls(); icons();
    body.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { o = { ...o, [b.dataset.o]: b.dataset.v }; save('shareopt', o); redraw(); });
  }
  open('Compartir', `<img id="shimg" class="w-full rounded-3xl mb-4" alt="Imagen del evento"><div id="shopt"></div><button class="btn w-full mb-4 mt-2" id="dl"><i data-lucide="download"></i>Descargar imagen</button><button class="btn blue w-full" id="sh"><i data-lucide="share-2"></i>Compartir</button>`, shareMenu);
  $('#dl').onclick = () => download(blob, 'kumocount.png');
  $('#sh').onclick = () => {
    const v = left(c);
    if (kcBridge.isEmbedded) return kcBridge.shareImage({ filename:'kumocount.png', base64:cv.toDataURL('image/png').split(',')[1], title:'KumoCount', lang:LANG, text:[T(c.mode==='up' ? 'Han pasado' : 'Faltan'), v[0], T(v[1]), T(c.mode==='up' ? 'desde' : 'para'), c.name].join(' ') }).catch(e => toast(e.message));
    const data = { files:[new File([blob],'kumocount.png',{type:'image/png'})] };
    if (navigator.canShare?.(data)) navigator.share(data).catch(()=>{});
    else toast('Este navegador no permite compartir. Usa Descargar.');
  };
  await redraw();
}
