import {test,expect} from '@playwright/test';
import {startIsolatedServer} from './helpers/server.mjs';
let server;
test.beforeAll(async()=>{server=await startIsolatedServer();});
test.afterAll(async()=>{await server?.dispose();});
async function enter(page){await page.emulateMedia({reducedMotion:'reduce'});await page.goto(server.base);await page.locator('#splash-skip').evaluate(e=>e.click());await page.locator('#access-visitor').click();}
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
