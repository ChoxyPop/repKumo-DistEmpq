// Guardado con localStorage y ayudas generales
const $=s=>document.querySelector(s), root=document.documentElement;
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem('cdp_'+k))??d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem('cdp_'+k,JSON.stringify(v));if(!window.syncLock&&['items','tags','fonts'].includes(k))window.markChanged?.();if(k==='items'||k==='notif')window.kcBridge?.syncNotifications();return true}catch{toast('No se pudo guardar. Prueba sin imagen o con otra más pequeña.');return false}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const icons=()=>window.lucide&&lucide.createIcons();
let items=load('items',[]), theme=load('theme','system'), notif=load('notif',false), tt;
function toast(m){const t=$('#toast');t.textContent=m;t.classList.remove('hidden');clearTimeout(tt);tt=setTimeout(()=>t.classList.add('hidden'),2500)}
// Estilos antiguos que ya no existen
for (const c of items) if (!['ring','liquid','bubbles','battery','hourglass'].includes(c.style)) c.style = 'ring';
// Etiquetas, filtro activo y fuentes importadas
let tags = load('tags', ['Cumpleaños','Viaje','Trabajo']), filter = '';
let fonts = load('fonts', []);
const useFont = f => new FontFace(f.name, `url(${f.data})`).load().then(x => document.fonts.add(x));
fonts.forEach(f => useFont(f).catch(() => {}));
// Notificaciones: la variable "notif" (true/false) ya se guarda para usarla con Capacitor
// Lista: scroll infinito ('scroll') o paginado ('page'); 8 eventos por tanda
let listMode=load('listmode','scroll'), PAGE=8, shown=PAGE, page=0, sorting=false;
const byId=id=>items.find(c=>c.id===id);
const APP_VERSION = '1.0.0';
