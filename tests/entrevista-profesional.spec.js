import {test,expect} from '@playwright/test';
import {startIsolatedServer} from './helpers/server.mjs';
let server;
test.beforeAll(async()=>{server=await startIsolatedServer();});
test.afterAll(async()=>{await server?.dispose();});
async function enter(page){await page.emulateMedia({reducedMotion:'reduce'});await page.goto(server.base);await page.locator('#splash-skip').evaluate(e=>e.click());await page.locator('#access-visitor').click();}
test('Inicio abre la entrevista real en Fuentes, enfoca su título y no reproduce sola',async({page})=>{
  const errors=[];page.on('pageerror',e=>errors.push(e.message));await enter(page);
  const video=page.locator('#professional-interview-video');
  await expect(video).toHaveAttribute('preload','none');await expect(video).not.toHaveAttribute('autoplay');await expect(video).toHaveJSProperty('paused',true);
  await page.locator('#open-professional-interview').click();await expect(page.locator('#view-fuentes')).toBeVisible();await expect(page.locator('#interview-title')).toBeFocused();
  await expect(page.locator('.interview-brand img')).toHaveJSProperty('complete',true);expect(await page.locator('.interview-brand img').evaluate(e=>e.naturalWidth)).toBe(604);
  await expect(page.locator('#entrevista-profesional')).toContainText('no acredita');await expect(page.locator('#entrevista-profesional')).toContainText('No hay transcripción');await expect(video).toHaveJSProperty('paused',true);
  expect(errors).toEqual([]);
});
test('el video tiene audio, metadatos reales y se pausa al navegar y al cerrar sesión',async({page})=>{
  await enter(page);await page.locator('#open-professional-interview').click();const video=page.locator('#professional-interview-video');
  await video.evaluate(async e=>{await e.play();});await expect.poll(()=>video.evaluate(e=>e.currentTime)).toBeGreaterThan(0);
  expect(await video.evaluate(e=>e.duration)).toBeCloseTo(114.47,0);await expect(video).toHaveJSProperty('muted',false);
  await page.evaluate(()=>window.Vitara.abrirVista('inicio'));await expect(video).toHaveJSProperty('paused',true);
  await page.locator('#open-professional-interview').click();await expect(video).toHaveJSProperty('paused',true);
  await video.evaluate(async e=>{await e.play();});await page.evaluate(()=>window.dispatchEvent(new Event('vitara:logout')));await expect(video).toHaveJSProperty('paused',true);
});
test('fallo de reproducción mantiene enlace al archivo y muestra mensaje comprensible',async({page})=>{
  await page.route('**/assets/entrevista/*.mp4',r=>r.abort());await enter(page);await page.locator('#open-professional-interview').click();
  await page.locator('#professional-interview-video').evaluate(e=>{e.load();e.play().catch(()=>{});});await expect(page.locator('#interview-playback-status')).toBeVisible();
  await expect(page.locator('.interview-player a')).toHaveAttribute('href','./assets/entrevista/entrevista-socios-en-salud.mp4');
});
test('móvil conserva proporciones sin desborde y el servidor entrega video parcial',async({page,request})=>{
  await page.setViewportSize({width:390,height:844});await enter(page);await page.locator('#open-professional-interview').click();await expect(page.locator('#interview-title')).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  const r=await request.get(server.base+'/assets/entrevista/entrevista-socios-en-salud.mp4',{headers:{Range:'bytes=0-31'}});expect(r.status()).toBe(206);expect(r.headers()['content-type']).toContain('video/mp4');expect(r.headers()['content-range']).toBe('bytes 0-31/12404131');expect((await r.body()).length).toBe(32);
});
