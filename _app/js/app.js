// Pantallas, eventos de los botones y arranque de la app
const mq=matchMedia('(prefers-color-scheme: dark)');
function applyTheme(){const h=root.dataset.theme;root.dataset.app=theme==='system'?(h||(mq.matches?'dark':'light')):theme}
mq.addEventListener('change',applyTheme);new MutationObserver(applyTheme).observe(root,{attributeFilter:['data-theme']});applyTheme();

let tab=load('tab','time');
items.forEach((c,i)=>c.pos??=i);
const REP={day:'Cada día',month:'Cada mes',year:'Cada año'};
function sorted(){
 const key=c=>{if(tab==='custom')return c.pos;const t=+occ(c).t;return t+(c.allDay?864e5:0)<=Date.now()?1e15-t:t};
 return[...items].sort((a,b)=>key(a)-key(b));
}
function arrange(){sorted().forEach((c,i)=>{const el=$(`[data-id="${c.id}"]`);el&&(el.style.order=i)})}
const visible=()=>sorted().filter(c=>!filter||c.tags?.includes(filter));
const cardHTML=(c,i)=>`<div role="button" tabindex="0" class="box relative p-3 pop text-center cursor-pointer min-w-0" style="order:${i};animation-delay:${Math.min(i,8)*50}ms" data-id="${c.id}">${sorting?'<span class="grip" aria-label="Arrastrar"><i data-lucide="grip-vertical"></i></span>':''}${circle(c)}<p class="mt-2 truncate">${esc(c.name)}</p><p class="text-xs h-4" style="color:var(--mu)">${c.mode==='up'?'Desde':c.repeat==='custom'?'Cada '+c.every+' días':REP[c.repeat]||''}</p></div>`;
// Scroll infinito: cuando se ve el final, se agregan 8 eventos más
const io=new IntersectionObserver(es=>{
 if(!es[0].isIntersecting||listMode!=='scroll')return;
 const v=visible(),old=shown;if(old>=v.length)return;shown+=PAGE;
 $('#list').insertAdjacentHTML('beforeend',v.slice(old,shown).map((c,k)=>cardHTML(c,old+k)).join(''));
 io.disconnect();if(shown>=v.length)$('#more').innerHTML='';else io.observe($('#sentinel'));
 watch();icons();tick();
},{rootMargin:'400px'});
function render(){
 vio.disconnect();live.clear();lastOrder='';
 document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab===tab));
 const v=visible(), max=Math.max(0,Math.ceil(v.length/PAGE)-1); page=Math.min(page,max);
 const list=listMode==='page'?v.slice(page*PAGE,page*PAGE+PAGE):v.slice(0,shown);
 $('#list').classList.toggle('sortmode',sorting);
 $('#sortbar').innerHTML=tab==='custom'&&items.length?`<button class="btn ${sorting?'':'ghost'} w-full text-sm" id="sortbtn"><i data-lucide="${sorting?'check':'arrow-up-down'}"></i>${sorting?'Guardar orden':'Editar orden'}</button>`:'';
 $('#list').innerHTML=list.length?list.map(cardHTML).join(''):`<div class="col-span-full text-center py-20"><img src="img/reloj-arena.svg" alt="" class="w-24 h-24 mx-auto float"><p class="text-xl mt-4">${filter?'Nada con esta etiqueta':'Aún no tienes cuentas atrás'}</p><p style="color:var(--mu)">Toca el botón + para crear la primera.</p></div>`;
 $('#more').innerHTML=listMode==='page'?(max?`<button class="btn ghost !px-3" id="pp" ${page?'':'disabled'} aria-label="Anterior"><i data-lucide="chevron-left"></i></button><span>${page+1} / ${max+1}</span><button class="btn ghost !px-3" id="pn" ${page<max?'':'disabled'} aria-label="Siguiente"><i data-lucide="chevron-right"></i></button>`:''):(v.length>shown?'<div id="sentinel" class="h-6"></div>':'');
 io.disconnect();if($('#sentinel'))io.observe($('#sentinel'));
 // Primer pintado: se actualizan ya las primeras tarjetas (el observador de visibilidad se encarga del resto)
 [...document.querySelectorAll('#list>[data-id]')].slice(0,12).forEach(el=>{const c=byId(el.dataset.id);c&&update(el,c)});
 watch();tick();icons();
}
// Cada segundo solo se actualizan los círculos que se ven en pantalla (mucho más rápido)
// Sonido de celebración cuando un evento llega a cero (si tiene "Celebrar al llegar" activado)
const was={};
function celebrar(){
 const now=Date.now();
 for(const c of items){
  if(c.mode==='up'||c.celebrate===false||!c.date)continue;
  const t=+occ(c).t,fut=t>now,p=was[c.id];was[c.id]={t,fut};
  if(p&&((p.fut&&!fut)||(t>p.t&&!c.allDay))){kcSound.play('celebrate');toast('🎉 '+c.name)}
 }
}
// Visibilidad: solo las tarjetas que se ven se actualizan y animan (sin medir la pantalla cada segundo)
const live=new Set();let lastOrder='';
const vio=new IntersectionObserver(es=>{
 for(const e of es){
  const el=e.target;
  if(e.isIntersecting){if(!live.has(el)){live.add(el);el.classList.add('live');const c=byId(el.dataset.id);c&&update(el,c)}}
  else{live.delete(el);el.classList.remove('live')}
 }
 $('#list').classList.toggle('lite',saver||live.size>4);   // muchas a la vez: animaciones simplificadas
},{rootMargin:'120px'});
function watch(){document.querySelectorAll('#list>[data-id]:not([data-w])').forEach(el=>{el.dataset.w=1;vio.observe(el)})}
// Pausa las animaciones cuando la app está en segundo plano
document.addEventListener('visibilitychange',()=>root.classList.toggle('hid',document.hidden));
function tick(){
 celebrar();
 if(!$('.drag')){const o=sorted().map(c=>c.id).join();if(o!==lastOrder){lastOrder=o;arrange()}}   // solo reordena si cambió el orden
 live.forEach(el=>{const c=byId(el.dataset.id);c?update(el,c):live.delete(el)});
 if(draft&&$('#prev'))update($('#prev'),draft);
 const dv=$('#dv');if(dv&&dv._c)update(dv,dv._c);
}

