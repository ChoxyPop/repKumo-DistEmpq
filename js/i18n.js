// Idiomas: español (por defecto) e inglés. El texto en español se traduce con el diccionario de abajo.
// Para agregar o corregir una traducción, edita una línea:  texto en español|English text
const LANG = (() => { try { return JSON.parse(localStorage.getItem('kc_lang')) || ((navigator.language || 'es').slice(0, 2) === 'en' ? 'en' : 'es'); } catch { return 'es'; } })();
const setLang = l => { try { localStorage.setItem('kc_lang', JSON.stringify(l)); } catch {} location.reload(); };
document.documentElement.lang = LANG;
const DICT = `Contacto|Contact
Abrir app|Open app
Cambiar tema|Toggle theme
Términos y condiciones|Terms and conditions
Política de privacidad|Privacy policy
100% gratis · Sin anuncios|100% free · No ads
La app de|The
cuenta atrás|countdown
para todo lo que importa|app for everything that matters
KumoCount te permite crear contadores de días para cumpleaños, viajes, estrenos o cualquier fecha importante, con círculos que tú personalizas. Gratis, privada y sin publicidad.|KumoCount lets you create day counters for birthdays, trips, releases or any important date, with circles you customize. Free, private and ad-free.
Abrir la app|Open the app
Descargar en Google Play|Get it on Google Play
Privada|Private
Sin anuncios|No ads
Con respaldo|With backup
Vista previa · pruébala|Preview · try it
Mi cumpleaños|My birthday
Progreso|Progress
Barra|Bar
Líquido|Liquid
Burbujas|Bubbles
Batería|Battery
Arena|Sand
días|days
día|day
meses|months
horas|hours
Así se ven|This is how
tus eventos|your events look
Cada cuenta atrás es un círculo con su propio estilo.|Each countdown is a circle with its own style.
Viaje a la playa|Beach trip
Estreno del juego|Game release
Entrega final|Final deadline
Cómo funciona en|How it works in
3 pasos|3 steps
1. Crea tu evento|1. Create your event
Elige el nombre y la fecha, con hora o todo el día, y si se repite cada día, mes o año.|Pick a name and date, with a time or all day, and whether it repeats daily, monthly or yearly.
2. Personalízalo|2. Customize it
Cambia el estilo, los colores, la fuente y la imagen de fondo mientras ves la vista previa.|Change the style, colors, font and background image while watching the live preview.
3. Compártelo y respáldalo|3. Share and back it up
Genera una imagen para compartir y guarda una copia de seguridad cuando quieras.|Generate an image to share and save a backup whenever you want.
Todo incluido,|Everything included,
todo gratis|all free
Imagen de fondo|Background image
Pon una foto dentro del círculo de cada evento.|Put a photo inside each event's circle.
Estilos de progreso|Progress styles
Barra, agua con olas, burbujas, batería o reloj de arena.|Bar, water with waves, bubbles, battery or hourglass.
Colores a tu gusto|Colors your way
Elige el color de la barra, el número, el texto y el fondo.|Choose the color of the bar, number, text and background.
Fuentes|Fonts
Varias fuentes incluidas y la opción de importar la tuya.|Several fonts included, or import your own.
Copia de seguridad|Backup
Exporta un archivo TXT o sincroniza automáticamente con tu Google Drive.|Export a TXT file or sync automatically with your Google Drive.
Rápida y liviana|Fast and lightweight
Sonidos|Sounds
Efectos de sonido al tocar, activar opciones y celebrar, que puedes silenciar cuando quieras.|Sound effects when you tap, toggle options and celebrate, which you can mute whenever you like.
Arranca en segundos, casi al instante, y pesa unos 25 MB ya instalada.|Starts in seconds, almost instantly, and weighs about 25 MB once installed.
¿Cuánto pesa y qué tan rápida es?|How big is it and how fast?
Es muy liviana: ocupa aproximadamente 25 MB ya instalada y arranca en segundos o incluso en milisegundos.|It's very lightweight: about 25 MB once installed, and it starts in seconds or even milliseconds.
¿Tiene sonidos?|Does it have sounds?
Sí. KumoCount incluye efectos de sonido al tocar, activar opciones y celebrar, y puedes desactivarlos cuando quieras.|Yes. KumoCount includes sound effects when you tap, toggle options and celebrate, and you can turn them off any time.
Exporta un archivo de respaldo o sincroniza automáticamente con tu Google Drive.|Export a backup file or sync automatically with your Google Drive.
Etiquetas|Tags
Crea, filtra y elimina etiquetas para organizar tus eventos.|Create, filter and delete tags to organize your events.
Descripción del evento|Event description
Añade notas a cada evento y consúltalas al tocarlo, con opciones para editar o eliminar.|Add notes to each event and read them when you tap it, with options to edit or delete.
Avisos a tu medida|Reminders your way
Elige cuándo te avisa: en el momento, minutos, horas o días antes, o un tiempo personalizado.|Choose when it notifies you: at the time, minutes, hours or days before, or a custom time.
Tu propio orden|Your own order
Ordena por fecha o arrastra tus eventos para dejarlos como quieras.|Sort by date or drag your events into any order.
Cuenta atrás o desde|Countdown or count-up
Mira cuánto falta o cuánto tiempo ha pasado.|See how much is left or how long it has been.
Eventos que se repiten|Repeating events
Diario, mensual, anual o cada cierta cantidad de días.|Daily, monthly, yearly or every few days.
Imagen para compartir|Shareable image
Crea una imagen lista para tus redes o mensajes.|Create an image ready for social media or messages.
¿Para qué usar|Ideas for using
?|
Cumpleaños y aniversarios|Birthdays and anniversaries
Viajes y vacaciones|Trips and holidays
Exámenes y entregas|Exams and deadlines
Estrenos de juegos y series|Game and show releases
Embarazo y bebés|Pregnancy and babies
Metas y hábitos|Goals and habits
Fechas con tu pareja|Dates with your partner
Lanzamientos de trabajo|Work launches
Privada de verdad|Truly private
No recopila ningún tipo de información. Tus eventos viven solo en tu dispositivo y, si no usas el inicio de sesión con Google, no se comparte nada con nadie. Sin anuncios y sin rastreadores.|It collects no information at all. Your events live only on your device and, if you don't use Google sign-in, nothing is shared with anyone. No ads and no trackers.
¿Por qué la hice?|Why did I make it?
Necesitaba una app para guardar fechas importantes y las que encontré cobraban por funciones básicas. Así que creé la mía y decidí hacerla pública y gratis para todos.|I needed an app to save important dates and the ones I found charged for basic features. So I built my own and decided to make it public and free for everyone.
Preguntas frecuentes|Frequently asked questions
¿KumoCount es realmente gratis?|Is KumoCount really free?
Sí. La app es 100% gratuita, no tiene anuncios y todas las funciones de estilos y copia de seguridad están incluidas sin pagar.|Yes. The app is 100% free, has no ads, and all style and backup features are included at no cost.
¿Mis eventos se comparten con alguien?|Are my events shared with anyone?
No. Tus eventos se guardan solo en tu dispositivo. Si no usas el inicio de sesión con Google, no se comparte nada con nadie.|No. Your events are stored only on your device. If you don't use Google sign-in, nothing is shared with anyone.
¿Cómo hago una copia de seguridad de mis cuentas atrás?|How do I back up my countdowns?
Puedes exportar un archivo TXT o iniciar sesión con Google para respaldar tus datos en tu propio Google Drive.|You can export a TXT file or sign in with Google to back up your data to your own Google Drive.
¿Se sincroniza automáticamente con Google Drive?|Does it sync automatically with Google Drive?
Si inicias sesión con Google, KumoCount puede sincronizar tus eventos de forma automática en una carpeta privada de tu Drive. También puedes sincronizar a mano o borrar la copia cuando quieras.|If you sign in with Google, KumoCount can sync your events automatically to a private folder in your Drive. You can also sync manually or delete the copy whenever you want.
¿Puedo usar KumoCount en el navegador y en Android?|Can I use KumoCount in the browser and on Android?
Sí. Funciona en el navegador desde la sección Abrir app y también está disponible para Android en Google Play.|Yes. It works in the browser via Open app and is also available for Android on Google Play.
¿Qué puedo personalizar en cada cuenta atrás?|What can I customize in each countdown?
El estilo de progreso (barra, agua con olas, burbujas, batería o reloj de arena), la imagen de fondo del círculo, los colores, la fuente, las etiquetas, una descripción y si se repite.|The progress style (bar, water with waves, bubbles, battery or hourglass), the circle's background image, colors, font, tags, a description and whether it repeats.
¿Puedo elegir cuándo me avisa de un evento?|Can I choose when I'm notified about an event?
Sí. Para cada evento puedes elegir que te avise en el momento, o 5 minutos, 1 hora, 1 día o 1 semana antes, o poner un tiempo personalizado, y guardar tu elección como predeterminada.|Yes. For each event you can be notified at the time, or 5 minutes, 1 hour, 1 day or 1 week before, or set a custom time, and save your choice as the default.
¿Puedo añadir una descripción a mis eventos?|Can I add a description to my events?
Sí. Al tocar un evento ves su información completa, con la descripción y los botones para editarlo o eliminarlo.|Yes. Tapping an event shows its full details, with the description and buttons to edit or delete it.
¿Te gusta KumoCount?|Do you like KumoCount?
Agradezco las donaciones para seguir creando más apps. Cada aporte ayuda mucho.|Donations are appreciated to keep creating more apps. Every contribution helps a lot.
Donar en Ko-fi|Donate on Ko-fi
Probar la app|Try the app
Cuéntanos qué necesitas y te responderemos al correo que dejes.|Tell us what you need and we'll reply to the email you leave.
Asunto|Subject
Tu correo|Your email
Mensaje|Message
Reportar un error de la app|Report an app bug
Enviar una sugerencia|Send a suggestion
Enviar un comentario|Send a comment
Hacer una consulta|Ask a question
Otro|Other
Escribe aquí tu mensaje|Write your message here
tucorreo@ejemplo.com|youremail@example.com
Enviar mensaje|Send message
Volver al inicio|Back to home
Enviando…|Sending…
Completa la verificación de seguridad (captcha) antes de enviar.|Complete the security check (captcha) before sending.
¡Mensaje enviado! Te responderemos pronto.|Message sent! We'll reply soon.
No se pudo enviar. Escríbenos a kumocount@choxypop.com o por WhatsApp.|Couldn't send. Email us at kumocount@choxypop.com or on WhatsApp.
Completa todos los campos con un correo válido.|Fill in every field with a valid email.
Próximamente|Coming soon
KumoCount en tu navegador,|KumoCount in your browser,
muy pronto|coming very soon
Estamos terminando la versión web de la app. Mientras tanto, puedes descargarla para Android en Google Play.|We're finishing the web version of the app. In the meantime, you can download it for Android on Google Play.
Preparando todo…|Getting everything ready…
Sin instalar nada|Nothing to install
Tus datos en tu dispositivo|Your data on your device
Gratis y sin anuncios|Free and ad-free
listo|ready
no encontrada|not found
Esta página no existe|This page doesn't exist
Parece que este evento se perdió por el camino. Vuelve al inicio o escríbenos si crees que es un error.|Looks like this event got lost along the way. Go back home or write to us if you think it's a mistake.`;
const D = {}; DICT.split('\n').forEach(l => { const i = l.indexOf('|'); if (i > 0) D[l.slice(0, i)] = l.slice(i + 1); });
const UN = { año:'year', mes:'month', día:'day', hora:'hour', minuto:'minute', segundo:'second' };
const PRE = [['Hecho con cariño por ChoxyPop', 'Made with love by ChoxyPop'], ['No se pudo sincronizar: ', 'Could not sync: '], ['No se pudo iniciar sesión con Google ', 'Could not sign in with Google '], ['Error: ', 'Error: ']];
function T(s) {
  if (LANG !== 'en' || !s) return s;
  const k = s.trim(); if (!k) return s;
  if (k in D) return s.replace(k, D[k]);
  let m;
  if ((m = k.match(/^(\d+) (año|mes|día|hora|minuto|segundo)(?:s|es)?$/))) return s.replace(k, m[1] + ' ' + UN[m[2]] + (m[1] === '1' ? '' : 's'));
  if ((m = k.match(/^Cada (\d+) días$/))) return s.replace(k, 'Every ' + m[1] + ' days');
  if ((m = k.match(/^(\d+) etiquetas eliminadas$/))) return s.replace(k, m[1] + ' tags removed');
  if ((m = k.match(/^Desde el (.+)$/))) return s.replace(k, 'Since ' + m[1]);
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
