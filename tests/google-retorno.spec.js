import { test, expect } from '@playwright/test';
import { startIsolatedServer } from './helpers/server.mjs';
let server;
test.beforeAll(async () => { server = await startIsolatedServer(); });
test.afterAll(async () => { await server?.dispose(); });
test.beforeEach(async ({ page }) => { await page.emulateMedia({ reducedMotion: 'reduce' }); });
const identity = { verified: true, email: 'fixture@gmail.com', nombre: 'Nombre de Google' };
async function fill(page) {
  await page.locator('#access-name').fill('Mi usuario elegido');
  await page.locator('#access-email').fill('escrito@gmail.com');
  await page.locator('#access-role').selectOption('POSTA');
  await page.locator('.access-privacy-options summary').click();
  await page.locator('#access-sync').check();
}
async function fields(page, email = 'escrito@gmail.com') {
  await expect(page.locator('#splash')).toBeHidden();
  await expect(page.locator('#login-card')).toBeVisible();
  await expect(page.locator('#access-name')).toHaveValue('Mi usuario elegido');
  await expect(page.locator('#access-email')).toHaveValue(email);
  await expect(page.locator('#access-role')).toHaveValue('POSTA');
  await expect(page.locator('#access-sync')).toBeChecked();
  await expect(page.locator('.access-privacy-options')).toHaveAttribute('open', '');
  await expect(page.locator('#access')).toBeVisible();
}
test('regreso verificado conserva formulario y no repite bienvenida, tampoco al recargar', async ({ page }) => {
  let connected = false, transferred;
  let registrations = 0;
  page.on('request', req => { if (req.url().endsWith('/api/perfiles') && req.method() === 'POST') registrations++; });
  await page.route('**/api/google/session', r => r.fulfill({ json: { ok: true, configured: true, identity: connected ? identity : null } }));
  await page.route('**/api/google/start', async route => {
    expect(route.request().method()).toBe('POST');
    transferred = new URLSearchParams(route.request().postData());
    connected = true;
    await route.fulfill({ status: 303, headers: { location: '/?google=conectado' } });
  });
  await page.goto(server.base);
  await page.locator('#splash-skip').click();
  await fill(page);
  await expect(page.locator('#google-status')).toContainText('Google verifica');
  await page.locator('#google-connect').click();
  await expect(page.locator('#google-status')).toContainText('Cuenta verificada');
  await fields(page, identity.email);
  expect(transferred.get('nombre')).toBe('Mi usuario elegido');
  expect(transferred.get('rol')).toBe('POSTA');
  expect(transferred.get('sync')).toBe('true');
  await expect(page.locator('#access-email')).toHaveAttribute('readonly', '');
  expect(registrations).toBe(0); // El consentimiento se confirma al pulsar Entrar, nunca automáticamente.
  await page.reload();
  await fields(page, identity.email);
  await expect(page.locator('#google-status')).toContainText('Cuenta verificada');
  await page.locator('#access-sync').uncheck();
  await page.locator('#access-form [type=submit]').click();
  await expect(page.locator('#access')).toBeHidden();
  expect(await page.evaluate(() => sessionStorage.getItem('vitara.access.draft'))).toBeNull();
  await page.evaluate(() => window.dispatchEvent(new Event('vitara:logout')));
  await expect(page.locator('#access-name')).toHaveValue('');
  await expect(page.locator('#access-email')).toHaveValue('');
});
for (const result of ['no_conectado', 'pendiente']) {
  test(`retorno ${result}: conserva datos sin convertir el correo escrito en identidad`, async ({ page }) => {
    if (result === 'pendiente') await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(server.base);
    await page.locator('#splash-skip').click();
    await fill(page);
    await page.goto(server.base + '/?google=' + result);
    await fields(page);
    await expect(page.locator('#google-status')).toContainText('Conservamos los datos del formulario');
    expect(await page.evaluate(() => !!window.VitaraGoogleIdentity)).toBe(false);
    await page.reload();
    await fields(page);
  });
}
test('fallo de red al volver no oculta ni borra el formulario', async ({ page }) => {
  await page.goto(server.base); await page.locator('#splash-skip').click(); await fill(page);
  await page.route('**/api/google/session', route => route.abort());
  await page.goto(server.base + '/?google=conectado');
  await fields(page);
  expect(await page.evaluate(() => !!window.VitaraGoogleIdentity)).toBe(false);
});
test('desde otro origen el POST y las cookies reales conservan el borrador sin PII en la URL', async ({ page }) => {
  const canonical = await startIsolatedServer(port => ({
    GOOGLE_CLIENT_ID: 'fixture-client', GOOGLE_CLIENT_SECRET: 'fixture-secret-not-real',
    GOOGLE_REDIRECT_URI: `http://127.0.0.1:${port}/api/google/callback`,
  }));
  const preview = await startIsolatedServer({
    GOOGLE_CLIENT_ID: 'fixture-client', GOOGLE_CLIENT_SECRET: 'fixture-secret-not-real',
    GOOGLE_REDIRECT_URI: canonical.base + '/api/google/callback',
  });
  const errors = []; page.on('console', msg => { if (msg.text().includes('form-action')) errors.push(msg.text()); });
  try {
    const rejected = await page.request.post(canonical.base + '/api/google/start', { headers: { Origin: 'https://foreign.example' }, form: { nombre: 'No autorizado' } });
    expect(rejected.status()).toBe(403); // La excepción no habilita fetch/CORS externo.
    // Ejecutar POST real y conservar sus Set-Cookie, sin conectar al proveedor externo.
    // La pantalla intermedia solo representa la cancelación; no simula una cuenta verificada.
    await page.route(canonical.base + '/api/google/start', async route => {
      // route.fetch usa un cliente HTTP, no una navegación: conservar sus metadatos.
      const response = await route.fetch({ maxRedirects: 0, headers: { ...await route.request().allHeaders(), 'sec-fetch-mode': 'navigate', 'sec-fetch-dest': 'document' } });
      expect(response.status()).toBe(303);
      expect(response.headers()['access-control-allow-origin']).toBeUndefined();
      const target = new URL(response.headers().location);
      expect(target.origin).toBe('https://accounts.google.com');
      expect(target.search).not.toContain('elegido');
      expect(target.search).not.toContain('escrito');
      const callback = '/api/google/callback?error=access_denied&state=' + target.searchParams.get('state');
      await route.fulfill({ response, status: 200, contentType: 'text/html', body: `<meta charset="utf-8"><a href="${callback}">Cancelar autorización de prueba</a>` });
    });
    await page.goto(preview.base.replace('127.0.0.1', 'localhost')); await page.locator('#splash-skip').click(); await fill(page);
    await expect(page.locator('#google-status')).toContainText('Google verifica');
    await page.locator('#google-connect').click();
    await page.getByRole('link', { name: 'Cancelar autorización de prueba' }).click();
    await expect(page).toHaveURL(new RegExp(canonical.base.replaceAll('.', '\\.') + '/(?:\\?google=no_conectado)?(?:#inicio)?$'));
    await expect(page.locator('#google-status')).toContainText('Conservamos los datos del formulario');
    await fields(page);
    expect(await page.evaluate(() => !!window.VitaraGoogleIdentity)).toBe(false);
    const cookies = await page.context().cookies(canonical.base);
    expect(cookies.find(c => c.name === 'vitara_google_draft')).toBeUndefined();
    await page.reload(); await fields(page);
    expect(errors).toEqual([]);
  } finally { await preview.dispose(); await canonical.dispose(); }
});

