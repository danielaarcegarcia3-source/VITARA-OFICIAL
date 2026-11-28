import {test,expect} from '@playwright/test';
import {startIsolatedServer} from './helpers/server.mjs';
let server;
test.beforeAll(async()=>{server=await startIsolatedServer();});
test.afterAll(async()=>{await server?.dispose();});
async function enter(page){await page.emulateMedia({reducedMotion:'reduce'});await page.goto(server.base);await page.locator('#splash-skip').evaluate(e=>e.click());await page.locator('#access-visitor').click();}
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
