const { test, expect } = require('@playwright/test');

test('game boots without uncaught browser errors', async ({ page }) => {
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));

  await page.goto('/');
  await expect(page.locator('#bootStatus')).toHaveText('READY', { timeout: 60_000 });
  await expect(page.locator('#screen')).toBeVisible();
  await expect(page.locator('#survivalButton')).toBeVisible();
  await expect(page.locator('#creativeButton')).toBeVisible();
  await expect(page.locator('canvas')).toBeAttached();

  expect(pageErrors, 'uncaught JavaScript errors during startup').toEqual([]);
});

test('survival mode creates a playable world and HUD', async ({ page }) => {
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));

  await page.goto('/');
  await expect(page.locator('#bootStatus')).toHaveText('READY', { timeout: 60_000 });
  await page.locator('#survivalButton').click();

  await expect(page.locator('#modeLabel')).toContainText('SURVIVAL', { timeout: 30_000 });
  await expect(page.locator('#hud')).toBeVisible();
  await expect(page.locator('#screen')).toHaveClass(/hidden/);
  expect(pageErrors, 'uncaught JavaScript errors while creating Survival world').toEqual([]);
});

test('creative mode creates a playable world and HUD', async ({ page }) => {
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));

  await page.goto('/');
  await expect(page.locator('#bootStatus')).toHaveText('READY', { timeout: 60_000 });
  await page.locator('#creativeButton').click();

  await expect(page.locator('#modeLabel')).toContainText('CREATIVE', { timeout: 30_000 });
  await expect(page.locator('#hud')).toBeVisible();
  await expect(page.locator('#screen')).toHaveClass(/hidden/);
  expect(pageErrors, 'uncaught JavaScript errors while creating Creative world').toEqual([]);
});