let draft=null;
const sheet=$('#sheet'), body=$('#body');
function open(title,html,back){
 body.innerHTML=`<div class="flex items-center gap-3 mb-5"><button id="back" class="btn ghost !p-2" aria-label="Volver"><i data-lucide="arrow-left"></i></button><h2 class="text-xl font-black">${title}</h2></div>${html}`;
 sheet.classList.add('open');root.classList.add('sheet-open');sheet.scrollTop=0;icons();
 $('#back').onclick=back||close;
}
function close(){sheet.classList.remove('open');root.classList.remove('sheet-open');draft=null}

// Al tocar un evento: información, descripción y botones Editar / Eliminar
const NOT=[['none','Nunca'],['0','En el momento'],['5','5 minutos antes'],['30','30 minutos antes'],['60','1 hora antes'],['180','3 horas antes'],['1440','1 día antes'],['2880','2 días antes'],['10080','1 semana antes']];
const PS=[['created','Desde que se crea'],['d:7','7 días antes'],['d:30','30 días antes'],['d:90','90 días antes'],['d:365','1 año antes']];
const FM=[['auto','Automático'],['years','Años'],['months','Meses'],['weeks','Semanas'],['days','Días'],['hours','Horas'],['minutes','Minutos']];
function detail(c){
 const d=new Date(c.date.slice(0,10)+'T'+(c.allDay?'00:00':c.date.slice(11)||'00:00'));
 const when=c.allDay?d.toLocaleDateString(LANG,{dateStyle:'full'}):d.toLocaleString(LANG,{dateStyle:'full',timeStyle:'short'});
 open(esc(c.name),`<div id="dv" class="w-64 mx-auto mb-5"></div><div class="space-y-3">
 <div class="box p-4 flex gap-3 items-center"><i data-lucide="${c.mode==='up'?'history':'calendar'}" class="text-[#1cb0f6]"></i><span>${c.mode==='up'?'Desde el ':''}${when}</span></div>
 ${c.tags?.length?`<div class="flex flex-wrap gap-2">${c.tags.map(t=>`<span class="box px-3 py-1 text-sm flex gap-1 items-center"><i data-lucide="tag" class="w-4"></i>${esc(t)}</span>`).join('')}</div>`:''}
 ${c.desc?`<div class="box p-4 whitespace-pre-wrap" style="overflow-wrap:anywhere">${esc(c.desc)}</div>`:''}
 <div class="grid grid-cols-2 gap-3"><button class="btn" id="ed"><i data-lucide="pencil"></i>Editar</button><button class="btn blue" id="dup"><i data-lucide="copy"></i>Duplicar</button></div><button class="btn ghost w-full" id="evs"><i data-lucide="send"></i>Compartir evento</button><button class="btn red w-full" id="rm"><i data-lucide="trash-2"></i>Eliminar</button></div>`);
 const dv=$('#dv');dv.innerHTML=circle(c);dv._c=c;update(dv,c);
 $('#ed').onclick=()=>editor(c);
 $('#evs').onclick=()=>shareEvent(c);
 $('#dup').onclick=()=>{
  const sfx=LANG==='en'?'copy':LANG==='pt'?'cópia':'copia';
  const n={...c,id:Date.now().toString(36)+Math.random().toString(36).slice(2,5),name:c.name.slice(0,31)+' ('+sfx+')',tags:[...(c.tags||[])],pos:Math.min(0,...items.map(x=>x.pos))-1,start:Date.now()};
  const next=[...items,n];if(save('items',next)){items=next;render();toast('Evento duplicado');editor(n)}};
 $('#rm').onclick=e=>{const b=e.currentTarget;if(!b.dataset.sure){b.dataset.sure=1;b.lastChild.textContent='Toca otra vez para eliminar';return}items=items.filter(x=>x.id!==c.id);save('items',items);close();render();toast('Evento eliminado')};
}

