import { test, expect } from '@playwright/test';
import { startIsolatedServer } from './helpers/server.mjs';
let server;
test.beforeAll(async () => { server = await startIsolatedServer(); });
test.afterAll(async () => { await server?.dispose(); });
async function enter(page, motion = 'reduce') {
  await page.emulateMedia({ reducedMotion: motion });
  await page.goto(server.base);
  await page.locator('#splash-skip').evaluate(e => e.click());
  await page.locator('#access-visitor').click();
  await expect(page.locator('#dna-canvas')).toHaveAttribute('data-cargado', '1', { timeout: 30000 });
  await expect(page.locator('#dna-canvas')).toHaveAttribute('data-anchored', '6');
}
async function span(page) {
  return page.locator('.dna-target').evaluateAll(nodes => {
    const x = nodes.map(e => e.getBoundingClientRect().x);
    return Math.max(...x) - Math.min(...x);
  });
}
test('diagonal gana presencia, cambia composición y conserva ampliación, zoom y regreso', async ({ page }) => {
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await enter(page);
  await expect(page.locator('#dna-canvas')).toHaveAttribute('data-pose', 'diagonal');
  const diagonal = await span(page);
  await page.locator('#dna-pose').selectOption('vertical');
  await expect(page.locator('#dna-canvas')).toHaveAttribute('data-pose', 'vertical');
  await expect.poll(() => span(page)).toBeLessThan(diagonal / 1.4);
  await page.locator('#dna-pose').selectOption('auto');
  await expect(page.locator('#dna-canvas')).toHaveAttribute('data-pose', 'diagonal');
  const tools = await page.locator('.dna-lab-tools').boundingBox();
  const stage = await page.locator('#dna-stage').boundingBox();
  expect(tools.y).toBeGreaterThanOrEqual(stage.y + stage.height - 1);
  await page.locator('#dna-fullscreen').click();
  await expect(page.locator('#dna-canvas')).toHaveAttribute('data-pose', 'horizontal');
  await page.locator('#dna-zoom-in').click();
  await page.locator('#dna-reset').click();
  await page.keyboard.press('Escape');
  await expect(page.locator('.home-visual')).not.toHaveClass(/dna-expanded/);
  await expect(page.locator('#dna-canvas')).toHaveAttribute('data-pose', 'diagonal');
  expect(errors).toEqual([]);
});
test('seis fichas se corresponden con sus mallas, parejas y colores; capas cierran selección oculta', async ({ page }) => {
  await enter(page);
  const topics = [
    ['adenine', 'Adenina', 'A ↔ T', /(?:^|\/)Adenine_/i],
    ['thymine', 'Timina', 'T ↔ A', /(?:^|\/)Thymine_/i],
    ['cytosine', 'Citosina', 'C ↔ G', /(?:^|\/)Cytosine_/i],
    ['guanine', 'Guanina', 'G ↔ C', /(?:^|\/)Guanine_/i],
    ['sugar', 'Desoxirribosa', 'soporte de cada hebra', /(?:^|\/)Deoxyribose_Sugar/i],
    ['phosphate', 'Fosfato', 'nucleótidos de una hebra', /(?:^|\/)Phosphate_/i],
  ];
  for (const [id, name, relationship, mesh] of topics) {
    const anchor = page.locator(`.dna-target[data-target=${id}]`);
    await expect(anchor).toHaveAttribute('data-component', id);
    await expect(anchor).toHaveAttribute('data-mesh-path', mesh);
    await page.locator(`[data-dna-component=${id}]`).click();
    await expect(page.locator('#dna-panel h3')).toContainText(name);
    await expect(page.locator('.dna-structure')).toContainText(relationship);
    await expect(page.locator('.dna-structure')).toContainText('no un único par');
    await expect(page.locator(`[data-dna-component=${id}]`)).toHaveAttribute('aria-pressed', 'true');
    const legendColor = await page.locator(`[data-dna-component=${id}]`).evaluate(e => e.style.getPropertyValue('--component-color'));
    expect(await anchor.locator('.dna-target__n').evaluate(e => e.style.getPropertyValue('--pin-color'))).toBe(legendColor);
    await page.locator('#dna-panel-close').click();
  }
  await page.locator('[data-dna-component=adenine]').click();
  await page.locator('#dna-layer').selectOption('backbone');
  await expect(page.locator('#dna-panel')).toBeHidden();
  await expect(page.locator('.dna-target[data-target=adenine]')).toBeHidden();
  await expect(page.locator('.dna-target[data-target=sugar]')).toBeVisible();
  await expect(page.locator('[data-dna-component=adenine]')).toHaveAttribute('aria-pressed', 'false');
});
test('giro axial real se pausa; movimiento reducido y móvil mantienen control manual sin desborde', async ({ page }) => {
  await enter(page, 'no-preference');
  await page.mouse.move(4, 4);
  const canvas = page.locator('#dna-canvas');
  const initial = await canvas.getAttribute('data-rotation');
  await expect.poll(() => canvas.getAttribute('data-rotation')).not.toBe(initial);
  await page.locator('#dna-rotate').click();
  await page.mouse.move(4, 4);
  await expect(page.locator('#dna-rotate')).toHaveAttribute('aria-pressed', 'false');
  const paused = await canvas.getAttribute('data-rotation');
  await page.waitForTimeout(350);
  expect(await canvas.getAttribute('data-rotation')).toBe(paused);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.locator('#dna-rotate').click();
  await page.mouse.move(4, 4);
  const reduced = await canvas.getAttribute('data-rotation');
  await page.waitForTimeout(350);
  expect(await canvas.getAttribute('data-rotation')).toBe(reduced);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(canvas).toHaveAttribute('data-pose', 'vertical');
  await page.locator('#dna-pose').selectOption('horizontal');
  await expect(canvas).toHaveAttribute('data-pose', 'horizontal');
  await page.locator('#dna-pose').selectOption('auto');
  await expect(canvas).toHaveAttribute('data-pose', 'vertical');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
});
