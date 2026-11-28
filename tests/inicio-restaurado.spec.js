import {test,expect} from '@playwright/test';
import {startIsolatedServer} from './helpers/server.mjs';
import {parseGoogleClient} from '../scripts/configure-google.mjs';
let server;
test.beforeAll(async()=>{server=await startIsolatedServer();});
test.afterAll(async()=>{await server?.dispose();});
async function enter(page){await page.emulateMedia({reducedMotion:'reduce'});await page.goto(server.base);await page.locator('#splash-skip').evaluate(e=>e.click());await page.locator('#access-visitor').click();}
test('experiencias visibles, título primero, ADN sin caja y modelos accesibles',async({page})=>{
  const errors=[];page.on('pageerror',e=>errors.push(e.message));await enter(page);
  await expect(page.locator('.home-more')).toHaveCount(0);
  await expect(page.locator('.journey-studio')).toBeVisible();
  await expect(page.locator('.clinical-index')).toBeVisible();
  await expect(page.locator('[data-open-scene]')).toHaveCount(3);
  await expect(page.locator('#home-title')).toContainText('Acercamos el cuidado');
  expect(await page.locator('#dna-stage').evaluate(e=>getComputedStyle(e).borderTopWidth)).toBe('0px');
  await expect(page.locator('#home-title')).toBeInViewport();
  expect(await page.locator('#home-title').evaluate(e=>getComputedStyle(e).opacity)).toBe('1');
  await page.locator('#journey-tab-care').click();await expect(page.locator('.journey-studio')).toHaveAttribute('data-theme','coral');
  await page.locator('[data-open-scene=hospital]').click();await expect(page.locator('#view-planos')).toHaveClass(/is-active/);
  expect(errors).toEqual([]);
});
test('brecha logística calcula y prepara sin enviar ni cortar cantidades; prioridades y móvil',async({page})=>{
  let posts=0;page.on('request',r=>{if(r.method()==='POST'&&r.url().includes('/api/solicitudes'))posts++;});
  await page.setViewportSize({width:390,height:844});await enter(page);
  await page.locator('#guided-role').selectOption('POSTA');await expect(page.locator('#supply-role')).toContainText('personal de salud');
  await page.locator('#supply-resource').fill('Guantes, cajas');await page.locator('#supply-stock').fill('4');await page.locator('#supply-daily').fill('2.5');await page.locator('#supply-days').fill('7');await page.locator('#supply-form [type=submit]').click();
  await expect(page.locator('#supply-result')).toContainText('14 unidades');
  await page.locator('#supply-stock').fill('100');await expect(page.locator('#supply-prepare')).toBeHidden();await page.locator('#supply-form [type=submit]').click();await expect(page.locator('#supply-result')).toContainText('0 unidades');await expect(page.locator('#supply-prepare')).toBeHidden();
  await page.locator('#supply-daily').fill('100000');await page.locator('#supply-form [type=submit]').click();await expect(page.locator('#supply-result')).toContainText('Supera el límite');await expect(page.locator('#supply-prepare')).toBeHidden();
  await page.locator('#supply-stock').fill('4');await page.locator('#supply-daily').fill('2.5');await page.locator('#supply-form [type=submit]').click();await page.locator('#supply-prepare').click();
  await expect(page.locator('#sol-item')).toHaveValue('Guantes, cajas');await expect(page.locator('#sol-cantidad')).toHaveValue('14');await expect(page.locator('#sol-cat')).toHaveValue('otro');expect(posts).toBe(0);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
});
test('Google puede iniciarse sin nombre ni correo escritos, nunca se simulan las credenciales',async({page})=>{
  await page.route('**/api/google/session',route=>route.fulfill({json:{ok:true,configured:true,identity:null}}));
  await page.goto(server.base);await page.locator('#splash-skip').evaluate(e=>e.click());await expect(page.locator('#google-status')).toContainText('Google verifica');
  await page.route('**/api/google/start',route=>route.fulfill({status:200,contentType:'text/plain',body:'Ruta OAuth interceptada para la prueba, no autenticación real'}));
  await page.locator('#google-connect').click();await expect(page).toHaveURL(/\/api\/google\/start$/);
  expect(()=>parseGoogleClient('{}','https://example.org')).toThrow();
  const text=JSON.stringify({web:{client_id:'123456-test.apps.googleusercontent.com',client_secret:'fixture-not-real-secret',redirect_uris:['https://example.org/api/google/callback']}});
  expect(parseGoogleClient(text,'https://example.org').GOOGLE_REDIRECT_URI).toBe('https://example.org/api/google/callback');
  expect(()=>parseGoogleClient(text,'https://other.example')).toThrow(/callback/);
  expect(()=>parseGoogleClient(text,'http://example.org')).toThrow();
});
