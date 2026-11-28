/** Gestiones personales no clínicas: almacenamiento local explícito, calendario y canales oficiales. */
(() => {
  'use strict';
  const V = window.Vitara;
  if (!V) return;
  const KEY = 'vitara.personal.actions.v1';
  const kinds = {
    orientacion: { title: 'Pedir orientación en salud', action: 'Abrir marcador 113', url: 'tel:113', info: 'Línea 113 del MINSA. Escucha el menú actual; opción 3 para orientación de profesionales. No es un canal de emergencia.' },
    sis: { title: 'Consultar mi afiliación al SIS', action: 'Abrir consulta oficial SIS', url: 'https://app.sis.gob.pe/ConsultaAfiliado/', info: 'Consulta tu afiliación en el portal oficial. Si te pide documentos, introdúcelos solo allí, no en VITARA. También puedes consultar al 113, opción 4.' },
    derechos: { title: 'Consultar mis derechos en salud', action: 'Abrir marcador 113', url: 'tel:113', info: 'El menú del 113 deriva la opción 7 a SUSALUD. Aquí no se presenta una denuncia ni se abre un expediente.' },
    recurso: { title: 'Dar seguimiento a una consulta de recurso', action: 'Abrir mis consultas VITARA', view: 'solicitudes', info: 'Revisa tu consulta y su código en Solicitudes. La recibe el operador de VITARA; no se envía automáticamente a un hospital ni confirma existencias.' }
  };
  const statuses = { pendiente: 'Pendiente', contactado: 'Ya contacté / sigo esperando', resuelto: 'Resuelto por mí' };
  const section = document.createElement('section');
  section.className = 'personal-actions';
  section.setAttribute('aria-labelledby', 'personal-title');
  section.innerHTML = `<header><div><span class="eyebrow">DE ENCONTRAR INFORMACIÓN A DAR UN PASO</span><h2 id="personal-title">Mi próxima gestión.</h2><p>Elige qué necesitas hacer, abre el canal adecuado y guarda cuándo volverás a revisarlo. Que una gestión no se pierda después de cerrar la página.</p></div><span class="personal-seal" aria-hidden="true">01<br>UN PASO REAL</span></header><p class="personal-safety">Si es una emergencia, no completes esta herramienta: busca atención inmediata y llama al 106 donde haya cobertura del SAMU.</p><div class="personal-layout"><form id="personal-form"><label>¿Qué gestión quieres hacer?<select id="personal-kind">${Object.entries(kinds).map(([id,k])=>`<option value="${id}">${k.title}</option>`).join('')}</select></label><div id="personal-channel"></div><label>¿Cuándo quieres retomarla?<input type="datetime-local" id="personal-date" required></label><p class="personal-hint">Elige una fecha futura. No escribas diagnósticos, medicamentos, documentos ni datos personales: solo guardamos el tipo de gestión y la fecha.</p><button class="btn btn--primary" type="submit">Guardar mi próximo paso ↗</button><p id="personal-message" role="status" aria-live="polite"></p></form><div><div class="personal-list-head"><h3>Mis gestiones</h3><span id="personal-count"></span></div><div id="personal-list"></div></div></div><details><summary>Mis datos y los límites de esta herramienta</summary><p>Las gestiones quedan solo en este navegador, compartidas con quien use este mismo perfil del navegador; no se vinculan a tu cuenta Google ni se sincronizan. Puedes borrarlas aquí o en Privacidad. El estado lo marcas tú: no confirma atención ni respuesta institucional.</p><p>El recordatorio se descarga como archivo .ics: debes importarlo en tu calendario y revisar su fecha, zona horaria y avisos. VITARA no envía notificaciones, mensajes ni llamadas automáticas, no agenda citas y no ofrece seguimiento médico. El calendario que elijas puede sincronizarlo según sus propios ajustes. Eliminarlo de VITARA no elimina la copia importada.</p><a href="https://www.gob.pe/555-recibir-orientacion-en-salud-linea-113-salud" target="_blank" rel="noopener noreferrer">Fuente oficial de canales MINSA · consultada 27/11/2026 ↗</a></details>`;
  document.querySelector('.guided-home').after(section);
  const $ = s => section.querySelector(s);
  const validDate = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value) && Number.isFinite(new Date(value).getTime());
  function read() {
    try {
      const rows = JSON.parse(localStorage.getItem(KEY) || '[]');
      return Array.isArray(rows) ? rows.filter(r => r && typeof r.id === 'string' && /^[a-z0-9-]{1,80}$/i.test(r.id) && Object.hasOwn(kinds,r.kind) && Object.hasOwn(statuses,r.status) && validDate(r.date)).slice(0,8) : [];
    } catch { return []; }
  }
  let rows = read();
  function persist(next) {
    try { localStorage.setItem(KEY, JSON.stringify(next)); rows = next; return true; }
    catch { $('#personal-message').textContent = 'No pudimos guardar el cambio. Revisa el almacenamiento del navegador; no se ha confirmado.'; return false; }
  }
  const pad = n => String(n).padStart(2,'0');
  const localValue = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  $('#personal-date').min = localValue(new Date());
  function channel(kind) {
    const k = kinds[kind];
    return k.view ? `<button type="button" class="personal-channel" data-personal-open="${kind}">${k.action} ↗</button>` : `<a class="personal-channel" href="${k.url}" ${k.url.startsWith('https:')?'target="_blank" rel="noopener noreferrer"':''}>${k.action} ↗</a>`;
  }
  function showChannel() {
    const kind = $('#personal-kind').value;
    $('#personal-channel').innerHTML = `<p>${kinds[kind].info}</p>${channel(kind)}<small>Abrir el canal no marca la gestión como realizada. En teléfono se abre el marcador; tú decides si llamas.</small>`;
  }
  function render() {
    $('#personal-count').textContent = `${rows.filter(r=>r.status!=='resuelto').length} pendientes · ${rows.length}/8 guardadas`;
    $('#personal-list').innerHTML = rows.length ? rows.map(r => {
      const overdue = new Date(r.date).getTime() < Date.now() && r.status!=='resuelto';
      return `<article class="personal-card${r.status==='resuelto'?' is-resolved':''}" data-personal-id="${r.id}"><span class="eyebrow">${overdue?'FECHA POR REVISAR':statuses[r.status]}</span><h4>${kinds[r.kind].title}</h4><p><time datetime="${r.date}">${V.esc(new Date(r.date).toLocaleString('es-PE',{dateStyle:'medium',timeStyle:'short'}))}</time></p><label>Mi estado<select data-personal-status="${r.id}" aria-label="Estado: ${kinds[r.kind].title}">${Object.entries(statuses).map(([id,label])=>`<option value="${id}" ${id===r.status?'selected':''}>${label}</option>`).join('')}</select></label><div class="personal-card-actions">${channel(r.kind)}<button type="button" data-personal-calendar="${r.id}">Guardar en mi calendario ↓</button><button type="button" data-personal-delete="${r.id}" aria-label="Borrar: ${kinds[r.kind].title}">Borrar</button></div></article>`;
    }).join('') : '<div class="personal-empty"><strong>Aún no has guardado una gestión.</strong><p>Empieza con un paso concreto. Guardarlo aquí no contacta a ningún servicio ni crea una cita.</p></div>';
  }
  $('#personal-kind').addEventListener('change',showChannel);
  $('#personal-date').addEventListener('input',()=>$('#personal-date').setCustomValidity(''));
  $('#personal-form').addEventListener('submit',event=>{
    event.preventDefault();
    const date = $('#personal-date').value, kind = $('#personal-kind').value;
    if (!validDate(date) || new Date(date).getTime() <= Date.now()) { $('#personal-date').setCustomValidity('Elige una fecha y hora futuras.'); $('#personal-date').reportValidity(); return; }
    if (rows.length>=8) { $('#personal-message').textContent='Puedes guardar hasta 8 gestiones. Borra una antes de añadir otra.'; return; }
    if (rows.some(r=>r.kind===kind && r.date===date)) { $('#personal-message').textContent='Ya guardaste esa gestión para esa fecha.'; return; }
    if (persist([{ id: (crypto.randomUUID?.() || Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('')), kind, date, status:'pendiente' },...rows])) { render(); $('#personal-message').textContent='Gestión guardada solo en este navegador. Puedes descargar el recordatorio e importarlo en tu calendario.'; }
  });
  section.addEventListener('click',event=>{
    const open = event.target.closest('[data-personal-open]');
    if (open) V.abrirVista(kinds[open.dataset.personalOpen].view);
    const del = event.target.closest('[data-personal-delete]');
    if (del && persist(rows.filter(r=>r.id!==del.dataset.personalDelete))) { render(); $('#personal-message').textContent='Gestión borrada del navegador. Si la importaste, elimínala también de tu calendario.'; $('#personal-kind').focus(); }
    const calendar = event.target.closest('[data-personal-calendar]');
    if (calendar) {
      const r = rows.find(r=>r.id===calendar.dataset.personalCalendar);
      if (!r) return;
      const date = new Date(r.date), end = new Date(date.getTime()+15*60000);
      const stamp = d => localValue(d).replace(/[-:]/g,'')+'00';
      const lines = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//VITARA//Gestion personal//ES','CALSCALE:GREGORIAN','BEGIN:VEVENT',`UID:${r.id}@vitara.local`,`DTSTAMP:${new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z$/,'Z')}`,`DTSTART:${stamp(date)}`,`DTEND:${stamp(end)}`,`SUMMARY:VITARA - ${kinds[r.kind].title}`,'DESCRIPTION:Recordatorio personal. No es una cita ni una alerta medica. Revisa el canal oficial.','BEGIN:VALARM','TRIGGER:-PT15M','ACTION:DISPLAY','DESCRIPTION:Revisar mi gestion personal','END:VALARM','END:VEVENT','END:VCALENDAR',''];
      // RFC 5545: plegar líneas a 75 octetos sin cortar caracteres UTF-8.
      const text = lines.map(line => {
        let out='',width=0;
        for(const c of line){const bytes=new TextEncoder().encode(c).length;if(width+bytes>75){out+='\r\n ';width=1;}out+=c;width+=bytes;}return out;
      }).join('\r\n');
      const url=URL.createObjectURL(new Blob([text],{type:'text/calendar;charset=utf-8'}));
      const a=document.createElement('a'); a.href=url;a.download='VITARA-mi-proxima-gestion.ics';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
      $('#personal-message').textContent='Archivo preparado. Impórtalo en tu calendario y revisa fecha, zona horaria y avisos; VITARA no enviará una notificación.';
    }
  });
  section.addEventListener('change',event=>{
    const id=event.target.dataset.personalStatus;
    if (!id || !Object.hasOwn(statuses,event.target.value)) return;
    if (persist(rows.map(r=>r.id===id?{...r,status:event.target.value}:r))) { render(); section.querySelector(`[data-personal-status="${id}"]`)?.focus(); $('#personal-message').textContent='Estado actualizado por ti; no confirma atención del servicio.'; }
    else render();
  });
  window.addEventListener('storage',event=>{ if(event.key===KEY || event.key===null){ rows=read();render(); } });
  // Al cambiar de cuenta, recordar que estas gestiones son del navegador, no de Google.
  window.addEventListener('vitara:session',()=>{rows=read();render();});
  showChannel(); render();
})();
