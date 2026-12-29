// KumoCount · personaje (círculo con cara + barra). Dibujo propio en SVG, sin imágenes.
//   kcMascot.svg({bg:true|false, ring:'#fff', track:'rgba(255,255,255,.28)', mood:'happy', progress:.708})  → texto SVG
//   const m = kcMascot.mount(elemento, {mood:'open', bg:false, ring:'#58cc02', track:'#d9f0c4', progress:.7})
//   m.mood('open'|'happy'|'wink'|'look')   cambia la expresión (con transición suave)
//   m.look(-1..1)                           mira a izquierda/derecha (solo con mood 'open' o 'look')
//   m.progress(0..1, ms)                    llena la barra (animado)
//   m.spin(ms)                              da una vuelta con la barra
// Pensado también como guía para la pantalla de inicio (m.mood('wink') para el guiño).
const kcMascot = (() => {
  const C = 2 * Math.PI * 384;   // largo de la barra (radio 384 en un lienzo de 1024)
  const CSS = `.kcm{display:block;width:100%;height:100%}
.kcm .eo,.kcm .eh,.kcm .mo,.kcm .mc{transition:opacity .16s}
.kcm .eo,.kcm .eh,.kcm .mo{opacity:0}.kcm .mc{opacity:1}
.kcm[data-mood=open] .eo,.kcm[data-mood=look] .eo{opacity:1}
.kcm[data-mood=open] .mc,.kcm[data-mood=look] .mc{opacity:1}
.kcm[data-mood=happy] .eh,.kcm[data-mood=happy] .mo{opacity:1}.kcm[data-mood=happy] .mc{opacity:0}
.kcm[data-mood=wink] .mo{opacity:1}.kcm[data-mood=wink] .mc{opacity:0}
.kcm[data-mood=wink] .eo.l{opacity:1}.kcm[data-mood=wink] .eh.r{opacity:1}
.kcm[data-mood=wink] .eo.r{opacity:0}
.kcm .pu{transition:transform .25s cubic-bezier(.3,1.4,.5,1)}
.kcm .face{transform-origin:512px 512px}
@media (prefers-reduced-motion:reduce){.kcm *{transition:none!important}}`;
  let cssDone = false;
  function ensureCss() { if (cssDone) return; cssDone = true; const s = document.createElement('style'); s.textContent = CSS; document.head.append(s); }

  function svg(o = {}) {
    const { bg = true, ring = '#fff', track = 'rgba(255,255,255,.28)', mood = 'happy', progress = 255 / 360, bgColor = '#5ccf00' } = o;
    return `<svg class="kcm" data-mood="${mood}" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="KumoCount">
${bg ? `<rect width="1024" height="1024" fill="${bgColor}"/>` : ''}
<g class="rg" style="transform-origin:512px 512px;transform:rotate(-90deg)">
 <circle cx="512" cy="512" r="384" fill="none" stroke="${track}" stroke-width="104"/>
 <circle class="pg" cx="512" cy="512" r="384" fill="none" stroke="${ring}" stroke-width="104" stroke-linecap="round" stroke-dasharray="${(progress * C).toFixed(1)} ${C.toFixed(1)}"/>
</g>
<g class="face">
 <circle cx="512" cy="512" r="300" fill="#f7f7f7" stroke="#e3e3e3" stroke-width="8"/>
 <g class="ch" fill="none" stroke="#e6e6e6" stroke-width="14" stroke-linecap="round"><path d="M270 558q27-20 54 0"/><path d="M700 558q27-20 54 0"/></g>
 <g class="eo l" style="transform-box:fill-box;transform-origin:center"><ellipse cx="368" cy="490" rx="25" ry="38" fill="#2b2b2b"/><g class="pu"><circle cx="377" cy="473" r="9" fill="#fff"/></g></g>
 <g class="eo r" style="transform-box:fill-box;transform-origin:center"><ellipse cx="656" cy="490" rx="25" ry="38" fill="#2b2b2b"/><g class="pu"><circle cx="665" cy="473" r="9" fill="#fff"/></g></g>
 <path class="eh l" d="M314 510C330 458 408 458 424 510" fill="none" stroke="#2b2b2b" stroke-width="24" stroke-linecap="round"/>
 <path class="eh r" d="M600 510C616 458 694 458 710 510" fill="none" stroke="#2b2b2b" stroke-width="24" stroke-linecap="round"/>
 <path class="mc" d="M470 546Q512 588 554 546" fill="none" stroke="#2b2b2b" stroke-width="20" stroke-linecap="round"/>
 <path class="mo" d="M458 526Q470 514 490 521Q512 529 534 521Q554 514 566 526C570 562 552 596 512 596C472 596 454 562 458 526Z" fill="#3a3a3a"/>
</g></svg>`;
  }

  function mount(el, o = {}) {
    ensureCss(); el.innerHTML = svg(o);
    const s = el.querySelector('svg'), rg = s.querySelector('.rg'), pg = s.querySelector('.pg'), face = s.querySelector('.face');
    let p = o.progress ?? 255 / 360, raf = 0;
    const setP = v => pg.setAttribute('stroke-dasharray', (Math.max(0.0001, v) * C).toFixed(1) + ' ' + C.toFixed(1));
    const tween = (ms, f) => { cancelAnimationFrame(raf); const t0 = performance.now(); const step = t => { const k = Math.min(1, (t - t0) / ms); f(1 - Math.pow(1 - k, 3)); if (k < 1) raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); };
        // --- animaciones fluidas (Web Animations): squash & stretch, ojos que se cierran y se dibujan, boca que se abre con rebote ---
    const q = c => s.querySelector(c), eoL = q('.eo.l'), eoR = q('.eo.r'), ehL = q('.eh.l'), ehR = q('.eh.r'), mc = q('.mc'), mo = q('.mo');
    const LEN = ehR.getTotalLength ? ehR.getTotalLength() : 140;
    [ehL, ehR].forEach(e => { e.style.strokeDasharray = LEN; });
    const A = (el, kf, o) => el.animate(kf, { fill: 'forwards', easing: 'ease-in-out', ...o });
    let seq = 0;   // cada animación nueva invalida los reabrir-ojos pendientes
    const clear = () => { seq++; [face, eoL, eoR, ehL, ehR, mc, mo].forEach(e => { e.getAnimations().forEach(a => a.cancel()); e.removeAttribute('style'); }); [eoL, eoR].forEach(e => e.setAttribute('style', 'transform-box:fill-box;transform-origin:center')); };
    function closeEye(eo, eh, delay) {   // el ojo se aplasta y aparece el arco "feliz" dibujándose
      A(eo, [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.06)' }], { duration: 140, delay, easing: 'ease-in' });
      A(eo, [{ opacity: 1 }, { opacity: 0 }], { duration: 1, delay: delay + 140 });
      eh.style.opacity = 0;
      A(eh, [{ opacity: 1 }, { opacity: 1 }], { duration: 1, delay: delay + 120 });
      A(eh, [{ strokeDashoffset: LEN }, { strokeDashoffset: 0 }], { duration: 230, delay: delay + 120, easing: 'cubic-bezier(.2,.8,.3,1)' });
    }
    function openEye(eo, eh, delay) {   // el arco se "borra" y el ojo vuelve a abrirse con un pequeño rebote
      A(eh, [{ strokeDashoffset: 0 }, { strokeDashoffset: LEN }], { duration: 130, delay, easing: 'ease-in' });
      A(eh, [{ opacity: 1 }, { opacity: 0 }], { duration: 1, delay: delay + 130 });
      A(eo, [{ opacity: 0 }, { opacity: 1 }], { duration: 1, delay: delay + 60 });
      A(eo, [{ transform: 'scaleY(.06)' }, { transform: 'scaleY(1)' }], { duration: 220, delay: delay + 60, easing: 'cubic-bezier(.3,1.6,.5,1)' });
    }
    function closeMouth(delay) {   // la boca abierta vuelve a la sonrisa
      A(mo, [{ opacity: 1, transform: 'scale(1,1)' }, { opacity: 0, transform: 'scale(.9,.3)' }], { duration: 200, delay });
      A(mc, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: delay + 80 });
    }
    // Tras una expresión feliz (ojos cerrados sonriendo), Kumo vuelve a abrir los ojos con un parpadeo de despedida
    function reopen(after) {
      const my = seq; setTimeout(() => { if (my !== seq || !s.isConnected) return;
        openEye(eoL, ehL, 0); openEye(eoR, ehR, 40); closeMouth(60);
        setTimeout(() => { if (my !== seq || !s.isConnected) return; [eoL, eoR].forEach(e => A(e, [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.08)', offset: .45 }, { transform: 'scaleY(1)' }], { duration: 190, fill: 'none' })); }, 520);
      }, after);
    }
    function openMouth(delay) {
      mo.style.transformOrigin = '512px 524px'; mo.style.opacity = 0;
      A(mc, [{ opacity: 1 }, { opacity: 0 }], { duration: 120, delay });
      A(mo, [{ opacity: 0, transform: 'scale(.55,.15)' }, { opacity: 1, transform: 'scale(1.12,1.12)', offset: .6 }, { opacity: 1, transform: 'scale(1,1)' }], { duration: 380, delay, easing: 'cubic-bezier(.3,1.3,.5,1)' });
    }
    const api = {
      el: s, face,
      mood(m) { clear(); s.dataset.mood = m; },
      blink() { [eoL, eoR].forEach(e => A(e, [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.08)', offset: .45 }, { transform: 'scaleY(1)' }], { duration: 200, fill: 'none' })); },
      wink() {
        clear(); s.dataset.mood = 'open'; mo.style.opacity = 0;
        // cuerpo: se agacha (anticipación), salta con una leve inclinación y vuelve con rebote
        A(face, [{ transform: 'translateY(0) rotate(0) scale(1,1)' }, { transform: 'translateY(8px) rotate(0) scale(1.05,.94)', offset: .2 }, { transform: 'translateY(-12px) rotate(-6deg) scale(.98,1.04)', offset: .48 }, { transform: 'translateY(0) rotate(-4deg) scale(1.03,.98)', offset: .72 }, { transform: 'translateY(0) rotate(-3deg) scale(1,1)' }], { duration: 1000, easing: 'ease-out' });
        closeEye(eoR, ehR, 230); openMouth(330);      // guiña
        openEye(eoR, ehR, 950);                       // vuelve a abrir el ojo
        closeEye(eoR, ehR, 1500); closeEye(eoL, ehL, 1500);   // y entonces cierra los dos, sonriendo
        reopen(3300);
        A(face, [{ transform: 'translateY(0) rotate(-3deg) scale(1,1)' }, { transform: 'translateY(-8px) rotate(2deg) scale(.99,1.03)', offset: .45 }, { transform: 'translateY(0) rotate(0) scale(1,1)' }], { duration: 650, delay: 1450, easing: 'cubic-bezier(.3,1.4,.5,1)' });
      },
      idle() { const loop = () => { if (!s.isConnected) return; if (s.dataset.mood === 'open' || s.dataset.mood === 'look') { if (Math.random() < .3) { api.look(.9); setTimeout(() => api.look(-.7), 700); setTimeout(() => api.look(0), 1400); } else api.blink(); } setTimeout(loop, 2600 + Math.random() * 3200); }; setTimeout(loop, 1800); return api; },
      hop() { A(face, [{ transform: 'translateY(0) scale(1,1)' }, { transform: 'translateY(6px) scale(1.04,.95)', offset: .25 }, { transform: 'translateY(-14px) scale(.98,1.04)', offset: .55 }, { transform: 'translateY(0) scale(1,1)' }], { duration: 520, easing: 'ease-out', fill: 'none' }); },
      talk(ms = 1000) {   // la boca se abre y cierra mientras "habla"
        mo.style.transformOrigin = '512px 526px';
        A(mc, [{ opacity: 0 }, { opacity: 0 }], { duration: ms, fill: 'none' });
        A(mo, [{ opacity: 1, transform: 'scale(.8,.3)' }, { opacity: 1, transform: 'scale(1,1)' }, { opacity: 1, transform: 'scale(.85,.45)' }], { duration: 230, iterations: Math.max(1, Math.round(ms / 230)), fill: 'none', easing: 'ease-in-out' });
      },
      happy(stay) { clear(); s.dataset.mood = 'open'; closeEye(eoR, ehR, 0); closeEye(eoL, ehL, 0); openMouth(60); if (!stay) reopen(1900); },   // happy(true) = se queda con los ojos cerrados

      look(x) { s.querySelectorAll('.pu').forEach(g => g.style.transform = `translate(${x * 10}px,0)`); s.querySelectorAll('.eo ellipse').forEach(e => e.style.transform = `translate(${x * 6}px,0)`); },
      progress(v, ms = 700) { const a = p; p = v; if (!ms) return setP(v); tween(ms, k => setP(a + (v - a) * k)); },
      spin(ms = 900, turns = 1) { const t0 = performance.now(); const step = t => { const k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3); rg.style.transform = `rotate(${-90 + turns * 360 * (e - 1)}deg)`; if (k < 1) requestAnimationFrame(step); else rg.style.transform = 'rotate(-90deg)'; }; requestAnimationFrame(step); },
      bounce() { if (face._b) face._b.cancel(); face._b = face.animate([{ transform: 'scale(1)' }, { transform: 'scale(.92,1.06)', offset: .3 }, { transform: 'scale(1.06,.96)', offset: .65 }, { transform: 'scale(1)' }], { duration: 420, easing: 'ease-out' }); },   // rebote para clics repetidos: nunca desaparece ni se achica
      pop() { face.animate([{ transform: 'scale(.6)', opacity: 0 }, { transform: 'scale(1.08)', opacity: 1, offset: .7 }, { transform: 'scale(1)', opacity: 1 }], { duration: 480, easing: 'ease-out', fill: 'both' }); }
    };
    if (o.idle) api.idle();
    return api;
  }
  // Indicador de carga: el personaje con su barra dando vueltas
  function loader(el, size = 84) {
    el.style.width = el.style.height = size + 'px';
    const m = mount(el, { bg: false, ring: '#58cc02', track: 'rgba(88,204,2,.22)', mood: 'open', progress: .45, idle: true });
    const go = () => { if (!el.isConnected) return; m.spin(1100, 1); setTimeout(go, 1150); }; go(); return m;
  }
  return { svg, mount, loader };
})();
