import { test, expect } from '@playwright/test';
import { startIsolatedServer } from './helpers/server.mjs';
let server;
test.beforeAll(async () => { server = await startIsolatedServer(); });
test.afterAll(async () => { await server?.dispose(); });
const identity = { ok: true, configured: true, identity: { verified: true, email: 'fixture@gmail.com', nombre: 'Cuenta simulada para prueba' } };
test('Google ya conectado no salta el ensamblaje: intro completa, cierre a los nueve segundos y campos preparados', async ({ playwright }, testInfo) => {
  // El ensamblaje WebGL usa navegador propio: no reciclar su contexto GPU
  // SwiftShader para las pruebas posteriores de movimiento reducido.
  const browser = await playwright.chromium.launch(testInfo.project.use.launchOptions);
  try {
  const page = await browser.newPage({ reducedMotion: 'no-preference' });
  await page.route('**/api/google/session', r => r.fulfill({ json: identity }));
  const started = Date.now();
  await page.goto(server.base);
  await expect(page.locator('#google-status')).toContainText('Cuenta verificada');
  await expect(page.locator('#splash')).toBeVisible();
  await expect(page.locator('#login-card')).toBeHidden();
  await expect(page.locator('#welcome-particles')).toHaveAttribute('data-assembly', 'assembled', { timeout: 8000 });
  await expect(page.locator('#welcome-phase')).toHaveText('CONEXIÓN COMPLETA', { timeout: 3000 });
  await expect(page.locator('#splash')).toBeVisible();
  await expect(page.locator('#splash')).toBeHidden({ timeout: 10000 });
  expect(Date.now() - started).toBeGreaterThanOrEqual(8500);
  await expect(page.locator('#access-email')).toHaveValue('fixture@gmail.com');
  await expect(page.locator('#access-name')).toHaveValue('Cuenta simulada para prueba');
  } finally { await browser.close(); }
});
test('movimiento reducido conserva bienvenida estática, salto explícito y repetición sin cierre a los 500 ms', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.route('**/api/google/session', r => r.fulfill({ json: identity }));
  await page.addInitScript(() => sessionStorage.setItem('vitara.access.alias', 'Mi alias elegido'));
  await page.goto(server.base);
  await expect(page.locator('#google-status')).toContainText('Cuenta verificada');
  await page.waitForTimeout(1200);
  await expect(page.locator('#splash')).toBeVisible();
  await expect(page.locator('#login-card')).toBeHidden();
  await page.locator('#splash-skip').click();
  await expect(page.locator('#login-card')).toBeVisible();
  await expect(page.locator('#access-name')).toHaveValue('Mi alias elegido');
  await page.locator('#access-name').fill('Alias editado');
  await page.locator('.welcome-replay').click();
  await page.waitForTimeout(1200);
  await expect(page.locator('#splash')).toBeVisible();
  await expect(page.locator('#login-card')).toBeHidden();
  await page.locator('#splash-skip').click();
  await expect(page.locator('#login-card')).toBeVisible();
  await expect(page.locator('#access-name')).toHaveValue('Alias editado');
});
test('respuesta tardía de Google no reabre acceso ni cambia el foco después de entrar como visitante', async ({ page }) => {
  let release;
  const delayed = new Promise(resolve => { release = resolve; });
  await page.route('**/api/google/session', async r => { await delayed; await r.fulfill({ json: identity }); });
  await page.goto(server.base);
  await page.locator('#splash-skip').click();
  await page.locator('#access-visitor').click();
  await expect(page.locator('#access')).toBeHidden();
  const focus = await page.evaluate(() => document.activeElement.id);
  release();
  await expect(page.locator('#google-status')).toContainText('Cuenta verificada');
  await expect(page.locator('#access')).toBeHidden();
  expect(await page.evaluate(() => document.activeElement.id)).toBe(focus);
});
