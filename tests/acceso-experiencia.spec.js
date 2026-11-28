import {test,expect} from '@playwright/test';
import {startIsolatedServer} from './helpers/server.mjs';
let server;
test.beforeAll(async()=>{server=await startIsolatedServer();});
test.afterAll(async()=>{await server?.dispose();});
for(const [role,first] of [['CIU','acceso'],['POSTA','recursos'],['AGC','evidencia']]) {
  test(`selector visible ${role}: prioridad correcta y sin autoridad administrativa`,async({page})=>{
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.goto(server.base);
    await page.locator('#splash-skip').evaluate(e=>e.click());
    const select=page.getByLabel('¿Desde qué experiencia nos visitas?');
    await expect(select).toBeVisible();
    await select.selectOption(role);
    await page.locator('#access-visitor').click();
    await expect(page.locator('#guided-role')).toHaveValue(role);
    await expect(page.locator('.guided-area-grid button').first()).toHaveAttribute('data-open-area',first);
    expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('g3.perfil')).rol)).toBe(role);
    await page.reload();await page.locator('#splash-skip').evaluate(e=>e.click());
    await expect(select).toHaveValue(role);
    expect((await page.request.get(server.base+'/api/admin/usuarios')).status()).toBe(401);
  });
}
test('Google autocompleta sin inferir el cargo y conserva la experiencia elegida antes del retorno',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(server.base);await page.locator('#splash-skip').evaluate(e=>e.click());
  await page.locator('#access-role').selectOption('POSTA');
  // Identidad simulada solo en esta prueba: no certifica un inicio real con Google.
  await page.route('**/api/google/session',r=>r.fulfill({json:{ok:true,configured:true,identity:{verified:true,email:'fixture@gmail.com',nombre:'Usuario Google'}}}));
  await page.reload();
  await expect(page.locator('#google-status')).toContainText('Cuenta verificada por Google');
  await expect(page.locator('#access-name')).toHaveValue('Usuario Google');
  await expect(page.locator('#access-email')).toHaveValue('fixture@gmail.com');
  await expect(page.locator('#access-role')).toHaveValue('POSTA');
  await expect(page.locator('#splash')).toBeVisible();
  await page.locator('#splash-skip').click();
  await page.locator('#access-form [type=submit]').click();
  await expect(page.locator('#guided-role')).toHaveValue('POSTA');
  expect(await page.evaluate(()=>sessionStorage.getItem('vitara.access.role'))).toBeNull();
  await page.setViewportSize({width:390,height:844});
  await page.reload();await page.locator('#splash-skip').click();await expect(page.locator('#access-role')).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
});
