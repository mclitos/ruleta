import { test, expect } from '@playwright/test';
import { expectWinnerCount, openApp, readWinners, settledWinner, spin, winnerStatus } from './support/app';

test.describe('ventana de stream', () => {
  test('revela el mismo ganador que la pestaña de control', async ({ page, context }) => {
    await openApp(page);
    const stream = await context.newPage();
    await stream.goto('/?view=stream');
    await expect(stream.getByText('Listo para sortear')).toBeVisible();

    await spin(page);
    await expect(stream.getByText('Que gire la suerte')).toBeVisible();
    const highlighted = stream.locator('[data-reel-row].casino-center');
    expect(await highlighted.count()).toBe(0);
    await expectWinnerCount(page, 1);
    const name = await settledWinner(page);

    await expect(stream.getByRole('heading', { level: 1 })).toHaveText(name);
    await expect(winnerStatus(stream)).toHaveText(`Ganador: ${name}`);
    await expect(highlighted).toHaveText(name);
    await expect(highlighted).toBeInViewport({ ratio: 0.99 });
  });

  for (const [query, color] of [
    ['', 'rgb(244, 241, 234)'],
    ['&bg=transparent', 'rgba(0, 0, 0, 0)'],
    ['&bg=green', 'rgb(0, 177, 64)'],
  ]) {
    test(`muestra cinco filas Casino y conserva el fondo ${query || 'del tema'}`, async ({ page, context }) => {
      await openApp(page, { theme: 'light' });
      const stream = await context.newPage();
      await stream.setViewportSize({ width: 960, height: 540 });
      await stream.goto(`/?view=stream${query}`);
      await expect(stream.locator('body')).toHaveCSS('background-color', color);
      const rows = stream.locator('[data-reel-row]');
      await expect(rows).toHaveCount(5);
      for (const row of await rows.all()) await expect(row).toBeInViewport({ ratio: 0.99 });
    });
  }

  test('es sólo lectura: no escribe localStorage y no ofrece girar', async ({ page, context }) => {
    await openApp(page);
    const before = await page.evaluate(() => ({ ...localStorage }));

    const stream = await context.newPage();
    await stream.goto('/?view=stream');
    await expect(stream.getByText('Listo para sortear')).toBeVisible();
    // Enough time for a state broadcast and a heartbeat to land.
    await stream.waitForTimeout(2500);

    await expect(stream.getByRole('button', { name: /Girar/ })).toHaveCount(0);
    await expect(stream.getByRole('button', { name: /Configurar/ })).toHaveCount(0);

    const after = await page.evaluate(() => ({ ...localStorage }));
    expect(after).toEqual(before);
    expect(await readWinners(page)).toHaveLength(0);
  });
});
