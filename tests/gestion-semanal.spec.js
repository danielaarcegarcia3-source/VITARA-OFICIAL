import {test,expect} from '@playwright/test';
import {startIsolatedServer} from './helpers/server.mjs';
let server;
test.beforeAll(async()=>{server=await startIsolatedServer();});
test.afterAll(async()=>{await server?.dispose();});
async function enter(page){await page.emulateMedia({reducedMotion:'reduce'});await page.goto(server.base);await page.locator('#splash-skip').evaluate(e=>e.click());await page.locator('#access-visitor').click();}
test('plan solo Gestión, siete días fijos, unidades preservadas y envío explícito',async({page})=>{
  let posts=0;page.on('request',r=>{if(r.method()==='POST'&&r.url().includes('/api/solicitudes'))posts++;});
  await enter(page);await expect(page.locator('.supply-planner')).toBeHidden();
  await page.locator('#guided-role').selectOption('POSTA');await expect(page.locator('.supply-planner')).toBeHidden();
  await page.locator('#guided-role').selectOption('AGC');await expect(page.locator('.supply-planner')).toBeVisible();
  await expect(page.locator('#supply-daily')).toHaveCount(0);await expect(page.locator('#supply-days')).toHaveCount(0);
  await page.locator('#supply-resource').fill('Guantes de examen');await page.locator('#supply-stock').fill('4');await page.locator('#supply-weekly').fill('10');
  await page.locator('#supply-form [type=submit]').click();await expect(page.locator('#supply-result')).toContainText('Faltarían 6 cajas');
  await page.locator('#supply-prepare').click();await expect(page.locator('#sol-item')).toHaveValue('Guantes de examen');await expect(page.locator('#sol-cantidad')).toHaveValue('6');await expect(page.locator('#sol-unidad')).toHaveValue('cajas');expect(posts).toBe(0);
  const received=page.waitForResponse(r=>r.url().endsWith('/api/solicitudes')&&r.request().method()==='POST');await page.locator('#sol-submit').click();const data=await (await received).json();expect(data.solicitud.cantidad).toBe(6);expect(data.solicitud.unidad).toBe('cajas');expect(data.solicitud.codigo).toMatch(/^G3-/);expect(posts).toBe(1);
});
test('orientación por público no infiere edad, recuerda selección y sincroniza Comunidad',async({page})=>{
  await page.setViewportSize({width:390,height:844});await enter(page);
  await expect(page.locator('#guided-priority')).toHaveCount(0);await expect(page.locator('#guided-start-task')).toHaveCount(0);
  await page.locator('#guided-audience').selectOption('ninos');await expect(page.locator('#guided-context')).toContainText('acompañamiento');
  await page.evaluate(()=>window.Vitara.abrirVista('comunidad'));await expect(page.locator('#audience-panel h3')).toContainText('niñas y niños');
  await page.locator('[data-aud=mayores]').click();await expect(page.locator('#audience-panel h3')).toContainText('adultos mayores');
  await page.evaluate(()=>window.Vitara.abrirVista('inicio'));await expect(page.locator('#guided-audience')).toHaveValue('mayores');
  await page.locator('#guided-role').selectOption('POSTA');await expect(page.locator('#guided-context')).toContainText('Personal de salud');await expect(page.locator('#guided-context')).toContainText('adultas mayores');
  await page.reload();await page.locator('#splash-skip').evaluate(e=>e.click());await page.locator('#access-visitor').click();await expect(page.locator('#guided-audience')).toHaveValue('mayores');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
});
