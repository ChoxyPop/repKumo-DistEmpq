// Cálculo de fechas, repeticiones y tiempo restante
const addM=(d,m)=>{const r=new Date(d),day=r.getDate();r.setDate(1);r.setMonth(r.getMonth()+m);r.setDate(Math.min(day,new Date(r.getFullYear(),r.getMonth()+1,0).getDate()));return r};
const pl=(n,a,b)=>n+' '+(n===1?a:b||a+'s');
function occ(c){
 const b=new Date(c.date.slice(0,10)+'T'+(c.allDay?'00:00':c.date.slice(11)||'00:00')), r=c.repeat||'none';
 if(r==='none')return{t:b,prev:c.start};
 const step=r==='custom'?Math.max(1,Math.floor(+c.every)||1):1;
 const at=k=>{if(r==='month'||r==='year')return addM(b,k*(r==='year'?12:1));const d=new Date(b);d.setDate(d.getDate()+k*step);return d};
 const unit=864e5*({month:31,year:366}[r]||step), dur=c.allDay?864e5:0;
 let k=Math.max(0,Math.floor((Date.now()-b)/unit)-1);
 while(+at(k)+dur<=Date.now())k++;
 return{t:at(k),prev:k?+at(k-1):c.start};
}
function left(c){
 const now=new Date(), up=c.mode==='up';
 if(c.allDay)now.setHours(0,0,0,0);
 let a=now, b=occ(c).t;
 if(up)[a,b]=[b,a]; // cuenta progresiva: desde la fecha hasta hoy
 if(b<=a)return +b===+a&&c.allDay?['🎉','¡Hoy!','']:up?['⏳','aún no','']:['🎉','¡Llegó!',''];
 // Formato elegido (años, meses, semanas...): número con decimales, por ejemplo 7 días = 0.2 meses
 const U=({years:[365.25*864e5,'año','años'],months:[30.4375*864e5,'mes','meses'],weeks:[7*864e5,'semana','semanas'],days:[864e5,'día','días'],hours:[36e5,'hora','horas'],minutes:[6e4,'minuto','minutos']})[c.fmt];
 if(U){const x=(b-a)/U[0],r=x>=100?Math.round(x):Math.round(x*10)/10;return[String(r),r===1?U[1]:U[2],''];}
 let m=(b.getFullYear()-a.getFullYear())*12+b.getMonth()-a.getMonth();
 if(addM(a,m)>b)m--;
 const s=Math.floor((b-a)/1000), d=(c.allDay?Math.round:Math.floor)(s/86400), h=Math.floor(s/3600)%24, mi=Math.floor(s/60)%60, se=s%60;
 const out=(n,u,us,sub)=>[n,n===1?u:us,sub];
 if(m>=12)return out(Math.floor(m/12),'año','años',pl(m%12,'mes','meses'));
 if(m>=1)return out(m,'mes','meses',pl(Math.floor((b-addM(a,m))/864e5),'día'));
 if(d)return out(d,'día','días',c.allDay?'':pl(h,'hora'));
 if(h)return out(h,'hora','horas',pl(mi,'minuto'));
 if(mi)return out(mi,'minuto','minutos',pl(se,'segundo'));
 return out(se,'segundo','segundos','');
}

