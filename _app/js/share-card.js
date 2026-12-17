// Imagen para compartir dibujada en <canvas>
function shareMenu() {
  if (!items.length) return toast('Primero crea un evento');
  open('Compartir', items.map(c => `<button class="box w-full p-4 mb-3 text-left" data-s="${c.id}">${esc(c.name)}</button>`).join(''));
  body.querySelectorAll('[data-s]').forEach(b => b.onclick = () => shareCard(items.find(c => c.id === b.dataset.s)));
}

async function shareCard(c) {
  const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1350;
  const x = cv.getContext('2d'), v = left(c), f = fraction(c);
  await document.fonts.load(`900 100px "${c.font}"`);
  const say = (t, px, y, color, font='Nunito', line=false) => {
    x.font = `900 ${px}px "${font}", sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
    if (line) { x.lineWidth = px*.18; x.lineJoin = 'round'; x.strokeStyle = edge(color); x.strokeText(t,540,y,960); }
    x.fillStyle = color; x.fillText(t,540,y,960);
  };
  const disc = r => { x.beginPath(); x.arc(540,660,r,0,7); };
  x.fillStyle = '#1b1032'; x.fillRect(0,0,1080,1350);
  say(T(c.mode==='up' ? 'Han pasado' : v[0]==='🎉' ? '¡Ya llegó!' : 'Faltan'), 110, 150, '#ffffff');
  const ring = c.style === 'ring', r = ring ? 330 : 400;
  x.save(); disc(r); x.clip();
  x.fillStyle = c.bg; x.fillRect(140,260,800,800);
  if (c.img) { const im = new Image(); im.src = c.img; await im.decode(); const s = Math.max(2*r/im.width, 2*r/im.height); x.drawImage(im, 540-im.width*s/2, 660-im.height*s/2, im.width*s, im.height*s); }
  if (c.style === 'liquid' || c.style === 'bubbles') {
    const top = 660-r+2*r*(1-f*.95);
    x.beginPath(); x.moveTo(540-r,660+r);
    for (let i = 0; i <= 2*r; i += 8) x.lineTo(540-r+i, top+Math.sin(i/45)*14);
    x.lineTo(540+r,660+r); x.fillStyle = c.bar; x.globalAlpha = c.img?.8:1; x.fill(); x.globalAlpha = 1;
    if (c.style === 'bubbles') for (let i = 0; i < 5; i++) { x.beginPath(); x.arc(540-r+r*(.35+i*.32), 660+r*(.7-i*.12), 18+i%3*9, 0, 7); x.fillStyle = '#fff9'; x.fill(); }
  }
  x.translate(540-r,660-r); x.scale(r/50,r/50); x.globalAlpha = .8;
  for (const p of shapes(c.style,f)) {
    const path = new Path2D(p.d);
    x.save(); x.globalAlpha = .8*(p.op??1);
    if (p.clip) x.clip(new Path2D(HG));
    if (p.line) { x.lineWidth = p.line; x.strokeStyle = c.bar; x.stroke(path); }
    else { x.fillStyle = c.bar; x.fill(path); }
    x.restore();
  }
  x.restore();
  if (ring) {
    x.lineWidth = 56; x.lineCap = 'round'; x.strokeStyle = c.bar;
    x.globalAlpha = .22; disc(380); x.stroke(); x.globalAlpha = 1;
    if (f) { x.beginPath(); x.arc(540,660,380,-Math.PI/2,-Math.PI/2+f*2*Math.PI); x.stroke(); }
  }
  const line = c.border !== false;
  say(v[0], 220, 610, c.num, c.font, line); say(T(v[1]), 80, 760, c.text, c.font, line); say(T(v[2]), 50, 840, c.text, c.font, line);
  say(T(c.mode==='up' ? 'desde' : 'para'), 70, 1140, '#b2a3d6'); say(c.name, 85, 1240, '#ffffff');

  open('Compartir', `<img class="w-full rounded-3xl mb-4" alt="Imagen del evento" src="${cv.toDataURL()}"><button class="btn w-full mb-4" id="dl"><i data-lucide="download"></i>Descargar imagen</button><button class="btn blue w-full" id="sh"><i data-lucide="share-2"></i>Compartir</button>`, shareMenu);
  cv.toBlob(blob => {
    $('#dl').onclick = () => download(blob, 'kumocount.png');
    $('#sh').onclick = () => {
      if (kcBridge.isEmbedded) return kcBridge.shareImage({ filename:'kumocount.png', base64:cv.toDataURL('image/png').split(',')[1], title:'KumoCount', lang:LANG, text:[T(c.mode==='up' ? 'Han pasado' : 'Faltan'), v[0], T(v[1]), T(c.mode==='up' ? 'desde' : 'para'), c.name].join(' ') }).catch(e => toast(e.message));
      const data = { files:[new File([blob],'kumocount.png',{type:'image/png'})] };
      if (navigator.canShare?.(data)) navigator.share(data).catch(()=>{});
      else toast('Este navegador no permite compartir. Usa Descargar.');
    };
  });
}