function editor(item){
 const d=new Date(Date.now()+30*864e5);d.setMinutes(d.getMinutes()-d.getTimezoneOffset(),0,0);
 draft=item?{...item}:{id:Date.now().toString(36),name:'',date:d.toISOString().slice(0,16),style:'ring',bg:'#ffffff',num:'#58cc02',text:'#777777',bar:'#58cc02',font:'Nunito',img:''};
 draft={allDay:false,repeat:'none',every:7,border:true,mode:'down',tags:[],pstart:'created',fmt:'auto',flip:false,hideUnit:false,celebrate:true,desc:'',notify:item?'none':load('defnotify','none'),...draft};
 draft.tags=[...draft.tags];
 if(!item)Object.assign(draft,load('default',{}));
 if(draft.bg==='#ffffff'&&!item&&root.dataset.app==='dark'){draft.bg='#281a47';draft.text='#d8ccf5'}
 const pick=(k,l)=>`<label class="text-center text-xs min-w-0">${l}<input type="color" data-k="${k}" value="${draft[k]}"><input type="text" class="hexin" data-hex="${k}" value="${draft[k]}" maxlength="7" spellcheck="false" autocapitalize="off" aria-label="Hex ${l}"></label>`;
 open(item?'Editar cuenta atrás':'Nueva cuenta atrás',`
 <div id="prevw"><div id="prev" class="w-40 mx-auto"></div></div>
 <div class="space-y-4">
 <div class="grid grid-cols-2 gap-3">${[['down','Cuenta atrás','timer'],['up','Desde','history']].map(([v,l,i])=>`<button class="btn ghost text-sm ${draft.mode===v?'on':''}" data-mode="${v}"><i data-lucide="${i}"></i>${l}</button>`).join('')}</div>
 <label class="block"><i class="inline w-4 mr-1" data-lucide="pencil"></i>Nombre del evento<input data-k="name" maxlength="40" placeholder="Mi cumpleaños" value="${esc(draft.name)}"></label>
 <label class="block">Fecha<input id="date" type="${draft.allDay?'date':'datetime-local'}" data-k="date" value="${draft.allDay?draft.date.slice(0,10):draft.date}"></label>
 <div class="box p-3 flex justify-between items-center">Todo el día<button class="sw" role="switch" aria-label="Todo el día" aria-checked="${draft.allDay}" id="allday"></button></div>

 <details class="box p-3 sec"><summary><i data-lucide="text" class="text-[#ff9600]"></i>Descripción y etiquetas<i data-lucide="chevron-right" class="end"></i></summary><div class="space-y-4 mt-3">
 <label class="block"><i class="inline w-4 mr-1" data-lucide="text"></i>Descripción<textarea data-k="desc" maxlength="500" rows="3" placeholder="Opcional">${esc(draft.desc)}</textarea></label>
 <div><p>Etiquetas</p><div id="tags" class="flex flex-wrap gap-2 my-2 pb-1"></div><div class="flex gap-2"><input id="newtag" maxlength="20" placeholder="Nueva etiqueta" aria-label="Nueva etiqueta"><button class="btn !px-3" id="addtag" aria-label="Agregar etiqueta"><i data-lucide="plus"></i></button></div></div>
 </div></details>
 <details class="box p-3 sec" id="secrep" ${draft.mode==='up'?'hidden':''}><summary><i data-lucide="repeat" class="text-[#ff9600]"></i>Repetición y avisos<i data-lucide="chevron-right" class="end"></i></summary><div class="space-y-4 mt-3">
 <div id="repbox" class="pb-2" ${draft.mode==='up'?'hidden':''}><p>Repetir</p><div class="grid grid-cols-3 gap-3 mt-1">${[['none','Nunca'],['day','Diario'],['month','Mensual'],['year','Anual'],['custom','Cada X días']].map(([v,l])=>`<button class="btn ghost !px-1 text-sm ${draft.repeat===v?'on':''}" data-repeat="${v}">${l}</button>`).join('')}</div></div>
 <label class="block !mt-6" id="everybox" ${draft.repeat==='custom'?'':'hidden'}>Cada cuántos días<input type="number" min="1" inputmode="numeric" data-k="every" value="${draft.every}"></label>
 <div id="downonly" class="space-y-4" ${draft.mode==='up'?'hidden':''}>
 <div class="box p-3 flex justify-between items-center"><span class="flex gap-2 items-center"><i data-lucide="party-popper" class="w-5 text-[#ff9600]"></i>Celebrar al llegar</span><button class="sw" role="switch" aria-label="Celebrar al llegar" aria-checked="${draft.celebrate!==false}" id="celeb"></button></div>
 <div><p class="flex gap-2 items-center"><i data-lucide="bell" class="w-5 text-[#ff9600]"></i>Avisarme</p>
 <span class="sel mt-2"><select id="nsel" aria-label="Cuándo avisar">${NOT.map(([v,l])=>`<option value="${v}">${l}</option>`).join('')}<option value="custom">Personalizado…</option></select><i data-lucide="chevron-down"></i></span>
 <div id="ncust" class="grid grid-cols-2 gap-3 mt-3" hidden><input id="nnum" type="number" min="1" inputmode="numeric" aria-label="Cantidad"><span class="sel"><select id="nunit" aria-label="Unidad"><option value="1">minutos</option><option value="60">horas</option><option value="1440">días</option><option value="10080">semanas</option></select><i data-lucide="chevron-down"></i></span></div>
 <button class="btn ghost w-full text-sm mt-3" id="setnot"><i data-lucide="save"></i>Guardar aviso como predeterminado</button></div>
 </div>
 </div></details>
 <details class="box p-3 sec"><summary><i data-lucide="palette" class="text-[#ff9600]"></i>Apariencia<i data-lucide="chevron-right" class="end"></i></summary><div class="space-y-4 mt-3">
 <div class="grid grid-cols-3 gap-3">${[['ring','Barra','circle-dashed'],['liquid','Líquido','waves'],['bubbles','Burbujas','droplets'],['battery','Batería','battery-full'],['hourglass','Arena','hourglass']].map(([v,l,i])=>`<button class="btn ghost !px-1 text-sm flex-col ${draft.style===v?'on':''}" data-style="${v}"><i data-lucide="${i}"></i>${l}</button>`).join('')}</div>
<div id="fliprow" class="box p-3 flex justify-between items-center" ${draft.style==='ring'?'':'hidden'}><span class="flex gap-2 items-center"><i data-lucide="flip-horizontal" class="w-5 text-[#1cb0f6]"></i>Invertir sentido de la barra</span><button class="sw" role="switch" aria-label="Invertir sentido de la barra" aria-checked="${!!draft.flip}" id="flip"></button></div>
 <div class="box p-3 grid grid-cols-4 gap-2">${pick('num','Número')}${pick('text','Texto')}${pick('bg','Fondo')}${pick('bar','Barra/agua')}</div>
 <div><p>Fuente</p><div id="fontgrid" class="grid grid-cols-3 gap-3 mt-1">${['Nunito','Fredoka','Baloo 2','Pacifico','Bebas Neue','Space Mono',...fonts.map(f=>f.name)].map(f=>`<button class="btn ghost !px-1 text-sm ${draft.font===f?'on':''}" style="font-family:'${f}'" data-font="${f}">${f}</button>`).join('')}</div><label class="btn ghost w-full mt-4 text-sm"><i data-lucide="type"></i>Importar fuente<input id="fontfile" type="file" accept=".ttf,.otf,.woff,.woff2" class="sr-only"></label></div>
 <label class="btn ghost w-full"><i data-lucide="image"></i>Elegir imagen de fondo<input id="file" type="file" accept="image/*" class="sr-only"></label>
 <button class="w-full underline text-sm" id="noimg">Quitar imagen</button>
 </div></details>
 <details class="box p-3 sec"><summary><i data-lucide="sliders-horizontal" class="text-[#ff9600]"></i>Texto y progreso<i data-lucide="chevron-right" class="end"></i></summary><div class="space-y-4 mt-3">
 <div class="flex justify-between items-center"><span class="flex gap-2 items-center"><i data-lucide="tag" class="w-5 text-[#1cb0f6]"></i>Mostrar etiqueta (unidad)</span><button class="sw" role="switch" aria-label="Mostrar etiqueta" aria-checked="${!draft.hideUnit}" id="lbl"></button></div>
 <div><p>Formato de la cuenta atrás</p><span class="sel mt-2"><select id="fsel">${FM.map(([v,l])=>`<option value="${v}">${l}</option>`).join('')}</select><i data-lucide="chevron-down"></i></span></div>
 <div class="flex justify-between items-center">Borde en el texto<button class="sw" role="switch" aria-label="Borde en el texto" aria-checked="${draft.border}" id="border"></button></div>
 <div><p>Barra de progreso desde</p><span class="sel mt-2"><select id="psel">${PS.map(([v,l])=>`<option value="${v}">${l}</option>`).join('')}<option value="days">Personalizado (días)</option><option value="date">Elegir fecha</option></select><i data-lucide="chevron-down"></i></span><div id="pdays" class="mt-3" hidden><input id="pnum" type="number" min="1" inputmode="numeric" placeholder="Días hasta la fecha límite" aria-label="Días hasta la fecha límite"></div><div id="pdate" class="mt-3" hidden><input id="pdt" type="date" aria-label="Elegir fecha"></div></div>
 <button class="btn ghost w-full text-sm" id="setdef">Guardar este estilo como predeterminado</button>
 <button class="btn ghost w-full text-sm" id="factory">Restaurar estilo de fábrica</button>
 </div></details>
 <button class="btn w-full" id="ok"><i data-lucide="check"></i>Guardar</button>
 ${item?'<button class="btn red w-full" id="del"><i data-lucide="trash-2"></i>Eliminar</button>':''}
 </div>`);
 const paint=()=>{$('#prev').innerHTML=circle(draft);update($('#prev'),draft)};paint();
 // Aviso: minutos antes del evento (texto). Acepta valores antiguos como '1h'
 draft.notify={'1h':'60','1d':'1440','7d':'10080'}[draft.notify]||draft.notify;
 if(!/^(none|\d+)$/.test(draft.notify))draft.notify='none';
 const nsel=$('#nsel'),nnum=$('#nnum'),nunit=$('#nunit'),preset=NOT.some(([v])=>v===draft.notify);
 nsel.value=preset?draft.notify:'custom';nnum.value=1;nunit.value=60;
 if(!preset){const m=+draft.notify,u=m%10080===0?10080:m%1440===0?1440:m%60===0?60:1;nunit.value=u;nnum.value=m/u}
 $('#ncust').hidden=preset;
 const nsync=()=>{const cu=nsel.value==='custom';$('#ncust').hidden=!cu;draft.notify=cu?String(Math.max(1,Math.floor(+nnum.value)||1)*+nunit.value):nsel.value};
 nsel.onchange=nnum.oninput=nunit.onchange=nsync;
 $('#setnot').onclick=()=>{save('defnotify',draft.notify);toast('Aviso predeterminado guardado')};
 // Código hexadecimal junto a cada color (se puede copiar y pegar)
 const syncHex=()=>body.querySelectorAll('[data-hex]').forEach(h=>h.value=draft[h.dataset.hex]);
 // Colores: la vista previa se mueve mientras arrastras y el código hex se actualiza cuando eliges el color (evento "change")
 body.querySelectorAll('input[type=color]').forEach(i=>{
  let raf=0;
  i.addEventListener('click',e=>{if(i._nat){i._nat=false;return}e.preventDefault();colorPop(i.value,v=>{i.value=v;draft[i.dataset.k]=v;syncHex();paint()},()=>{i._nat=true;i.click()})});
  i.oninput=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{draft[i.dataset.k]=i.value;paint()})};
  i.onchange=()=>{cancelAnimationFrame(raf);draft[i.dataset.k]=i.value;syncHex();paint()};
 });
 body.querySelectorAll('[data-hex]').forEach(h=>h.oninput=()=>{
  let v=h.value.trim();if(v[0]!=='#')v='#'+v;
  if(/^#[0-9a-f]{3}$/i.test(v))v='#'+[...v.slice(1)].map(x=>x+x).join('');
  const ok=/^#[0-9a-f]{6}$/i.test(v);h.style.borderColor=ok?'':'#ff4b4b';if(!ok)return;
  v=v.toLowerCase();draft[h.dataset.hex]=v;body.querySelector(`input[type=color][data-k="${h.dataset.hex}"]`).value=v;paint();
 });
 $('#celeb').onclick=e=>{draft.celebrate=draft.celebrate===false;e.currentTarget.setAttribute('aria-checked',draft.celebrate)};
 // Barra de progreso y formato de la cuenta atrás
 const psel=$('#psel'),pnum=$('#pnum'),pdt=$('#pdt'),fsel=$('#fsel');
 const setP=()=>{const p=draft.pstart||'created',pr=PS.some(([v])=>v===p),dt=p.startsWith('date:');psel.value=pr?p:dt?'date':'days';$('#pdays').hidden=pr||dt;$('#pdate').hidden=!dt;if(!pr&&!dt)pnum.value=p.slice(2);if(dt)pdt.value=p.slice(5,15)};
 setP();fsel.value=draft.fmt||'auto';
 psel.onchange=()=>{const v=psel.value;if(v==='days')draft.pstart='d:45';else if(v==='date'){pdt.value=pdt.value||new Date().toISOString().slice(0,10);draft.pstart='date:'+pdt.value}else draft.pstart=v;setP();paint()};
 pnum.oninput=()=>{draft.pstart='d:'+Math.max(1,Math.floor(+pnum.value)||1);paint()};
 pdt.onchange=()=>{if(pdt.value)draft.pstart='date:'+pdt.value;paint()};
 fsel.onchange=()=>{draft.fmt=fsel.value;paint()};
 const KEYS=['style','bg','num','text','bar','font','border','pstart','fmt','flip','hideUnit'];
 $('#lbl').onclick=e=>{draft.hideUnit=!draft.hideUnit;e.currentTarget.setAttribute('aria-checked',!draft.hideUnit);paint()};
 $('#flip').onclick=e=>{draft.flip=!draft.flip;e.currentTarget.setAttribute('aria-checked',!!draft.flip);paint()};
 $('#border').onclick=e=>{draft.border=!draft.border;e.currentTarget.setAttribute('aria-checked',draft.border);paint()};
 $('#setdef').onclick=()=>{if(save('default',Object.fromEntries(KEYS.map(k=>[k,draft[k]]))))toast('Estilo predeterminado guardado')};
 $('#factory').onclick=()=>{localStorage.removeItem('cdp_default');Object.assign(draft,{style:'ring',bg:'#ffffff',num:'#58cc02',text:'#777777',bar:'#58cc02',font:'Nunito',border:true,pstart:'created',fmt:'auto',flip:false,hideUnit:false});$('#lbl').setAttribute('aria-checked',true);$('#flip').setAttribute('aria-checked',false);$('#fliprow').hidden=draft.style!=='ring';setP();fsel.value='auto';
  body.querySelectorAll('[data-k]').forEach(i=>{if(i.type==='color')i.value=draft[i.dataset.k]});
  for(const k of['style','font'])body.querySelectorAll(`[data-${k}]`).forEach(x=>x.classList.toggle('on',x.dataset[k]===draft[k]));
  $('#border').setAttribute('aria-checked',true);syncHex();paint()};
 body.querySelectorAll('[data-k]').forEach(i=>i.oninput=()=>{draft[i.dataset.k]=i.value;paint()});
 $('#allday').onclick=e=>{const a=draft.allDay=!draft.allDay, i=$('#date');e.currentTarget.setAttribute('aria-checked',a);if(draft.date)draft.date=draft.date.slice(0,10)+(a?'':'T'+(draft.date.slice(11)||'12:00'));i.type=a?'date':'datetime-local';i.value=draft.date;paint()};
 const drawTags=()=>{$('#tags').innerHTML=tags.map(t=>`<button class="btn ghost text-sm !py-2 ${draft.tags.includes(t)?'on':''}" data-tag="${esc(t)}"><i data-lucide="tag" class="w-4"></i>${esc(t)}</button>`).join('');icons();
  $('#tags').querySelectorAll('button').forEach(b=>b.onclick=()=>{const t=b.dataset.tag;draft.tags=draft.tags.includes(t)?draft.tags.filter(x=>x!==t):[...draft.tags,t];drawTags()})};
 drawTags();
 $('#addtag').onclick=()=>{const t=$('#newtag').value.trim();if(!t)return;if(!tags.includes(t)){tags.push(t);save('tags',tags)}if(!draft.tags.includes(t))draft.tags.push(t);$('#newtag').value='';drawTags()};
 $('#fontfile').onchange=e=>{const file=e.target.files[0];if(!file)return;
  if(!/\.(ttf|otf|woff2?)$/i.test(file.name)||file.size>1.5e6)return toast('Usa un .ttf, .otf o .woff de menos de 1,5 MB');
  const r=new FileReader(),target=draft;r.onload=async()=>{const f={name:'Mi fuente '+(fonts.length+1),data:r.result};
   try{await useFont(f)}catch{return toast('No se pudo leer esa fuente')}
   if(!save('fonts',[...fonts,f]))return;fonts.push(f);
   if(draft!==target)return;
   const b=document.createElement('button');b.className='btn ghost !px-1 text-sm';b.dataset.font=b.textContent=f.name;b.style.fontFamily=`'${f.name}'`;
   b.onclick=()=>{draft.font=f.name;body.querySelectorAll('[data-font]').forEach(x=>x.classList.toggle('on',x===b));paint()};
   $('#fontgrid').append(b);b.click()};
  r.readAsDataURL(file)};
 for(const k of['style','font','repeat','mode'])body.querySelectorAll(`[data-${k}]`).forEach(b=>b.onclick=()=>{draft[k]=b.dataset[k];body.querySelectorAll(`[data-${k}]`).forEach(x=>x.classList.toggle('on',x===b));if(k==='mode'){const up=draft.mode==='up';
   if(up){draft.repeat='none';body.querySelectorAll('[data-repeat]').forEach(x=>x.classList.toggle('on',x.dataset.repeat==='none'));
    if(new Date(draft.date)>Date.now()){const n=new Date();n.setMinutes(n.getMinutes()-n.getTimezoneOffset());draft.date=n.toISOString().slice(0,draft.allDay?10:16);$('#date').value=draft.date}}
   $('#repbox').hidden=up;$('#downonly').hidden=up;$('#secrep').hidden=up}
  $('#everybox').hidden=draft.repeat!=='custom';$('#fliprow').hidden=draft.style!=='ring';paint()});
 $('#noimg').onclick=()=>{draft.img='';$('#file').value='';paint()};
 $('#file').onchange=e=>{const file=e.target.files[0];if(!file)return;const url=URL.createObjectURL(file),img=new Image(),target=draft;
  img.onload=()=>{const s=Math.min(img.width,img.height),cv=document.createElement('canvas');cv.width=cv.height=400;cv.getContext('2d').drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,400,400);target.img=cv.toDataURL('image/jpeg',.75);URL.revokeObjectURL(url);if(draft===target)paint()};
  img.onerror=()=>toast('No se pudo leer esa imagen. Prueba con un JPG o PNG.');img.src=url};
 $('#ok').onclick=()=>{
  if(!draft.date||isNaN(new Date(draft.date)))return toast('Elige una fecha válida.');
  draft.every=Math.max(1,Math.floor(+draft.every)||1);
  const old={allDay:false,repeat:'none',every:7,...item}, changed=!item||['date','allDay','repeat','every'].some(k=>old[k]!==draft[k]);
  if(draft.mode==='up'&&+new Date(draft.date.slice(0,10)+'T'+(draft.allDay?'00:00':draft.date.slice(11)))>Date.now())return toast('Para contar desde, elige una fecha pasada.');
  if(draft.mode!=='up'&&changed&&draft.repeat==='none'&&+new Date(draft.date.slice(0,10)+'T'+(draft.allDay?'23:59':draft.date.slice(11)))<=Date.now())return toast('Elige una fecha futura.');
  if(changed)draft.start=Date.now();
  if(!item)draft.pos=Math.min(0,...items.map(c=>c.pos))-1;
  draft.name=draft.name.trim()||'Mi evento';
  const next=item?items.map(c=>c.id===draft.id?draft:c):[...items,draft];
  if(save('items',next)){items=next;filter='';$('#filter').classList.remove('on');close();render();toast('Guardado')}
 };
 if(item)$('#del').onclick=e=>{const b=e.currentTarget;if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Toca otra vez para eliminar';return}items=items.filter(c=>c.id!==item.id);save('items',items);close();render()};
}