for (const mobile of [false, true]) {
  test(`Continuar con Google sin escribir: rellena ambas casillas (${mobile ? 'móvil' : 'escritorio'})`, async ({ page }) => {
    if (mobile) await page.setViewportSize({ width: 390, height: 844 });
    let connected = false;
    await page.route('**/api/google/session', route => route.fulfill({ json: { ok: true, configured: true, identity: connected ? identity : null } }));
    await page.route('**/api/google/start', async route => {
      connected = true;
      await route.fulfill({ status: 303, headers: { location: '/?google=conectado' } });
    });
    // El autocompletado tampoco debe depender del módulo de áreas guiadas.
    await page.route('**/experiencia-guiada.js*', route => route.fulfill({ contentType: 'text/javascript', body: '/* Área opcional no disponible en esta prueba. */' }));
    await page.goto(server.base);
    await page.locator('#splash-skip').click();
    await expect(page.locator('#google-status')).toContainText('Google verifica');
    await expect(page.locator('#access-name')).toHaveValue('');
    await expect(page.locator('#access-email')).toHaveValue('');
    await page.locator('#google-connect').click();
    await expect(page.locator('#access-name')).toHaveValue(identity.nombre);
    await expect(page.locator('#access-email')).toHaveValue(identity.email);
    await expect(page.locator('#access-email')).toHaveAttribute('readonly', '');
    await expect(page.locator('#login-card')).toBeVisible();
    await expect(page.locator('#splash')).toBeHidden();
    await page.reload();
    await expect(page.locator('#access-name')).toHaveValue(identity.nombre);
    await expect(page.locator('#access-email')).toHaveValue(identity.email);
  });
}

test('retorno sin cookie verificada informa el problema en vez de anunciar conexión', async ({ page }) => {
  await page.goto(server.base + '/?google=conectado');
  await expect(page.locator('#google-status')).toContainText('no recuperó la sesión verificada');
  await expect(page.locator('#access-email')).toHaveValue('');
  expect(await page.evaluate(() => !!window.VitaraGoogleIdentity)).toBe(false);
});
