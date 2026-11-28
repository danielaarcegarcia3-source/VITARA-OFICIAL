import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
import {startIsolatedServer} from './helpers/server.mjs';
let server;
test.beforeAll(async()=>{server=await startIsolatedServer();});
test.afterAll(async()=>{await server?.dispose();});
async function enter(page){await page.emulateMedia({reducedMotion:'reduce'});await page.goto(server.base);await page.locator('#splash-skip').evaluate(e=>e.click());await page.locator('#access-visitor').click();}
const future='2030-05-10T09:30';
test('gestión local: guardar, recargar, estado manual, calendario válido y borrado sin POST',async({page})=>{
  let posts=0;page.on('request',r=>{if(r.method()==='POST' && /api\/(solicitudes|participantes)/.test(r.url()))posts++;});
  await enter(page);await page.locator('#personal-kind').selectOption('sis');
  await expect(page.locator('#personal-channel a')).toHaveAttribute('href','https://app.sis.gob.pe/ConsultaAfiliado/');
  await page.locator('#personal-date').fill(future);await page.locator('#personal-form [type=submit]').click();
  await expect(page.locator('.personal-card')).toHaveCount(1);
  await page.reload();await page.locator('#splash-skip').evaluate(e=>e.click());await page.locator('#access-visitor').click();
  await expect(page.locator('.personal-card')).toContainText('Consultar mi afiliación');
  await page.locator('[data-personal-status]').selectOption('contactado');await expect(page.locator('#personal-message')).toContainText('no confirma atención');
  const download=page.waitForEvent('download');await page.locator('[data-personal-calendar]').click();
  const file=await download;expect(file.suggestedFilename()).toMatch(/\.ics$/);let text=await readFile(await file.path(),'utf8');
  for(const line of text.split('\r\n'))expect(Buffer.byteLength(line)).toBeLessThanOrEqual(75);
  text=text.replace(/\r\n /g,'');expect(text).toContain('DTSTART:20300510T093000');expect(text).toContain('DTEND:20300510T094500');expect(text).toContain('BEGIN:VALARM');expect(text).toContain('END:VCALENDAR');expect(text).not.toContain('fixture@');
  await page.locator('[data-personal-status]').selectOption('resuelto');await expect(page.locator('#personal-count')).toContainText('0 pendientes');
  await page.locator('[data-personal-delete]').click();await expect(page.locator('.personal-card')).toHaveCount(0);expect(posts).toBe(0);
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('vitara.personal.actions.v1')))).toEqual([]);
});
test('validación de fecha, duplicados y límite de ocho sin pérdida de registros',async({page})=>{
  await enter(page);await page.locator('#personal-date').fill('2020-01-01T10:00');await page.locator('#personal-form [type=submit]').click();await expect(page.locator('.personal-card')).toHaveCount(0);
  await page.locator('#personal-date').fill(future);await page.locator('#personal-form [type=submit]').click();await page.locator('#personal-form [type=submit]').click();await expect(page.locator('#personal-message')).toContainText('Ya guardaste');
  for(let i=11;i<=17;i++){await page.locator('#personal-date').fill(`2030-05-${i}T09:30`);await page.locator('#personal-form [type=submit]').click();}
  await expect(page.locator('.personal-card')).toHaveCount(8);await page.locator('#personal-date').fill('2030-05-18T09:30');await page.locator('#personal-form [type=submit]').click();await expect(page.locator('#personal-message')).toContainText('hasta 8');
});
test('almacenamiento corrupto o bloqueado no ejecuta contenido ni inventa guardado',async({page})=>{
  await page.addInitScript(()=>{localStorage.setItem('vitara.personal.actions.v1',JSON.stringify([{id:'<img src=x onerror=alert(1)>',kind:'sis',date:'2030-01-01T09:00',status:'pendiente'},{id:'malicious',kind:'__proto__',date:'2030-01-01T09:00',status:'pendiente'}]));const original=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k==='vitara.personal.actions.v1')throw new Error('sin espacio');return original.call(this,k,v);};});
  await enter(page);await expect(page.locator('.personal-card')).toHaveCount(0);await page.locator('#personal-date').fill(future);await page.locator('#personal-form [type=submit]').click();await expect(page.locator('#personal-message')).toContainText('No pudimos guardar');await expect(page.locator('.personal-card')).toHaveCount(0);
});
test('los seis componentes enlazan estructura con genética, no con stock o compras',async({page})=>{
  await enter(page);
  const links=['copiar el ADN','ARN','epigenética','variantes genéticas','glucosa','reparación del ADN'];
  for(let i=0;i<6;i++){
    await page.locator('.dna-target').nth(i).evaluate(e=>e.click());
    await expect(page.locator('#dna-panel')).toContainText('De la estructura a la salud');
    await expect(page.locator('#dna-panel')).toContainText(links[i]);
    await expect(page.locator('#dna-panel')).not.toContainText(/stock|farmacia|disponibilidad|compras|Explorar medicamentos/i);
    await expect(page.locator('#dna-panel a')).toHaveAttribute('href','https://www.genome.gov/es/genetics-glossary');
    await page.locator('#dna-panel-close').click();
  }
});
test('galería ampliada: cada nueva ficha carga su imagen y referencia de fabricante',async({page})=>{
  await enter(page);await page.evaluate(()=>window.Vitara.abrirVista('tecnologia'));
  for(const [id,name] of [['oximeter','Nonin'],['ecg','GE HealthCare'],['autoclave','Tuttnauer'],['oxygen','CAIRE']]){
    await page.locator(`[data-device-open=${id}]`).first().click();await expect(page.locator('.device-dialog')).toBeVisible();
    await expect(page.locator('.device-dialog')).toContainText(name);
    const img=page.locator('.device-dialog img');await expect(img).toHaveJSProperty('complete',true);expect(await img.evaluate(e=>e.naturalWidth)).toBeGreaterThan(0);
    await page.keyboard.press('Escape');
  }
});