const SITE='https://kumocount.choxypop.com/';
const FAQ=[
 ['¿Dónde se guardan mis datos?', 'Tus cuentas atrás se guardan directamente en tu dispositivo. Si quieres protegerlas al cambiar de teléfono, puedes exportar un archivo kumocount-backup.txt o usar la copia de seguridad en Google Drive.'],
 ['¿Necesito conexión a internet?', 'No. KumoCount funciona 100% sin conexión. Solo necesitas internet para sincronizar con Google Drive o abrir enlaces externos.'],
 ['¿Cómo edito, elimino o cambio el orden de un evento?', 'Toca cualquier evento para editarlo o eliminarlo. Para ordenarlos a tu gusto, entra a la pestaña "Mi orden", toca "Editar orden" y arrástralos.'],
 ['¿Cómo funcionan las notificaciones?', 'Actívalas en Ajustes y elige cuándo quieres recibir el aviso dentro de cada evento (en el momento, minutos, horas o días antes, o un tiempo personalizado).'],
 ['¿Cómo personalizo los colores, fuentes o imágenes?', 'Al crear o editar un evento, abre "Personalizar estilo". Puedes elegir el diseño (barra, líquido, burbujas, batería o reloj de arena), subir tu propia fuente (.ttf/.otf/.woff) o poner una imagen de fondo.'],
 ['¿Qué es el modo "Desde"?', 'En vez de contar cuánto falta, cuenta cuánto tiempo ha pasado desde una fecha importante (como un aniversario, un logro o un hábito).'],
 ['¿Cómo paso mis eventos a otro dispositivo?', 'Ve a Ajustes → Hacer copia de seguridad → Exportar respaldo. En el otro dispositivo, elige "Importar respaldo" y selecciona el archivo kumocount-backup.txt.'],
 ['¿Puedo importar eventos de mi calendario?', 'Sí. En Ajustes → Importar desde calendario elige un archivo .ics (se exporta desde Google Calendar, Apple Calendar, Outlook, etc.) y marca los eventos que quieras traer.'],
 ['¿Cómo comparto un evento con un amigo?', 'Toca el evento y pulsa "Compartir evento": se envía un código. Tu amigo lo pega en Ajustes → Importar evento compartido y el evento aparece en su app.'],
 ['¿Cómo duplico un evento?', 'Toca el evento y pulsa "Duplicar". Se crea una copia que puedes editar al instante.'],
 ['¿Es gratis y sin anuncios?', 'Sí, KumoCount es completamente gratis y no muestra anuncios. Si te gusta el proyecto, puedes apoyarlo desde el botón de Ko-fi en Ajustes.']
];
// Paleta de colores suaves y combinables con la app (en vez del selector nativo, muy saturado)
const PALETTE=['#ffffff','#f5f1ff','#e9e3f7','#b9b0d1','#6b5f86','#3b2a5e','#281a47','#1b1032',
 '#e8f9d4','#d5f3ff','#ffe9c9','#ffd9e4','#efe0ff','#fff6c2','#d4f5ea','#ffe0d6',
 '#7bc043','#4fb3d9','#f2a65a','#ee7f9b','#a881e0','#f2c94c','#3fbfa0','#ef7f6a',
 '#3f8f1e','#2a7fa8','#c97a2b','#c24f72','#7a4fc4','#b58f1a','#20907a','#c0503c'];
