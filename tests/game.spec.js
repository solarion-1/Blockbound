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

test('river channels have water and sandy banks', async ({ page }) => {
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));

  await page.goto('/?test=1');
  await expect(page.locator('#bootStatus')).toHaveText('READY', { timeout: 60_000 });

  const terrain = await page.evaluate(() => {
    const api = window.__blockboundTest;
    return {
      isRiver: api.riverAt(-2, 4),
      riverSurface: api.surfaceBlockAt(-2, 4),
      riverWater: api.blockAt(-2, api.terrainHeight(-2, 4), 4),
      bankSurface: api.surfaceBlockAt(-1, 4)
    };
  });

  expect(terrain.isRiver).toBe(true);
  expect(terrain.riverSurface).toBe('sand');
  expect(terrain.riverWater).toBe('water');
  expect(terrain.bankSurface).toBe('sand');
  expect(pageErrors, 'uncaught JavaScript errors during river generation').toEqual([]);
});

test('aquatic creatures spawn only inside real ocean water columns', async ({ page }) => {
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));

  await page.goto('/?test=1');
  await expect(page.locator('#bootStatus')).toHaveText('READY', { timeout: 60_000 });

  const result = await page.evaluate(() => {
    const api = window.__blockboundTest;
    const creatures = api.aquaticCreatures();
    return {
      creatures,
      checks: creatures.map(c => ({
        type: c.type,
        biome: api.biomeAt(c.x, c.z),
        water: api.blockAt(Math.floor(c.x), Math.floor(c.y), Math.floor(c.z)),
        column: api.aquaticColumn(c.x, c.z)
      }))
    };
  });

  expect(result.creatures.length).toBeGreaterThanOrEqual(6);
  for (const check of result.checks) {
    expect(check.biome).toBe('Ocean');
    expect(check.water).toBe('water');
    expect(check.column).not.toBeNull();
    expect(check.column.max - check.column.min).toBeGreaterThanOrEqual(2);
  }
  expect(pageErrors, 'uncaught JavaScript errors during aquatic spawning').toEqual([]);
});
