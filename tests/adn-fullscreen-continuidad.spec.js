import { test, expect } from '@playwright/test';
import { startIsolatedServer } from './helpers/server.mjs';
let server;
test.beforeAll(async () => { server = await startIsolatedServer(); });
test.afterAll(async () => { await server?.dispose(); });

for (const mode of ['native', 'mobile-fallback', 'rejected']) {
  test(`ADN ampliado conserva vista entre fichas y controles (${mode})`, async ({ page }) => {
    if (mode === 'mobile-fallback') await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    if (mode !== 'native') await page.addInitScript(reject => {
      Element.prototype.requestFullscreen = reject
        ? () => Promise.reject(new Error('Fullscreen no permitido')) : undefined;
    }, mode === 'rejected');
    // Inspección solo en la prueba: sin exponer cámara/estado interno en producción.
    await page.route('**/vitara-home.js*', async route => {
      const response = await route.fetch();
      const body = (await response.text()).replace('state.reframe = () => {', `
        window.__dnaView = () => ({
          camera: camera.position.toArray(), target: state.orbit.controls.target.toArray(),
          pose: presentation.rotation.z, reframes: window.__dnaReframes
        });
        state.reframe = () => {
          window.__dnaReframes = (window.__dnaReframes || 0) + 1;`);
      await route.fulfill({ response, body });
    });
    await page.goto(server.base);
    await page.locator('#splash-skip').evaluate(e => e.click());
    await page.locator('#access-visitor').click();
    await expect(page.locator('#dna-canvas')).toHaveAttribute('data-cargado', '1', { timeout: 30000 });
    const visual = page.locator('.home-visual');
    await page.locator('#dna-fullscreen').click();
    await expect(visual).toHaveClass(/dna-expanded/);
    if (mode === 'native') await expect.poll(() => page.evaluate(() => document.fullscreenElement?.classList.contains('home-visual'))).toBe(true);
    await page.locator('#dna-zoom-in').click();
    await page.locator('#dna-canvas').focus();
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowUp');
    await page.waitForTimeout(700); // Dejar terminar el amortiguamiento de OrbitControls.
    const initial = await page.evaluate(() => window.__dnaView());
    async function unchanged() {
      await expect(visual).toHaveClass(/dna-expanded/);
      await expect(page.locator('#dna-fullscreen')).toHaveAttribute('aria-pressed', 'true');
      const current = await page.evaluate(() => window.__dnaView());
      expect(current.reframes).toBe(initial.reframes);
      expect(current.pose).toBe(initial.pose);
      for (const key of ['camera', 'target']) current[key].forEach((n, i) => expect(n).toBeCloseTo(initial[key][i], 3));
      if (mode === 'native') expect(await page.evaluate(() => !!document.fullscreenElement)).toBe(true);
    }
    for (const id of ['adenine', 'thymine', 'cytosine', 'guanine', 'sugar', 'phosphate']) {
      await page.locator(`[data-dna-component=${id}]`).click();
      await expect(page.locator(`[data-dna-component=${id}]`)).toHaveAttribute('aria-pressed', 'true');
      await page.waitForTimeout(100);
      await unchanged();
    }
    await page.locator('[data-dna-next]').click();
    await expect(page.locator('[data-dna-component=adenine]')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('[data-dna-next]')).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('[data-dna-component=thymine]')).toHaveAttribute('aria-pressed', 'true');
    await page.locator('[data-dna-prev]').click();
    await unchanged();
    await page.locator('#dna-panel-close').click();
    await unchanged();
    await page.locator('#dna-unzip').click();
    await page.locator('#dna-labels').click();
    await page.locator('#dna-layer').selectOption('backbone');
    await unchanged();
    await page.locator('[data-dna-component=sugar]').click();
    await unchanged();
    // La ficha no desplaza el overlay: controles y modelo siguen en el mismo laboratorio.
    expect(await visual.evaluate(e => e.scrollWidth <= e.clientWidth + 1 && e.scrollHeight <= e.clientHeight + 1)).toBe(true);
    await page.locator('#dna-fullscreen').click();
    await expect(visual).not.toHaveClass(/dna-expanded/);
    await expect.poll(() => page.evaluate(() => document.fullscreenElement === null)).toBe(true);
    expect(await page.evaluate(() => document.body.style.overflow)).not.toBe('hidden');
    await expect(page.locator('#dna-fullscreen')).toBeFocused();
    // Reabrir y salir con Escape sigue funcionando también sin API nativa.
    await page.locator('#dna-fullscreen').click();
    await expect(visual).toHaveClass(/dna-expanded/);
    if (mode === 'native') await expect.poll(() => page.evaluate(() => !!document.fullscreenElement)).toBe(true);
    await page.keyboard.press('Escape');
    await expect(visual).not.toHaveClass(/dna-expanded/);
  });
}
