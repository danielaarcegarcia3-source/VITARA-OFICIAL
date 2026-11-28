/** Acceso de Google independiente de las áreas, catálogos y modelos del portal. */
(() => {
  "use strict";
  const $ = selector => document.querySelector(selector);
  if (!$("#google-connect")) return;
  // Google nunca se simula con la sintaxis de un correo.
  const googleButton = $("#google-connect"),
    googleStatus = $("#google-status");
  let googleConfigured=false, googleStartUrl="/api/google/start";
  const googleLabel=text=>googleButton.querySelector('span').textContent=text;
  googleButton.onclick = () => {
    if(!googleConfigured){googleStatus.textContent='Google aún necesita activación en este servidor. Puedes entrar ahora con «Explorar sin conectar una cuenta». No se verificará ni sincronizará tu correo.';$('#access-status').textContent='Conexión con Google pendiente de configuración del propietario.';return;}

    const draft = window.VitaraAccessDraft.save(true);
    // POST al dominio del callback: conserva el formulario incluso desde una preview.
    // Ningún nombre, correo o consentimiento viaja en la URL ni a Google.
    const transfer = document.createElement('form');
    transfer.method = 'POST'; transfer.action = googleStartUrl; transfer.hidden = true;
    for (const name of ['nombre', 'email', 'rol', 'sync', 'privacyOpen']) {
      const input = document.createElement('input');
      input.type = 'hidden'; input.name = name; input.value = String(draft[name]);
      transfer.append(input);
    }
    document.body.append(transfer);
    transfer.submit();
  };
  fetch("/api/google/session", { cache: "no-store", credentials: "same-origin" })
    .then((response) => {
      if (!response.ok) throw new Error();
      return response.json();
    })
    .then((data) => {
      googleConfigured=!!data.configured;googleButton.disabled=false;googleButton.setAttribute("aria-describedby","google-status");
      try {
        const start = new URL(data.startUrl || '/api/google/start', location.href);
        if (start.pathname === '/api/google/start' && !start.search && !start.hash &&
            (start.protocol === 'https:' || (start.protocol === 'http:' && ['localhost','127.0.0.1'].includes(start.hostname)))) googleStartUrl = start.href;
        const localDraft = window.VitaraAccessDraft.read();
        if (data.draft && !window.VitaraAccessDraft.wasEdited() && (!localDraft || data.draft.updatedAt > localDraft.updatedAt)) {
          window.VitaraAccessDraft.store(data.draft);
          window.VitaraAccessDraft.restore(data.draft);
        }
      } catch { /* Un borrador dañado no bloquea la identidad verificada. */ }
      googleLabel("Continuar con Google");
      googleStatus.textContent = data.configured
        ? "Google verifica tu cuenta. No leemos tus correos."
        : "El acceso con Google aún no está activado en este servidor. Puedes entrar sin conectar una cuenta; no se verificará ningún correo.";
      if (data.identity?.verified) {
        const account = data.identity;
        const draft = window.VitaraAccessDraft?.read();
        let alias = draft?.nombre?.trim();
        if (!alias) { try { alias = sessionStorage.getItem('vitara.access.alias')?.trim(); } catch { /* Sin borrador antiguo. */ } }
        // Rellenar ANTES de avisar a otras capas; no depender de la bienvenida.
        $("#access-email").value = account.email;
        $("#access-email").readOnly = true;
        $("#access-name").value = alias || account.nombre?.trim() || account.email.split('@')[0];
        window.VitaraGoogleIdentity = account;
        window.dispatchEvent(new Event("vitara:google-ready"));

        googleLabel("Cambiar cuenta de Google");
        googleStatus.textContent =
          "Cuenta verificada por Google: " +
          data.identity.email +
          ". Confirma tu usuario, elige tu experiencia y decide si deseas sincronizar.";
      }
      const result = new URLSearchParams(location.search).get("google");
      if (result === "conectado" && !data.identity?.verified)
        googleStatus.textContent = "Google regresó, pero este navegador no recuperó la sesión verificada. Vuelve a conectar desde el dominio público de VITARA y permite sus cookies. No se inventarán datos de una cuenta.";
      if (result && result !== "conectado")
        googleStatus.textContent =
          "No se completó la conexión con Google. Conservamos los datos del formulario para que puedas reintentar." +
          (data.identity?.verified ? " Tu cuenta anterior sigue conectada." : " El correo escrito no está verificado.");
      if (window.VitaraAccessDraft.returning) window.VitaraAccessDraft.save(true);
      if (result) {
        const url = new URL(location.href);
        url.searchParams.delete("google");
        history.replaceState(null, "", url.pathname + url.search + url.hash);
      }
    })
    .catch(() => {
      googleConfigured=false;googleButton.disabled=false;googleLabel("Revisar conexión con Google");
      googleStatus.textContent =
        "Puedes continuar como visitante. No se confirma ningún correo sin verificar.";
    });
})();
