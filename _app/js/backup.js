// Copia de seguridad: archivo kumocount-backup.txt (contenido comprimido con gzip)
// Lee un respaldo comprimido (gzip) o, si es uno antiguo, texto plano
async function leerRespaldo(file) {
  const buf = await file.arrayBuffer(), u = new Uint8Array(buf);
  return u[0] === 0x1f && u[1] === 0x8b ? await descomprimir(buf) : JSON.parse(new TextDecoder().decode(buf));
}
async function download(blob, name) {
  if (kcBridge.isEmbedded) {   // dentro de la app: el shell guarda el archivo
    const isText = blob.type.startsWith('text/');
    try { await kcBridge.exportFile({ filename:name, mimeType:blob.type || 'application/octet-stream', content:isText ? await blob.text() : await kcBridge.blobToBase64(blob), isBase64:!isText }); toast('Archivo guardado'); }
    catch (e) { toast(e.message); }
    return;
  }
  const a = document.createElement('a');   // navegador normal
  a.href = URL.createObjectURL(blob); a.download = name; a.style.display = 'none';
  document.body.append(a); a.click();   // en el DOM para que Firefox también descargue
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
}

// Revisa cada evento importado para no aceptar datos dañinos
function isValid(c) {
  const color = s => /^#[0-9a-f]{6}$/i.test(s);
  return c && /^\w+$/.test(c.id) && /^\d{4}-\d\d-\d\d(T\d\d:\d\d)?$/.test(c.date)
    && typeof c.name === 'string' && [c.bg,c.num,c.text,c.bar].every(color)
    && /^[\w ]+$/.test(c.font) && (!c.tags || c.tags.every(t => typeof t === 'string')) && (!c.img || /^data:image\/jpeg;base64,[\w+\/=]+$/.test(c.img));
}

function backupMenu() {
  open('Copia de seguridad', `<button class="btn ghost w-full mb-5" id="google"><svg width="22" height="22" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.700 1.2 9.200 3.600l6.900-6.900C35.900 2.400 30.500 0 24 0 14.600 0 6.500 5.400 2.600 13.200l8 6.200C12.400 13.700 17.700 9.5 24 9.5z"/><path fill="#4285F4" d="M47 24.500c0-1.600-.1-3.100-.4-4.500H24v9h12.900c-.6 3-2.300 5.500-4.800 7.200l7.700 6c4.500-4.200 7.200-10.400 7.200-17.700z"/><path fill="#FBBC05" d="M10.500 28.600a14.500 14.500 0 010-9.200l-8-6.200a24 24 0 000 21.600z"/><path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.700-6c-2.200 1.500-4.900 2.300-8.200 2.300-6.300 0-11.600-4.200-13.500-9.900l-8 6.200C6.500 42.600 14.600 48 24 48z"/></svg>${gSession()?'Ajustes de Google':'Iniciar sesión con Google'}</button>
  <button class="btn w-full mb-4" id="exp"><i data-lucide="download"></i>Exportar respaldo</button>
  <label class="btn blue w-full"><i data-lucide="upload"></i>Importar respaldo<input id="imp" type="file" accept=".kumocount,.txt" class="sr-only"></label>`, settings);
  $('#google').onclick = googleEntry;
  $('#exp').onclick = async () => {
    try {
      const gz = await comprimir({ app:'KumoCount', version:1, updatedAt:Date.now(), items, tags, fonts });   // Blob gzip
      if (kcBridge.isEmbedded) {   // dentro de la app: gzip -> base64 -> shell
        const content = await kcBridge.blobToBase64(gz);
        await kcBridge.exportFile({ filename:'kumocount-backup.txt', mimeType:'application/gzip', content, isBase64:true });
        toast('Archivo guardado');
      } else await download(gz, 'kumocount-backup.txt');
    } catch (e) { toast(e.message || 'No se pudo exportar'); }
  };
  $('#imp').onchange = async e => {
    try {
      const data = await leerRespaldo(e.target.files[0]);
      if (!data.items.every(isValid)) throw 0;
      // Se unen: si un evento ya existe, gana el del respaldo
      const ids = data.items.map(c => c.id);
      const next = [...items.filter(c => !ids.includes(c.id)), ...data.items];
      // Etiquetas y fuentes importadas
      tags = [...new Set([...tags, ...(data.tags||[]).filter(t => typeof t === 'string'), ...data.items.flatMap(c => c.tags||[])])];
      save('tags', tags);
      for (const f of data.fonts||[]) if (/^Mi fuente \d+$/.test(f.name) && /^data:[\w\/+.-]*;base64,[\w+\/=]+$/.test(f.data) && !fonts.some(x => x.name === f.name)) { fonts.push(f); useFont(f).catch(()=>{}); }
      save('fonts', fonts);
      if (save('items', next)) { items = next; render(); toast('Respaldo restaurado'); }
      e.target.value = '';
    } catch { toast('Ese archivo no es un respaldo válido'); }
  };
}