function colorPop(cur,pick,native){
 const d=document.createElement('div');d.id='cpop';
 d.innerHTML=`<div><p class="text-lg">Elige un color</p><div class="sg">${PALETTE.map(c=>`<button style="background:${c}" data-c="${c}" aria-label="${c}" class="${c===cur?'on':''}"></button>`).join('')}</div><div class="grid grid-cols-2 gap-3"><button class="btn ghost text-sm" id="cmore"><i data-lucide="pipette"></i>Otro color</button><button class="btn text-sm" id="cok">Listo</button></div><p class="text-xs mt-3" style="color:var(--mu)">Para un código exacto, escribe el hex en el cuadro de abajo del color.</p></div>`;
 document.body.append(d);icons();
 const off=()=>d.remove();
 d.onclick=e=>{if(e.target===d)off()};
 d.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{pick(b.dataset.c);d.querySelectorAll('[data-c]').forEach(x=>x.classList.toggle('on',x===b))});
 d.querySelector('#cok').onclick=off;d.querySelector('#cmore').onclick=()=>{off();native()};
}
function settings(){
 const inner=(i,l)=>`<i data-lucide="${i}" class="text-[#1cb0f6]"></i><span class="flex-1">${l}</span><i data-lucide="chevron-right"></i>`;
 const link=(i,l,u)=>`<a class="box w-full p-4 flex gap-3 items-center active:scale-95 transition" href="${SITE+u}" target="_blank" rel="noopener">${inner(i,l)}</a>`;
 const title=(i,t)=>`<h3 class="flex gap-2 items-center text-[#ce82ff] pt-3"><i data-lucide="${i}"></i>${t}</h3>`;
 open('Ajustes',`<div class="space-y-3">${title('palette','Apariencia')}
 <div class="grid grid-cols-3 gap-3">${[['light','Claro','sun'],['dark','Oscuro','moon'],['system','Auto','monitor']].map(([v,l,i])=>`<button class="btn ghost !px-1 text-sm flex-col ${theme===v?'on':''}" data-t="${v}"><i data-lucide="${i}"></i>${l}</button>`).join('')}</div>
 <div class="box p-4 flex items-center gap-3"><i data-lucide="bell" class="text-[#ff9600]"></i><span class="flex-1">Notificaciones</span><button class="sw" role="switch" aria-label="Notificaciones" aria-checked="${notif}" id="nt"></button></div>
 <div class="box p-4 flex items-center gap-3"><i data-lucide="volume-2" class="text-[#1cb0f6]"></i><span class="flex-1">Sonidos</span><button class="sw" role="switch" aria-label="Sonidos" aria-checked="${kcSound.on}" id="snd"></button></div>
 <div id="csbox" class="box p-4"><div class="flex items-center gap-3 mb-3"><i data-lucide="party-popper" class="text-[#ce82ff]"></i><span class="flex-1">Sonido de celebración</span></div><div class="grid grid-cols-2 gap-2">${[['a','Fanfarria'],['b','Campanitas'],['c','¡Tadá!'],['custom','Mi sonido']].map(([v,l])=>`<button class="btn ghost !px-2 text-sm ${kcSound.variant===v?'on':''}" data-cs="${v}" ${v==='custom'&&!kcSound.hasCustom?'hidden':''}>${l}</button>`).join('')}</div><label class="btn ghost w-full text-sm mt-2"><i data-lucide="file-audio"></i>${kcSound.hasCustom?'Cambiar mi sonido':'Importar mi sonido'}<input id="csfile" type="file" accept="audio/*" class="sr-only"></label>${kcSound.hasCustom?'<button class="btn ghost w-full text-sm mt-2" id="csdel"><i data-lucide="trash-2"></i>Quitar mi sonido</button>':''}<p class="text-xs mt-2" style="color:var(--mu)">Suena en la app cuando un evento llega a cero. El sonido de las notificaciones lo controla el sistema.</p></div>
 <div class="box p-4 flex items-center gap-3"><i data-lucide="battery-charging" class="text-[#58cc02]"></i><div class="flex-1"><p>Ahorro de batería</p><p class="text-xs" style="color:var(--mu)">Menos animaciones, para celulares lentos</p></div><button class="sw" role="switch" aria-label="Ahorro de batería" aria-checked="${saver}" id="sv"></button></div>
 ${title('languages','Idioma / Language')}<div class="grid grid-cols-3 gap-3">${[['es','Español'],['en','English'],['pt','Português']].map(([v,l])=>`<button class="btn ghost text-sm ${LANG===v?'on':''}" data-lang="${v}">${l}</button>`).join('')}</div>
 ${title('list','Lista de eventos')}<div class="grid grid-cols-2 gap-3">${[['scroll','Scroll infinito','infinity'],['page','Paginado','book-open']].map(([v,l,i])=>`<button class="btn ghost text-sm ${listMode===v?'on':''}" data-lm="${v}"><i data-lucide="${i}"></i>${l}</button>`).join('')}</div>
 <button class="btn blue w-full" id="bk"><i data-lucide="cloud-upload"></i>Hacer copia de seguridad</button>
 <button class="btn ghost w-full" id="ics"><i data-lucide="calendar-plus"></i>Importar desde calendario</button>
 <button class="btn ghost w-full" id="imev"><i data-lucide="inbox"></i>Importar evento compartido</button>
 ${title('info','Información y soporte')}${link('file-text','Términos de servicio','terminos')}${link('shield','Política de privacidad','privacidad')}
 <button class="box w-full p-4 flex gap-3 items-center text-left active:scale-95 transition" id="faq">${inner('circle-help','Preguntas frecuentes')}</button>
 ${link('message-circle','Enviar comentario','contacto')}
 <a class="box w-full p-4 flex gap-3 items-center active:scale-95 transition" href="https://ko-fi.com/choxypop" target="_blank" rel="noopener">${inner('heart','Donar en Ko-fi')}</a>
 <p class="text-center text-sm pt-4 select-none" style="color:var(--mu)" id="ver">v${APP_VERSION}</p></div>`);
 // Oculto: 7 toques seguidos en el número de versión activan el modo desarrollador
 {let n=0,tm;$('#ver').onclick=()=>{clearTimeout(tm);tm=setTimeout(()=>n=0,2500);if(++n<7)return;n=0;if(kcDev.on)return toast('El modo desarrollador ya está activo');kcDev.set(true);dlog('dev','Modo desarrollador activado · v'+APP_VERSION);toast('Modo desarrollador activado: usa el botón de consola');}}
 body.querySelectorAll('[data-t]').forEach(x=>x.onclick=()=>{theme=x.dataset.t;save('theme',theme);applyTheme();settings()});
 $('#nt').onclick=async e=>{
  const btn=e.currentTarget,on=!notif;
  if(on&&kcBridge.isEmbedded){try{const r=await kcBridge.requestNotificationPermission();if(!r.granted)return toast('Permiso de notificaciones denegado')}catch(err){return toast(err.message)}}
  notif=on;save('notif',notif);btn.setAttribute('aria-checked',notif);
 };
 body.querySelectorAll('[data-cs]').forEach(b=>b.onclick=()=>{kcSound.setVariant(b.dataset.cs);kcSound.preview();body.querySelectorAll('[data-cs]').forEach(x=>x.classList.toggle('on',x===b))});
 $('#csfile').onchange=e=>{const f=e.target.files[0];if(!f)return;if(f.size>700*1024)return toast('El audio es muy pesado (máximo 700 KB)');const r=new FileReader();r.onload=()=>{if(!kcSound.setCustom(r.result))return toast('No se pudo guardar el audio');kcSound.setVariant('custom');kcSound.preview();settings()};r.readAsDataURL(f)};
 if($('#csdel'))$('#csdel').onclick=()=>{kcSound.clearCustom();settings()};
 $('#sv').onclick=e=>{saver=!saver;save('saver',saver);e.currentTarget.setAttribute('aria-checked',saver);applySaver()};
 $('#snd').onclick=e=>{const v=!kcSound.on;kcSound.set(v);e.currentTarget.setAttribute('aria-checked',v)};
 body.querySelectorAll('[data-lang]').forEach(x=>x.onclick=()=>setLang(x.dataset.lang));
 body.querySelectorAll('[data-lm]').forEach(x=>x.onclick=()=>{listMode=x.dataset.lm;save('listmode',listMode);shown=PAGE;page=0;render();settings()});
 $('#bk').onclick=backupMenu;
 $('#ics').onclick=icsMenu;
 $('#imev').onclick=()=>importEventMenu();
 $('#faq').onclick=()=>open('Preguntas frecuentes',FAQ.map(([q,r])=>`<div class="box p-5 mb-3"><p class="text-[#58cc02]">${q}</p><p class="mt-1">${r}</p></div>`).join(''),settings);
}

