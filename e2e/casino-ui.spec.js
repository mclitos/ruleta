import { test, expect } from '@playwright/test';
import { expectWinnerCount, openApp, PARTICIPANTS, settledWinner, spin } from './support/app';

const PALETTE_RGB = [
  'rgb(142, 31, 63)',
  'rgb(225, 29, 46)',
  'rgb(249, 115, 22)',
  'rgb(245, 184, 0)',
  'rgb(23, 163, 74)',
  'rgb(37, 99, 235)',
  'rgb(124, 58, 237)',
];

test.describe('vista Casino moderno', () => {
  test.use({ reducedMotion: 'reduce' });

  test('la ronda y los participantes quedan centrados en el encabezado', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await openApp(page);
    const header = page.getByRole('banner');
    const info = header.getByText('Ronda 1', { exact: true }).locator('..');
    await expect(info).toContainText('3 en juego · Con repetición');
    const box = await info.boundingBox();
    const sound = await header.getByRole('button', { name: 'Activar sonidos' }).boundingBox();
    expect(Math.abs(box.x + box.width / 2 - 640)).toBeLessThan(1);
    expect(box.x + box.width).toBeLessThan(sound.x);
    expect(Math.abs(box.y + box.height / 2 - sound.y - sound.height / 2)).toBeLessThan(1);

    await page.setViewportSize({ width: 360, height: 800 });
    await expect(info).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
  });

  test('el rodillo de control muestra cinco nombres visibles', async ({ page }) => {
    await openApp(page);
    const viewport = page.locator('[data-reel-window]');
    await expect(viewport).toHaveCount(1);

    const rows = await viewport.evaluate((element) => {
      const box = element.getBoundingClientRect();
      return [...element.querySelectorAll('[data-reel-row]')]
        .filter((row) => {
          const rect = row.getBoundingClientRect();
          return rect.top >= box.top - 1 && rect.bottom <= box.bottom + 1;
        })
        .map((row) => row.textContent.trim());
    });

    expect(rows).toHaveLength(5);
    for (const row of rows) {
      expect(PARTICIPANTS).toContain(row);
    }

    await spin(page);
    await expectWinnerCount(page, 1);
    const winner = await settledWinner(page);
    await expect.poll(() => viewport.evaluate((element) => {
      const box = element.getBoundingClientRect();
      const middle = box.top + box.height / 2;
      return [...element.querySelectorAll('[data-reel-row]')].find((row) => {
        const rect = row.getBoundingClientRect();
        return Math.abs(rect.top + rect.height / 2 - middle) < 1;
      })?.textContent;
    })).toBe(winner);
  });

  test('el rojo aparece recién al detenerse el rodillo', async ({ page }) => {
    await openApp(page);
    const highlighted = page.locator('[data-reel-row].casino-center');
    await spin(page);
    await expect(page.locator('h1')).toHaveText('Que gire la suerte');
    expect(await highlighted.count()).toBe(0);

    await expectWinnerCount(page, 1);
    await expect(highlighted).toHaveText(await settledWinner(page));
  });

  test('el historial queda debajo del escenario', async ({ page }) => {
    await openApp(page);
    const stage = await page.locator('main section').first().boundingBox();
    const panel = await page.locator('[data-winners-panel]').boundingBox();

    expect(stage).not.toBeNull();
    expect(panel).not.toBeNull();
    expect(panel.y).toBeGreaterThanOrEqual(stage.y + stage.height - 1);
  });

  test('las tarjetas de ganadores usan la paleta con contraste', async ({ page }) => {
    await openApp(page);
    for (let count = 1; count <= PALETTE_RGB.length; count++) {
      await spin(page);
      await expectWinnerCount(page, count);
    }
    await settledWinner(page);

    const cards = page.locator('[data-winners-panel] ol li');
    await expect(cards).toHaveCount(PALETTE_RGB.length);

    const styles = await cards.evaluateAll((items) =>
      items.map((item) => {
        const style = getComputedStyle(item);
        return { background: style.backgroundColor, color: style.color };
      }),
    );

    const luminance = (color) => {
      const channels = color.match(/\d+/g).map(Number).map((value) => {
        const normalized = value / 255;
        return normalized <= 0.03928
          ? normalized / 12.92
          : ((normalized + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
    };

    expect(new Set(styles.map(({ background }) => background))).toEqual(new Set(PALETTE_RGB));
    for (const { background, color } of styles) {
      const foreground = luminance(color);
      const backdrop = luminance(background);
      const ratio =
        (Math.max(foreground, backdrop) + 0.05) / (Math.min(foreground, backdrop) + 0.05);
      expect(ratio).toBeGreaterThanOrEqual(4.5);
    }
  });
});
