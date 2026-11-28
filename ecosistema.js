/** Capa aditiva de experiencia. No sustituye navegación, datos ni formularios. */
(function () {
  'use strict';
  const $ = (selector) => document.querySelector(selector);
  const V = window.Vitara;
  if (!V) return;
  const access = $('#access'), app = $('#app'), form = $('#access-form');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const readSession = key => { try { return sessionStorage.getItem(key); } catch { return null; } };
  let splashTimer, introFrame;
  const INTRO_DURATION = 9000;
  const video=$('#access-video');
  function syncVideo(){
    const canPlay=!access.hidden && $('#splash').hidden && !document.hidden && !reduced.matches && !V.A11Y.movimiento && video.dataset.userPaused!=='true';
    if(canPlay){if(!video.getAttribute('src'))video.src=video.dataset.source;video.autoplay=true;video.play().catch(()=>{});}
    else {video.autoplay=false;video.pause();}
  }
  document.addEventListener('visibilitychange',syncVideo);reduced.addEventListener('change',syncVideo);
  new MutationObserver(syncVideo).observe(document.documentElement,{attributes:true,attributeFilter:['data-movimiento']});
  function fillAccessProfile() {
    const profile = V.store.get('g3.perfil', {});
    const draft = window.VitaraAccessDraft?.read();
    $('#access-name').value = $('#access-name').value || draft?.nombre || readSession('vitara.access.alias') || window.VitaraGoogleIdentity?.nombre || profile?.nombre || '';
    $('#access-email').value = window.VitaraGoogleIdentity?.email || draft?.email || $('#access-email').value || '';

    $('#access-sync').checked = draft ? draft.sync : !!V.store.get('vitara.participant.token', '');
    $('#access-email').required = $('#access-sync').checked;
    const savedRole = draft?.rol || readSession('vitara.access.role') || profile?.rol;
    $('#access-role').value = ['CIU', 'POSTA', 'AGC'].includes(savedRole) ? savedRole : 'CIU';
  }
  function welcome() {
    cancelAnimationFrame(introFrame);
    clearTimeout(splashTimer);
    $('#splash').hidden = true;
    delete document.documentElement.dataset.accessReturn;
    $('#login-card').hidden = false;
    fillAccessProfile();
    $('#access-name').focus({ preventScroll: true });
    syncVideo();
  }
  function scheduleIntro() {
    clearTimeout(splashTimer);
    cancelAnimationFrame(introFrame);
    // Contar desde un fotograma visible, no desde la carga de scripts.
    introFrame = requestAnimationFrame(() => {
      if (!$('#splash').hidden && !access.hidden) splashTimer = setTimeout(welcome, INTRO_DURATION);
    });
  }
  function refreshName() {
    const profile = V.store.get('g3.perfil', {});
    const title = $('#welcome-name');
    title.replaceChildren(document.createTextNode(`Bienvenido${profile?.nombre ? ', ' + profile.nombre : ' a VITARA'}`));

  }
  $('#access-role').addEventListener('change', event => { try { sessionStorage.setItem('vitara.access.role', event.target.value); } catch { /* Borrador en memoria. */ } });
  function enter() {
    window.VitaraAccessDraft?.clear();
    access.hidden = true;
    app.inert = false;
    document.body.classList.remove('access-locked');
    video.autoplay=false;video.pause();
    refreshName();
    window.dispatchEvent(new Event('vitara:session'));
    window.dispatchEvent(new Event('resize'));
    $('#viewport').focus({ preventScroll: true });
  }
  $('#splash-skip').addEventListener('click', welcome);
  // Una visita nueva conserva la intro. Solo el retorno OAuth/borrador vuelve al formulario.
  window.addEventListener('vitara:google-ready', () => { if (!access.hidden) fillAccessProfile(); });
  if (window.VitaraAccessDraft?.returning) welcome();
  else scheduleIntro();
  window.addEventListener('vitara:welcome-replay', () => {
    clearTimeout(splashTimer); $('#login-card').hidden = true; $('#splash').hidden = false;
    $('#splash-skip').focus({ preventScroll: true });
    syncVideo();
    scheduleIntro();
  });
  $('#access-sync').addEventListener('change', () => { $('#access-email').required = $('#access-sync').checked; });
  $('#access-visitor').addEventListener('click',()=>{ $('#access-sync').checked=false;$('#access-email').required=false;$('#access-email').value='';if(!$('#access-name').value.trim())$('#access-name').value='Visitante';form.requestSubmit(); });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const input = $('#access-name');
    const name = input.value.trim().replace(/\s+/g, ' ');
    input.setCustomValidity(name.length < 2 ? 'Escribe al menos dos caracteres, no solo espacios.' : /^\d{8}$/.test(name) ? 'Usa un nombre de usuario, no un DNI.' : '');
    if (!form.reportValidity()) return;
    const email=$('#access-email').value.trim().toLowerCase();
    if(email && email!==window.VitaraGoogleIdentity?.email){$('#google-connect').click();return;}
    const profile = { nombre: name, email, distrito: '', rol: $('#access-role').value };
    const submit = form.querySelector('[type="submit"]'); submit.disabled = true;
    $('#access-status').textContent = '';
    try {
      if ($('#access-sync').checked) await window.VitaraParticipation.register(profile);
      else { V.store.del('vitara.participant.token'); V.store.set('vitara.participant.active', false); }
      V.store.set('g3.perfil', { ...V.store.get('g3.perfil', {}), ...profile });
      enter();
    } catch (error) { $('#access-status').textContent = error.message + ' También puedes desmarcar la sincronización y entrar sin enviarlos.'; }
    finally { submit.disabled = false; }
  });
  $('#access-name').addEventListener('input', event => event.target.setCustomValidity(''));
  window.addEventListener('vitara:logout', () => {
    window.VitaraAccessDraft?.clear();
    const profile = V.store.get('g3.perfil', {}) || {};
    delete profile.nombre;delete profile.email;delete profile.emailVerified;
    $('#access-name').value = '';
    $('#access-email').value = '';
    $('#access-sync').checked = false;
    $('#access-email').readOnly=false;
    V.store.set('g3.perfil', profile);
    app.inert = true;
    access.hidden = false;
    document.body.classList.add('access-locked');
    fetch('/api/google/signout',{method:'POST'}).catch(()=>{});window.VitaraGoogleIdentity=null;
    $('#ambient-audio')?.pause();
    document.querySelectorAll('.popover').forEach(el => el.remove());
    welcome();
  });

  // All available standalone illustrations have a functional destination.
  const resources = document.createElement('section');
  resources.className = 'resource-stories';
  resources.setAttribute('aria-label', 'Rutas de bienestar');
  resources.innerHTML = `<article class="resource-story resource-story--mint"><div><span class="overline">ORIENTACIÓN Y CUIDADO</span><h3>Un primer paso,<br>con acompañamiento.</h3><p>Canales oficiales para orientarte. No realizamos diagnósticos automatizados.</p><button type="button" class="btn btn--ghost" data-go="canales">Recibir orientación ↗</button></div><img src="./manomedicadeco.png" alt="Ilustración de asistencia médica" loading="lazy"></article>
    <article class="resource-story resource-story--lavender"><div><span class="overline">FARMACIA CONECTADA</span><h3>Tu tratamiento,<br>mejor informado.</h3><p>Busca medicamentos y consulta su disponibilidad registrada.</p><button type="button" class="btn btn--ghost" data-go="buscar" data-query="paracetamol">Explorar medicamentos ↗</button></div><div class="pharmacy-art"><img src="./pastillasbotedeco.png" alt="Frasco de medicamentos" loading="lazy"><img src="./pastillasdeco.png" alt="Presentación de tabletas" loading="lazy"><img src="./pastillasdeco2.png" alt="Ilustración de cápsulas" loading="lazy"></div></article>`;
  $('#view-buscar .search-hero').after(resources);
  const supplies = document.createElement('article');
  supplies.className = 'supplies-banner';
  supplies.innerHTML = `<img src="./suerodeco.png" alt="Ilustración de insumos hospitalarios" loading="lazy"><div><p class="overline">RECURSOS QUE CUIDAN</p><h3>La atención empieza con lo esencial.</h3><p>Consulta insumos y kits de emergencia. Si falta verificación, solicita confirmación a la sede.</p><button type="button" class="btn btn--primary" data-go="buscar" data-query="suero">Consultar insumos ↗</button></div>`;
  $('#view-equipos .view-head').after(supplies);

  function ambientVideo(src, parent, className) {
    const video = document.createElement('video');
    video.className = className; video.muted = true; video.defaultMuted = true; video.loop = true; video.playsInline = true;
    video.setAttribute('aria-hidden', 'true'); video.tabIndex = -1; video.preload = 'none';
    let visible = false;
    const sync = () => {
      if (visible && !reduced.matches && !V.A11Y.movimiento && !document.hidden && !document.body.classList.contains('access-locked')) {
        if (!video.getAttribute('src')) video.src = src;
        video.autoplay = true;
        video.play().catch(() => {});
      } else video.pause();
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    parent.prepend(video); observer.observe(video);
    document.addEventListener('visibilitychange', sync);
    reduced.addEventListener('change', sync);
    new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ['data-movimiento'] });
    window.addEventListener('vitara:session', sync);
    return video;
  }
  ambientVideo('./videobannerBUSCADOR.mp4', $('#view-buscar .search-hero'), 'search-ambient');
  const campaign = document.createElement('article'); campaign.className = 'campaign-banner';
  campaign.innerHTML = `<div><span class="overline">CONECTAR TAMBIÉN ES CUIDAR</span><h2>El bienestar se construye<br>en comunidad.</h2><p>Encuentra orientación y canales de telesalud oficiales.</p><button class="btn btn--primary" type="button" data-go="canales">Conocer los canales ↗</button></div><img src="./GIF%20BANNER.gif" alt="Animación de salud del proyecto VITARA" loading="lazy">`;
  $('#view-comunidad .view-head').after(campaign);
  ambientVideo('./videoparabanner.mp4', campaign, 'campaign-ambient');

  const player = document.createElement('div'); player.className = 'ambient-player';
  player.innerHTML = `<audio id="ambient-audio" preload="none" loop src="./MUSICADEFONDO.mp4"></audio><button type="button" id="ambient-toggle" aria-label="Reproducir audio ambiental" aria-pressed="false"><svg class="i"><use href="#i-pulse"/></svg><span>Tu pausa sonora</span><b aria-hidden="true">▶</b></button><label class="sr-only" for="ambient-volume">Volumen ambiental</label><input id="ambient-volume" type="range" min="0" max="1" step="0.05" value="0.25"><div class="audio-wave" aria-hidden="true"><i></i><i></i><i></i><i></i></div>`;
  document.body.append(player);
  const audio = $('#ambient-audio'), toggle = $('#ambient-toggle'); audio.volume = 0.25;
  function playerState() {
    toggle.setAttribute('aria-pressed', String(!audio.paused));
    toggle.setAttribute('aria-label', audio.paused ? 'Reproducir audio ambiental' : 'Pausar audio ambiental');
    toggle.querySelector('b').textContent = audio.paused ? '▶' : 'Ⅱ';
    player.classList.toggle('is-playing', !audio.paused);
  }
  toggle.addEventListener('click', async () => {
    if (!audio.paused) audio.pause();
    else { try { await audio.play(); } catch { V.toast('No se pudo reproducir la pista ambiental. Intenta nuevamente.', 'warn'); } }
  });
  $('#ambient-volume').addEventListener('input', event => { audio.volume = Number(event.target.value); });
  audio.addEventListener('play', playerState); audio.addEventListener('pause', playerState);
  audio.addEventListener('error', () => { V.toast('El audio no está disponible o su formato no es compatible.', 'warn'); playerState(); });

  refreshName();
})();
