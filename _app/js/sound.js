// Sonidos generados desde cero con Web Audio (no usa archivos). kcSound.play('tap'|'on'|'off'|'tab'|'pop'|'celebrate')
const kcSound = (() => {
  let ctx, on = true;
  try { on = JSON.parse(localStorage.getItem('cdp_sound') ?? 'true'); } catch {}
  const AC = window.AudioContext || window.webkitAudioContext;
  const get = () => { if (!AC) return null; ctx = ctx || new AC(); if (ctx.state === 'suspended') ctx.resume(); return ctx; };
  // Una nota: frecuencia, cuándo empieza, cuánto dura, forma de onda, volumen y cuánto sube/baja el tono
  function note(f, t0, d, type = 'sine', v = .15, slide = 0) {
    const c = get(); if (!c) return;
    const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + t0;
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(f * slide, t + d);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + d + .03);
  }
  const S = {
    tap: () => note(520, 0, .09, 'triangle', .14, 1.6),
    on: () => { note(520, 0, .09, 'triangle'); note(780, .07, .13, 'triangle'); },
    off: () => { note(640, 0, .09, 'triangle'); note(420, .07, .13, 'triangle'); },
    tab: () => { note(330, 0, .06, 'square', .05, 2); note(660, .05, .09, 'triangle', .1); },
    pop: () => note(440, 0, .12, 'sine', .16, 2),
    celebrate: () => celebrate()
  };
  // Sonidos de celebración: 3 generados + uno propio (archivo de audio guardado en el dispositivo)
  const V = {
    a: () => { [523, 659, 784, 1047, 1319].forEach((f, i) => note(f, i * .09, .22, 'triangle', .16)); [1047, 1319, 1568].forEach((f, i) => note(f, .5 + i * .08, .35, 'sine', .12)); },
    b: () => { [1319, 1568, 1976, 2349].forEach((f, i) => note(f, i * .11, .55, 'sine', .13)); note(2637, .5, .8, 'sine', .1); },
    c: () => { [0, .14, .28].forEach(t => note(392, t, .12, 'square', .06)); [523, 659, 784].forEach(f => note(f, .46, .6, 'triangle', .14)); }
  };
  const ls = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch { return d; } };
  let variant = ls('cdp_csound', 'a'), audio = null;
  const customData = () => ls('cdp_csound_data', '');
  function celebrate() {
    if (variant === 'custom' && customData()) {
      try { audio?.pause(); audio = new Audio(customData()); audio.play().catch(() => V.a()); setTimeout(() => audio?.pause(), 10000); return; } catch {}
    }
    (V[variant] || V.a)();
  }
  return { get variant() { return variant; }, get hasCustom() { return !!customData(); },
    setVariant(v) { variant = v; try { localStorage.setItem('cdp_csound', v); } catch {} }, preview() { try { celebrate(); } catch {} },
    setCustom(url) { try { localStorage.setItem('cdp_csound_data', url); return true; } catch { return false; } },
    clearCustom() { try { localStorage.removeItem('cdp_csound_data'); } catch {} if (variant === 'custom') this.setVariant('a'); },
    get on() { return on; }, set(v) { on = v; try { localStorage.setItem('cdp_sound', JSON.stringify(v)); } catch {} }, play(n) { if (on) try { S[n](); } catch {} } };
})();
// Se conectan solos: botones, tarjetas, pestañas e interruptores
// El sonido suena al SOLTAR sobre el botón (no al tocar ni al pasar el dedo), y no si estabas haciendo scroll
let down = null;
const SEL = '.btn, [data-id], summary';
document.addEventListener('pointerdown', e => { const b = e.target.closest(SEL); down = b ? { b, x:e.clientX, y:e.clientY } : null; }, true);
document.addEventListener('pointercancel', () => { down = null; }, true);   // el navegador lo manda cuando empieza un scroll
document.addEventListener('pointerup', e => {
  if (!down) return; const d = down; down = null;
  if (d.b.disabled || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 10) return;
  kcSound.play(d.b.matches('[data-tab]') ? 'tab' : d.b.matches('[data-id]') ? 'pop' : 'tap');
}, true);
document.addEventListener('click', e => { const s = e.target.closest('.sw'); if (s) setTimeout(() => kcSound.play(s.getAttribute('aria-checked') === 'true' ? 'on' : 'off'), 30); }, true);
