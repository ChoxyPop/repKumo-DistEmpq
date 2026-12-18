// Idiomas: español (por defecto) e inglés. El texto en español se traduce con el diccionario de abajo.
// Para agregar o corregir una traducción, edita una línea:  texto en español|English text
const LANG = (() => { try { return JSON.parse(localStorage.getItem('cdp_lang')) || ((navigator.language || 'es').slice(0, 2) === 'en' ? 'en' : 'es'); } catch { return 'es'; } })();
const setLang = l => { try { localStorage.setItem('cdp_lang', JSON.stringify(l)); } catch {} location.reload(); };
document.documentElement.lang = LANG;
const DICT = `Cronológico|Chronological
Mi orden|My order
Filtrar por etiqueta|Filter by tag
Ajustes|Settings
Crear cuenta atrás|Create countdown
Compartir|Share
Aún no tienes cuentas atrás|You have no countdowns yet
Nada con esta etiqueta|Nothing with this tag
Toca el botón + para crear la primera.|Tap + to create your first one.
Editar orden|Edit order
Guardar orden|Save order
Orden guardado|Order saved
Arrastrar|Drag
Cada día|Every day
Cada mes|Every month
Cada año|Every year
Desde|Since
Apariencia|Appearance
Claro|Light
Oscuro|Dark
Notificaciones|Notifications
Lista de eventos|Event list
Scroll infinito|Infinite scroll
Paginado|Paged
Hacer copia de seguridad|Back up
Información y soporte|Info & support
Términos de servicio|Terms of service
Política de privacidad|Privacy policy
Preguntas frecuentes|FAQ
Enviar comentario|Send feedback
Donar en Ko-fi|Donate on Ko-fi
Copia de seguridad|Backup
Iniciar sesión con Google|Sign in with Google
Ajustes de Google|Google settings
Exportar respaldo|Export backup
Importar respaldo|Import backup
Respaldo restaurado|Backup restored
Ese archivo no es un respaldo válido|That file is not a valid backup
Primero crea un evento|Create an event first
Descargar imagen|Download image
Este navegador no permite compartir. Usa Descargar.|Sharing isn't supported here. Use Download.
Faltan|Time left
Han pasado|Time since
¡Ya llegó!|It's here!
para|until
desde|since
Nueva cuenta atrás|New countdown
Editar cuenta atrás|Edit countdown
Cuenta atrás|Countdown
Nombre del evento|Event name
Mi cumpleaños|My birthday
Mi evento|My event
Descripción|Description
Opcional|Optional
Etiquetas|Tags
Nueva etiqueta|New tag
Todo el día|All day
Fecha|Date
Repetir|Repeat
Nunca|Never
Diario|Daily
Mensual|Monthly
Anual|Yearly
Cada X días|Every X days
Cada cuántos días|Every how many days
Avisarme|Notify me
En el momento|At the time
5 minutos antes|5 minutes before
30 minutos antes|30 minutes before
1 hora antes|1 hour before
3 horas antes|3 hours before
1 día antes|1 day before
2 días antes|2 days before
1 semana antes|1 week before
Personalizado…|Custom…
minutos|minutes
horas|hours
días|days
semanas|weeks
segundos|seconds
Guardar aviso como predeterminado|Save reminder as default
Aviso predeterminado guardado|Default reminder saved
Personalizar estilo|Customize style
Barra|Bar
Líquido|Liquid
Burbujas|Bubbles
Batería|Battery
Arena|Sand
Número|Number
Texto|Text
Fondo|Background
Barra/agua|Bar/water
Fuente|Font
Importar fuente|Import font
Elegir imagen de fondo|Choose background image
Quitar imagen|Remove image
Borde en el texto|Text outline
Guardar este estilo como predeterminado|Save this style as default
Restaurar estilo de fábrica|Reset to factory style
Estilo predeterminado guardado|Default style saved
Guardar|Save
Guardado|Saved
Eliminar|Delete
Toca otra vez para eliminar|Tap again to delete
Elige una fecha válida.|Pick a valid date.
Elige una fecha futura.|Pick a future date.
Para contar desde, elige una fecha pasada.|To count since, pick a past date.
Usa un .ttf, .otf o .woff de menos de 1,5 MB|Use a .ttf, .otf or .woff under 1.5 MB
No se pudo leer esa fuente|Couldn't read that font
No se pudo leer esa imagen. Prueba con un JPG o PNG.|Couldn't read that image. Try a JPG or PNG.
No se pudo guardar. Prueba sin imagen o con otra más pequeña.|Couldn't save. Try without an image or a smaller one.
Editar|Edit
Evento eliminado|Event deleted
Ver todos|Show all
Quitar etiquetas sin eventos|Remove unused tags
Eliminar etiqueta|Delete tag
Agregar etiqueta|Add tag
Cuándo avisar|When to notify
Cantidad|Amount
Unidad|Unit
Volver|Back
Sincronización automática|Automatic sync
Guarda los cambios en Drive|Saves changes to Drive
Sincronizar|Sync
Borrar copia|Delete backup
Tienes cambios sin guardar en los ajustes de Google.|You have unsaved Google settings changes.
Guardar ajustes|Save settings
Cerrar sesión|Sign out
Aún sin sincronizar|Not synced yet
Sesión cerrada (tus eventos siguen aquí)|Signed out (your events are still here)
Ajustes de Google guardados|Google settings saved
Se borrará al guardar los ajustes|Will be deleted when you save settings
Copia de Drive eliminada|Drive backup deleted
Todo está al día|Everything is up to date
Primera copia subida a Google Drive|First backup uploaded to Google Drive
Cambios guardados en Google Drive|Changes saved to Google Drive
Copia descargada de Google Drive|Backup downloaded from Google Drive
Usar la de Drive|Use Drive's copy
Mantener la mía y sobrescribir Drive|Keep mine and overwrite Drive
Eliminar copia|Delete backup
Cancelar|Cancel
Continuar|Continue
¡Empezar!|Get started!
Anterior|Previous
Siguiente|Next
¡Hoy!|Today!
¡Llegó!|It's here!
aún no|not yet
elige fecha|pick a date
año|year
años|years
mes|month
meses|months
día|day
hora|hour
minuto|minute
segundo|second
Archivo guardado|File saved
Permiso de notificaciones denegado|Notification permission denied
¡Bienvenido a KumoCount!|Welcome to KumoCount!
Tu app de cuenta atrás totalmente gratis.|Your completely free countdown app.
Crea y respalda|Create and back up
Aquí podrás crear cuentas atrás de eventos y hacer copias de seguridad exportando un archivo TXT o usando tu cuenta de Google Drive.|Create event countdowns and back them up by exporting a TXT file or using your Google Drive account.
¡Sin anuncios!|No ads!
Nada de interrupciones. Incluye funciones que creerías de pago: imágenes dentro del círculo, colores, fuentes, reloj de arena, modo líquido y más.|No interruptions. Includes features you'd expect to pay for: images inside the circle, colors, fonts, hourglass, liquid mode and more.
Próximamente|Coming soon
Crear|Create
Gratis|Free
Widgets para tu pantalla de inicio.|Widgets for your home screen.
¿Dónde se guardan mis datos?|Where is my data stored?
En este dispositivo, con localStorage.|On this device, using localStorage.
¿Cómo edito un evento?|How do I edit an event?
Tócalo en la pantalla principal.|Tap it on the main screen.
¿Es gratis?|Is it free?
Sí, y sin anuncios.|Yes, and ad-free.
Sonidos|Sounds
Novedades|News
Fijado|Pinned
Tu versión está desactualizada|Your version is outdated
Versión desactualizada|Outdated version
Cargando…|Loading…
No se pudieron cargar las novedades.|Couldn't load the news.
Sin novedades por ahora.|No news for now.
Barra de progreso desde|Progress bar starts
Desde que se crea|From creation
7 días antes|7 days before
30 días antes|30 days before
90 días antes|90 days before
1 año antes|1 year before
Personalizado (días)|Custom (days)
Elegir fecha|Pick a date
Días hasta la fecha límite|Days until the deadline
Formato de la cuenta atrás|Countdown format
Automático|Automatic
Años|Years
Meses|Months
Semanas|Weeks
Días|Days
Horas|Hours
Minutos|Minutes
semana|week
Celebrar al llegar|Celebrate on arrival
¿Necesito conexión a internet?|Do I need an internet connection?
No. KumoCount funciona 100% sin conexión. Solo necesitas internet para sincronizar con Google Drive o abrir enlaces externos.|No. KumoCount works 100% offline. You only need internet to sync with Google Drive or open external links.
Tus cuentas atrás se guardan directamente en tu dispositivo. Si quieres protegerlas al cambiar de teléfono, puedes exportar un archivo kumocount-backup.txt o usar la copia de seguridad en Google Drive.|Your countdowns are stored directly on your device. To protect them when changing phones, export a kumocount-backup.txt file or use the Google Drive backup.
¿Cómo edito, elimino o cambio el orden de un evento?|How do I edit, delete or reorder an event?
Toca cualquier evento para editarlo o eliminarlo. Para ordenarlos a tu gusto, entra a la pestaña "Mi orden", toca "Editar orden" y arrástralos.|Tap any event to edit or delete it. To order them your way, open the "My order" tab, tap "Edit order" and drag them.
¿Cómo funcionan las notificaciones?|How do notifications work?
Actívalas en Ajustes y elige cuándo quieres recibir el aviso dentro de cada evento (en el momento, minutos, horas o días antes, o un tiempo personalizado).|Turn them on in Settings and choose when to be notified inside each event (at the time, minutes, hours or days before, or a custom time).
¿Cómo personalizo los colores, fuentes o imágenes?|How do I customize colors, fonts or images?
Al crear o editar un evento, abre "Personalizar estilo". Puedes elegir el diseño (barra, líquido, burbujas, batería o reloj de arena), subir tu propia fuente (.ttf/.otf/.woff) o poner una imagen de fondo.|When creating or editing an event, open "Customize style". You can pick the design (bar, liquid, bubbles, battery or hourglass), upload your own font (.ttf/.otf/.woff) or set a background image.
¿Qué es el modo "Desde"?|What is "Since" mode?
En vez de contar cuánto falta, cuenta cuánto tiempo ha pasado desde una fecha importante (como un aniversario, un logro o un hábito).|Instead of counting what's left, it counts how long it has been since an important date (like an anniversary, an achievement or a habit).
¿Cómo paso mis eventos a otro dispositivo?|How do I move my events to another device?
Ve a Ajustes → Hacer copia de seguridad → Exportar respaldo. En el otro dispositivo, elige "Importar respaldo" y selecciona el archivo kumocount-backup.txt.|Go to Settings → Back up → Export backup. On the other device, choose "Import backup" and select the kumocount-backup.txt file.
¿Es gratis y sin anuncios?|Is it free and ad-free?
Sí, KumoCount es completamente gratis y no muestra anuncios. Si te gusta el proyecto, puedes apoyarlo desde el botón de Ko-fi en Ajustes.|Yes, KumoCount is completely free and shows no ads. If you like the project, you can support it with the Ko-fi button in Settings.`;
const D = {}; DICT.split('\n').forEach(l => { const i = l.indexOf('|'); if (i > 0) D[l.slice(0, i)] = l.slice(i + 1); });
const UN = { año:'year', mes:'month', día:'day', hora:'hour', minuto:'minute', segundo:'second' };
const PRE = [['No se pudo sincronizar: ', 'Could not sync: '], ['No se pudo iniciar sesión con Google ', 'Could not sign in with Google '], ['Error: ', 'Error: ']];
function T(s) {
  if (LANG !== 'en' || !s) return s;
  const k = s.trim(); if (!k) return s;
  if (k in D) return s.replace(k, D[k]);
  let m;
  if ((m = k.match(/^(\d+) (año|mes|día|hora|minuto|segundo)(?:s|es)?$/))) return s.replace(k, m[1] + ' ' + UN[m[2]] + (m[1] === '1' ? '' : 's'));
  if ((m = k.match(/^Cada (\d+) días$/))) return s.replace(k, 'Every ' + m[1] + ' days');
  if ((m = k.match(/^(\d+) etiquetas eliminadas$/))) return s.replace(k, m[1] + ' tags removed');
  if ((m = k.match(/^Desde el (.+)$/))) return s.replace(k, 'Since ' + m[1]);
  if ((m = k.match(/^Tu versión \((.+)\) está desactualizada\. Última: (.+)$/))) return s.replace(k, 'Your version (' + m[1] + ') is outdated. Latest: ' + m[2]);
  if ((m = k.match(/^Última sincronización: (.+)$/))) return s.replace(k, 'Last sync: ' + m[1]);
  for (const [a, b] of PRE) if (k.startsWith(a)) return s.replace(a, b);
  return s;
}
// Traduce lo que ya está en pantalla y todo lo que se agregue después
function tr(root) {
  if (LANG !== 'en') return;
  if (root.nodeType === 3) { const v = T(root.nodeValue); if (v !== root.nodeValue) root.nodeValue = v; return; }
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) { if (n.parentNode.closest('script,style,textarea')) continue; const v = T(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; }
  root.querySelectorAll?.('[placeholder],[aria-label],[title],[alt]').forEach(e => ['placeholder', 'aria-label', 'title', 'alt'].forEach(a => { const v = e.getAttribute(a); if (v) { const t = T(v); if (t !== v) e.setAttribute(a, t); } }));
}
if (LANG === 'en') {
  new MutationObserver(ms => ms.forEach(m => { if (m.type === 'characterData') tr(m.target); else m.addedNodes.forEach(tr); })).observe(document.documentElement, { childList:true, subtree:true, characterData:true });
  tr(document.body);
}