function filterMenu(){
 const used=t=>items.filter(c=>c.tags?.includes(t)).length;
 open('Etiquetas',['',...tags].map(t=>`<div class="flex gap-2 mb-4"><button class="btn ghost flex-1 ${filter===t?'on':''}" data-f="${esc(t)}"><i data-lucide="${t?'tag':'layers'}"></i>${t?esc(t)+' · '+used(t):'Ver todos'}</button>${t?`<button class="btn ghost !px-3" data-del="${esc(t)}" aria-label="Eliminar etiqueta"><i data-lucide="trash-2"></i></button>`:''}</div>`).join('')+'<button class="btn ghost w-full text-sm" id="clean"><i data-lucide="sparkles"></i>Quitar etiquetas sin eventos</button>');
 body.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{filter=b.dataset.f;shown=PAGE;page=0;$('#filter').classList.toggle('on',!!filter);close();render()});
 body.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{
  if(!b.dataset.sure){b.dataset.sure=1;b.className='btn red !px-3';return}   // segundo toque = eliminar
  const t=b.dataset.del;tags=tags.filter(x=>x!==t);items.forEach(c=>{if(c.tags)c.tags=c.tags.filter(x=>x!==t)});
  save('tags',tags);save('items',items);if(filter===t){filter='';$('#filter').classList.remove('on')}render();filterMenu();
 });
 $('#clean').onclick=()=>{const n=tags.length;tags=tags.filter(used);save('tags',tags);toast((n-tags.length)+' etiquetas eliminadas');filterMenu()};
}

