// Escenas animadas de la guía de bienvenida (sin imágenes: solo HTML/CSS/SVG + iconos de Lucide).
// Las animaciones solo corren en la diapositiva activa (.sl.act). Los estilos están en css/styles.css (sección "intro").
const INTRO_SCENES = (() => {
  const ic = (n, c = '', s = '') => `<i data-lucide="${n}" class="${c}" style="${s}"></i>`;
  // Confeti: [x, y, giro, retraso, color, forma] -> x/y en cqw respecto al centro
  const CONF = [[-34,-26,240,0,'#ff4b4b','r'],[-22,-34,-180,.08,'#ffc800','c'],[-8,-38,300,.04,'#1cb0f6','r'],[8,-36,-260,.12,'#ce82ff','c'],[22,-33,200,.02,'#58cc02','r'],[34,-24,-300,.1,'#ff9600','r'],
    [-38,-6,160,.06,'#ce82ff','c'],[38,-8,-200,.14,'#ff4b4b','c'],[-30,8,260,.09,'#58cc02','r'],[31,10,-150,.03,'#ffc800','r'],[-14,-22,-320,.16,'#ff9600','c'],[15,-20,280,.07,'#1cb0f6','c']];
  const s1 = `<div class="scene s1">
    <i class="s1-r r1"></i><i class="s1-r r2"></i>
    ${CONF.map(([x,y,r,d,c,f]) => `<i class="cf ${f}" style="--x:${x}cqw;--y:${y}cqw;--r:${r}deg;--d:${d}s;background:${c}"></i>`).join('')}
    <div class="s1-badge">${ic('hand', 's1-hand')}</div>
    ${ic('cloud', 's1-cloud')}${ic('sparkles', 'tw t1')}${ic('sparkles', 'tw t2')}${ic('star', 'tw t3')}
  </div>`;

  const card = (cls, p, n, lbl, col) => `<div class="s2-card ${cls}"><div class="s2-ring"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="none" stroke="${col}" stroke-opacity=".22" stroke-width="4.5"/><circle class="arc" cx="20" cy="20" r="16" fill="none" stroke="${col}" stroke-width="4.5" stroke-linecap="round" pathLength="100" style="--p:${p}" transform="rotate(-90 20 20)"/></svg><b style="color:${col}">${n}</b></div><span>${lbl}</span></div>`;
  const s2 = `<div class="scene s2">
    ${card('c1', 70, 12, 'días', '#58cc02')}${card('c2', 35, 3, 'días', '#1cb0f6')}
    <div class="s2-btn">${ic('plus')}<span>Crear</span></div>
    <div class="s2-save">${ic('cloud-upload')}<em>${ic('check')}</em></div>
    ${ic('pointer', 's2-hand')}
  </div>`;

  const s3 = `<div class="scene s3">
    <div class="s3-rays"></div>
    <div class="s3-chip k1">${ic('ban')}</div><div class="s3-chip k2">${ic('image')}</div><div class="s3-chip k3">${ic('palette')}</div><div class="s3-chip k4">${ic('hourglass')}</div>
    ${ic('crown', 's3-crown')}${ic('sparkles', 'tw t1')}${ic('sparkles', 'tw t2')}${ic('star', 'tw t3')}
    <svg class="s3-gift" viewBox="0 0 100 100">
      <rect x="22" y="48" width="56" height="38" rx="5" fill="#ce82ff"/><rect x="22" y="76" width="56" height="10" rx="5" fill="#a855d9"/><rect x="45" y="48" width="10" height="38" fill="#ffc800"/>
      <g class="lid"><rect x="17" y="35" width="66" height="15" rx="5" fill="#b86df0"/><rect x="45" y="35" width="10" height="15" fill="#ffd84d"/>
        <path d="M50 35C42 20 28 24 34 33 38 37 50 35 50 35ZM50 35C58 20 72 24 66 33 62 37 50 35 50 35Z" fill="#ffc800" stroke="#e5a800" stroke-width="2" stroke-linejoin="round"/></g>
    </svg>
    <div class="s3-pill">Gratis</div>
  </div>`;

  const s4 = `<div class="scene s4">
    <div class="s4-apps">${'<i></i>'.repeat(4)}</div><div class="s4-apps b">${'<i></i>'.repeat(4)}</div>
    <div class="s4-widget">
      <div class="s4-ring"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="none" stroke="#ff9600" stroke-opacity=".22" stroke-width="4.5"/><circle class="arc" cx="20" cy="20" r="16" fill="none" stroke="#ff9600" stroke-width="4.5" stroke-linecap="round" pathLength="100" style="--p:72" transform="rotate(-90 20 20)"/></svg><b>42</b><small>días</small></div>
      <div class="s4-info"><div class="s4-top">${ic('cloud')}<p>Mi cumpleaños</p></div><div class="s4-bar"><i></i></div><div class="s4-meta">${ic('clock')}<span class="s4-dot"></span></div></div>
    </div>
    ${ic('sparkles', 'tw t1')}${ic('sparkles', 'tw t2')}
  </div>`;
  return [s1, s2, s3, s4];
})();
