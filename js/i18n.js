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
KumoCount te permite crear contadores de días para cumpleaños, viajes, estrenos o cualquier fecha importante, con círculos que tú personalizas. Gratis, sin publicidad y con respaldo.|KumoCount lets you create day counters for birthdays, trips, releases or any important date, with circles you customize. Free, ad-free and with backup.
Abrir la app|Open the app
Descargar app|Download app
Con respaldo|With backup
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
Exporta tu respaldo como archivo TXT o sincroniza automáticamente con tu Google Drive.|Export your backup as a TXT file or sync automatically with your Google Drive.
Celebración al llegar|Celebration at zero
Cuando una cuenta atrás llega a cero, la app celebra con sonido y mensaje. Puedes desactivarlo en cada evento.|When a countdown reaches zero, the app celebrates with a sound and a message. You can turn it off for each event.
Novedades en la app|News in the app
Entérate de las mejoras y nuevas funciones sin salir de KumoCount, desde la sección de novedades.|Catch up on improvements and new features without leaving KumoCount, from the news section.
¿Cómo paso mis eventos a otro teléfono?|How do I move my events to another phone?
Ve a Ajustes, Copia de seguridad y elige Exportar respaldo: se guarda un archivo TXT (kumocount-backup.txt). En el otro dispositivo elige Importar respaldo y selecciona ese archivo. También puedes usar la copia en Google Drive.|Go to Settings, Backup and choose Export backup: a TXT file (kumocount-backup.txt) is saved. On the other device choose Import backup and select that file. You can also use the Google Drive backup.
Prueba cerrada en curso|Closed test in progress
KumoCount está en|KumoCount is in
prueba cerrada|closed testing
Es mi primera app y antes de publicarla para todos, Google pide que un grupo de personas la pruebe durante 14 días seguidos. Si quieres ayudarme y estrenar KumoCount antes que nadie, puedes unirte.|This is my first app, and before releasing it to everyone, Google requires a group of people to test it for 14 days in a row. If you want to help me and try KumoCount before anyone else, you can join.
Unirme a la prueba cerrada|Join the closed test
Probar la versión web|Try the web version
Necesitas un teléfono Android con Google Play y una cuenta de Google.|You need an Android phone with Google Play and a Google account.
Cómo unirte|How to join
Pulsa el botón|Press the button
Usa «Unirme a la prueba cerrada» desde tu teléfono Android, con la misma cuenta de Google que usas en Google Play.|Use "Join the closed test" from your Android phone, with the same Google account you use on Google Play.
Acepta ser tester|Accept to be a tester
Se abre una página de Google Play donde puedes aceptar la invitación para probar la app.|A Google Play page opens where you can accept the invitation to test the app.
Instala KumoCount|Install KumoCount
Descarga la app desde Google Play, igual que cualquier otra.|Download the app from Google Play, like any other.
Úsala unos días|Use it for a few days
Mantén la app instalada durante los 14 días de la prueba y ábrela de vez en cuando. Con eso me ayudas muchísimo.|Keep the app installed during the 14 days of the test and open it from time to time. That helps me a lot.
14 días|14 days
La prueba dura 14 días seguidos. Después de ese tiempo, la app podrá publicarse para todos.|The test lasts 14 days in a row. After that, the app can be released to everyone.
Cupos limitados|Limited spots
Google pide un mínimo de testers y el grupo de la prueba tiene un número máximo de lugares.|Google requires a minimum number of testers and the test group has a maximum number of spots.
Tu opinión cuenta|Your opinion matters
Si algo falla o tienes ideas, escríbeme desde la página de Contacto.|If something fails or you have ideas, write to me from the Contact page.
Preguntas sobre la prueba|Questions about the test
¿Cuesta algo participar?|Does it cost anything to take part?
No. Participar en la prueba es gratis y la app no tiene anuncios.|No. Taking part in the test is free and the app has no ads.
¿Qué pasa con mis eventos cuando termine la prueba?|What happens to my events when the test ends?
Tus eventos se guardan en tu dispositivo. Si quieres tenerlos a salvo, exporta un archivo TXT de respaldo o sincroniza con tu Google Drive desde Ajustes.|Your events are saved on your device. To keep them safe, export a TXT backup file or sync with your Google Drive from Settings.
¿Puedo salir de la prueba cuando quiera?|Can I leave the test whenever I want?
Sí, pero para que la prueba cuente es importante mantener la app instalada durante los 14 días. Si no puedes, avísame y lo hablamos.|Yes, but for the test to count it's important to keep the app installed for the 14 days. If you can't, let me know and we'll talk.
¿Puedo usar KumoCount sin unirme?|Can I use KumoCount without joining?
Por ahora no: la versión web todavía está en desarrollo y la app de Android solo se puede instalar si estás en la lista de testers. Escríbeme y te agrego.|Not for now: the web version is still in development and the Android app can only be installed if you're on the testers list. Write to me and I'll add you.
¿Qué diferencias hay entre la versión web y la app móvil?|What's the difference between the web version and the mobile app?
La versión web necesita internet y guarda tus eventos en el navegador. Los avisos solo suenan con la pestaña abierta y compartir en redes no está disponible. La app móvil funciona sin conexión, avisa aunque esté cerrada y permite compartir. En ambas puedes respaldar en Google Drive o con un archivo TXT.|The web version needs internet and saves your events in the browser. Alerts only sound while the tab is open and sharing to social apps isn't available. The mobile app works offline, alerts you even when closed and lets you share. On both you can back up to Google Drive or with a TXT file.
Importa desde tu calendario|Import from your calendar
Trae tus eventos de Google Calendar, Apple Calendar u Outlook con un archivo .ics, y duplica cualquier evento con un toque.|Bring in your events from Google Calendar, Apple Calendar or Outlook with an .ics file, and duplicate any event with one tap.
Español, inglés y portugués|Spanish, English and Portuguese
Usa KumoCount en tu idioma. También puedes ocultar la etiqueta bajo el número o invertir el sentido de la barra.|Use KumoCount in your language. You can also hide the label under the number or reverse the bar direction.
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
Crea imágenes lindas con fondos y formatos a elegir, listas para tus redes o mensajes.|Create beautiful images with backgrounds and formats of your choice, ready for your socials or messages.
Ver cómo funciona|See how it works
Pásale uno o varios eventos a un amigo con un código y los importa en su app.|Send one or several events to a friend with a code and they import them in their app.
Eventos de día fijo|Fixed-day events
Para fechas como el tercer domingo de octubre: se calculan solas cada año.|For dates like the third Sunday of October: they are calculated automatically every year.
Licencias|Licenses
Español, English y Português|Español, English and Português
Compartir eventos|Share events
Pásale un evento a un amigo con un código o enlace y lo importa en su app.|Send an event to a friend with a code or link and they import it in their app.
Sonido de celebración|Celebration sound
Elige entre tres sonidos o usa uno propio cuando llegue el gran día.|Pick one of three sounds or use your own when the big day arrives.
Modo ahorro de batería|Battery saver mode
Reduce animaciones para que funcione fluido en teléfonos modestos.|Reduces animations so it runs smoothly on modest phones.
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
Tus datos, bajo tu control|Your data, under your control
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
Si inicias sesión con Google, KumoCount puede sincronizar tus eventos en una carpeta privada de tu Drive. La sincronización automática dura cerca de una hora: por seguridad, Google cierra la sesión pasado ese tiempo y hay que volver a iniciar sesión. También puedes sincronizar a mano o borrar la copia cuando quieras.|If you sign in with Google, KumoCount can sync your events to a private folder in your Drive. Automatic sync lasts about an hour: for security, Google ends the session after that and you need to sign in again. You can also sync manually or delete the copy whenever you want.
¿Puedo usar KumoCount en el navegador y en Android?|Can I use KumoCount in the browser and on Android?
La versión web todavía está en desarrollo (muy pronto). Para Android, la app está en prueba cerrada en Google Play: puedes unirte desde Descargar app.|The web version is still in development (coming soon). On Android, the app is in closed testing on Google Play: you can join from Download app.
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
Estamos terminando la versión web de la app. Mientras tanto, puedes unirte a la prueba cerrada para Android.|We're finishing the web version of the app. In the meantime, you can join the closed test for Android.
Preparando todo…|Getting everything ready…
Primero tienes que estar en mi lista de testers|First, you need to be on my testers list
Para instalar la app, tu cuenta de Google Play debe estar en mi lista de testers. Si no lo estás, Google Play te mostrará «no encontrado». Envíame el correo de tu cuenta de Google Play y te agrego.|To install the app, your Google Play account must be on my testers list. If it isn't, Google Play will show "not found". Send me the email of your Google Play account and I'll add you.
Envíame tu correo|Send me your email
Escríbeme a kumocount@choxypop.com o por WhatsApp con el correo de la cuenta de Google que usas en Google Play.|Write to me at kumocount@choxypop.com or on WhatsApp with the email of the Google account you use on Google Play.
Espera mi aviso|Wait for my confirmation
Te agrego a la lista de testers y te confirmo. Sin este paso Google Play no encuentra la app.|I'll add you to the testers list and confirm. Without this step Google Play can't find the app.
Acepta e instala|Accept and install
Con el botón «Unirme a la prueba cerrada», desde tu Android y con esa misma cuenta, acepta ser tester y descarga KumoCount desde Google Play.|Use the "Join the closed test" button from your Android with that same account, accept being a tester and download KumoCount from Google Play.
Google Play me dice «no encontrado», ¿qué hago?|Google Play says "not found", what do I do?
Significa que tu cuenta todavía no está en mi lista de testers. Envíame el correo de tu cuenta de Google Play a kumocount@choxypop.com o por WhatsApp y te agrego. Después vuelve a abrir el enlace de la prueba cerrada con esa misma cuenta.|It means your account isn't on my testers list yet. Send me the email of your Google Play account at kumocount@choxypop.com or on WhatsApp and I'll add you. Then open the closed test link again with that same account.
¡Hola! Soy Kumo. Te ayudo a no olvidar lo que importa.|Hi! I'm Kumo. I help you remember what matters.
Toca un círculo y mira cómo cambia.|Tap a circle and watch it change.
Gratis, sin anuncios y sin trucos.|Free, no ads and no tricks.
Tu guía dentro de la app|Your guide inside the app
Conoce a|Meet
Kumo es la mascota de KumoCount y te acompaña dentro de la app: te da la bienvenida, te enseña a crear tu primer evento y a activar los avisos con un tutorial opcional, y te avisa cuando hay novedades o una versión nueva.|Kumo is KumoCount's mascot and goes with you inside the app: it welcomes you, shows you how to create your first event and turn on reminders with an optional tutorial, and lets you know about news or a new version.
Tutorial opcional al empezar, que puedes repetir desde Ajustes|Optional tutorial at the start, which you can repeat from Settings
Mensajes claros cuando algo necesita tu atención|Clear messages when something needs your attention
Y se alegra cuando llega tu evento|And it cheers when your event arrives
Tutorial con Kumo|Tutorial with Kumo
Una guía opcional para crear tu primer evento y activar los avisos, que puedes repetir cuando quieras.|An optional guide to create your first event and turn on reminders, which you can repeat anytime.
¿Dónde puedo usar KumoCount?|Where can I use KumoCount?
KumoCount es una app para Android y está en prueba cerrada en Google Play: puedes unirte desde Descargar app. La versión web está en desarrollo.|KumoCount is an Android app and is in closed testing on Google Play: you can join from Download app. The web version is in development.
Aquí no hay nada. ¡Ni un solo evento!|There's nothing here. Not a single event!
¡Gracias por querer probarme! Tu ayuda cuenta mucho.|Thanks for wanting to try me! Your help means a lot.
Son 14 días seguidos usando la app.|It's 14 days in a row using the app.
Contacto|Contact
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