function intro(){
 // Las escenas animadas están en js/intro-scenes.js
 const S=[['img/presentacion-1.png','#58cc02','¡Bienvenido a KumoCount!','Tu app de cuenta atrás totalmente gratis.'],['img/presentacion-2.png','#1cb0f6','Crea y respalda','Aquí podrás crear cuentas atrás de eventos y hacer copias de seguridad exportando un archivo TXT o usando tu cuenta de Google Drive.'],['img/presentacion-3.png','#ce82ff','¡Sin anuncios!','Nada de interrupciones. Incluye funciones que creerías de pago: imágenes dentro del círculo, colores, fuentes, reloj de arena, modo líquido y más.'],['img/presentacion-4.png','#ff9600','Próximamente','Widgets para tu pantalla de inicio.']];
 const el=$('#intro');let n=0,x=null,dx=0;
 el.innerHTML=`<div class="flex flex-1 min-h-0" id="track" style="transition:transform .4s cubic-bezier(.3,1.2,.5,1)">${S.map((s,i)=>`<div class="sl w-full shrink-0 flex flex-col items-center justify-center text-center px-8 select-none"><div class="w-full max-w-xs aspect-[4/3] rounded-3xl mb-8 border-4 relative overflow-hidden" style="border-color:${s[1]};background:var(--card);box-shadow:0 8px 0 ${s[1]}55" aria-hidden="true">${INTRO_SCENES[i]}</div><h2 class="text-3xl font-black mb-3">${s[2]}</h2><p class="text-lg max-w-sm" style="color:var(--mu)">${s[3]}</p></div>`).join('')}</div><div id="dots" class="flex justify-center gap-2 mb-5"></div><button class="btn mx-6 mb-8" id="next"></button>`;
 el.classList.replace('hidden','flex');icons();root.classList.add('pz');
 // Precarga: con todas las diapositivas activas un momento (tapadas por la pantalla de carga) se crean las capas y se compilan las animaciones
 el.querySelectorAll('.sl').forEach(d=>d.classList.add('act'));
 const go=i=>{n=Math.max(0,Math.min(3,i));el.querySelectorAll('.sl').forEach((d,k)=>d.classList.toggle('act',k===n));$('#track').style.transform=`translateX(${-n*100}%)`;$('#dots').innerHTML=S.map((_,k)=>`<span class="h-3 rounded-full transition-all" style="width:${k===n?32:12}px;background:${k===n?'#58cc02':'var(--line)'}"></span>`).join('');$('#next').textContent=n===3?'¡Empezar!':'Continuar'};
 $('#next').onclick=()=>{if(n<3)return go(n+1);save('seen',true);root.classList.remove('pz');el.classList.replace('flex','hidden')};
 const t=$('#track');
 t.onpointerdown=e=>{x=e.clientX;dx=0;t.setPointerCapture(e.pointerId);t.style.transition='none'};
 t.onpointermove=e=>{if(x===null)return;dx=e.clientX-x;t.style.transform=`translateX(calc(${-n*100}% + ${dx}px))`};
 t.onpointerup=t.onpointercancel=()=>{if(x===null)return;x=null;t.style.transition='transform .4s cubic-bezier(.3,1.2,.5,1)';go(n+(dx<-50?1:dx>50?-1:0));dx=0};
 window.introReady=new Promise(r=>setTimeout(()=>{go(0);r()},900));
}
$('#cfg').onclick=settings;
$('#filter').onclick=filterMenu;
$('#share').onclick=shareMenu;
$('#add').onclick=()=>editor();
$('#list').onclick=e=>{if(sorting||e.target.closest('.grip'))return;const b=e.target.closest('[data-id]');b&&detail(byId(b.dataset.id))};
$('#sortbar').onclick=()=>{sorting=!sorting;if(!sorting)toast('Orden guardado');render()};
$('#more').onclick=e=>{const b=e.target.closest('button');if(!b)return;page+=b.id==='pn'?1:-1;render();scrollTo({top:0,behavior:'smooth'})};
$('#list').onkeydown=e=>{if(e.key==='Enter')e.target.click()};
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;save('tab',tab);sorting=false;shown=PAGE;page=0;render()});
$('#list').onpointerdown=e=>{
 const h=e.target.closest('.grip');if(!h)return;e.preventDefault();
 const card=h.closest('[data-id]'), ids=sorted().map(c=>c.id);card.classList.add('drag');
 const move=ev=>{
  if(ev.clientY<90)scrollBy(0,-12);else if(ev.clientY>innerHeight-90)scrollBy(0,12);
  const o=document.elementFromPoint(ev.clientX,ev.clientY)?.closest('[data-id]');
  if(!o||o===card||o._busy)return;
  const cards=[...$('#list').children], first=cards.map(x=>x.getBoundingClientRect());
  ids.splice(ids.indexOf(o.dataset.id),0,...ids.splice(ids.indexOf(card.dataset.id),1));
  ids.forEach((id,i)=>{const el=$(`[data-id="${id}"]`);if(el)el.style.order=i});
  cards.forEach((x,i)=>{const a=first[i],b=x.getBoundingClientRect();if(a.x!==b.x||a.y!==b.y){x._busy=true;x.animate([{transform:`translate(${a.x-b.x}px,${a.y-b.y}px)`},{transform:'none'}],200).onfinish=()=>x._busy=false}});
 };
 const up=()=>{removeEventListener('pointermove',move);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);card.classList.remove('drag');items.forEach(c=>c.pos=ids.indexOf(c.id));save('items',items)};
 addEventListener('pointermove',move);addEventListener('pointerup',up);addEventListener('pointercancel',up);
};
let saver=load('saver',false);
function applySaver(){root.classList.toggle('saver',!!saver);$('#list').classList.toggle('lite',!!saver||live.size>4)}
applySaver();
render();icons();kcDev.init();(function loop(){tick();setTimeout(loop,saver?2000:1000)})();
if(!load('seen',false))intro();

kcBridge.syncNotifications(); // al abrir la app: manda los eventos al shell

// Pantalla de carga: se quita cuando la app, las fuentes y el tema ya están listos (evita el parpadeo claro -> oscuro)
Promise.race([Promise.all([document.fonts.ready,window.introReady||0]),new Promise(r=>setTimeout(r,2500))]).then(()=>setTimeout(()=>{const b=$('#boot');root.classList.add('ready');if(!b)return;b.classList.add('out');setTimeout(()=>b.remove(),500)},350));

$('#news').onclick=newsOpen;
newsInit();   // al entrar: punto rojo y lectura de news.json
// Botón Atrás de Android: cierra lo que esté abierto y, si no hay nada, pide salir de la app
addEventListener('kc-back',()=>{
 const dlg=document.querySelector('.fixed.inset-0.z-50 [data-r=""]');if(dlg)return dlg.click();
 if(sheet.classList.contains('open'))return $('#back')?.click();
 if(sorting){sorting=false;render();return}
 kcBridge.post('exit_app');
});
