/** Borrador temporal del acceso; nunca es una identidad ni una sesión autenticada. */
(function () {
  'use strict';
  const key = 'vitara.access.draft';
  const form = document.querySelector('#access-form');
  const field = id => document.getElementById(id);
  if (!form) return;
  function normalize(value) {
    if (!value || typeof value !== 'object' || !Number.isFinite(value.updatedAt) ||
        value.updatedAt > Date.now() + 60000 || Date.now() - value.updatedAt > 86400000) return null;
    return {
      nombre: String(value.nombre || '').slice(0, 50),
      email: String(value.email || '').slice(0, 254),
      rol: ['CIU', 'POSTA', 'AGC'].includes(value.rol) ? value.rol : 'CIU',
      sync: value.sync === true, privacyOpen: value.privacyOpen === true,
      resume: value.resume === true, updatedAt: value.updatedAt,
    };
  }
  let memory = null, edited = false;
  function read() {
    try {
      const raw = sessionStorage.getItem(key), draft = normalize(JSON.parse(raw));
      if (raw && !draft) sessionStorage.removeItem(key);
      return draft || normalize(memory);
    } catch { return normalize(memory); }
  }
  function store(value) {
    memory = normalize(value);
    try { sessionStorage.setItem(key, JSON.stringify(memory)); } catch { /* Almacenamiento bloqueado. */ }
    return memory;
  }
  function restore(value) {
    const draft = normalize(value);
    if (!draft) return;
    field('access-name').value = draft.nombre;
    field('access-email').value = window.VitaraGoogleIdentity?.email || draft.email;
    field('access-role').value = draft.rol;
    field('access-sync').checked = draft.sync;
    field('access-email').required = draft.sync;
    form.querySelector('.access-privacy-options').open = draft.privacyOpen;
  }
  function save(resume = read()?.resume || false) {
    return store({ nombre: field('access-name').value, email: field('access-email').value,
      rol: field('access-role').value, sync: field('access-sync').checked,
      privacyOpen: form.querySelector('.access-privacy-options').open,
      resume, updatedAt: Date.now() });
  }
  function clear() {
    memory = null;
    try { for (const k of [key, 'vitara.access.alias', 'vitara.access.role']) sessionStorage.removeItem(k); } catch { /* Sin almacenamiento. */ }
  }
  const result = new URLSearchParams(location.search).get('google');
  const returning = ['conectado', 'no_conectado', 'pendiente'].includes(result) || read()?.resume === true;
  restore(read());
  form.addEventListener('input', () => { edited = true; save(); });
  form.addEventListener('change', () => { edited = true; save(); });
  window.VitaraAccessDraft = { read, save, restore, store, clear, returning, wasEdited: () => edited };
})();
