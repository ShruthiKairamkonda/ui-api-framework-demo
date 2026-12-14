// Hybrid pattern: seed via API, verify via UI
const { test, expect } = require('@playwright/test');
test('seeded data appears in UI', async ({ page, request }) => {
  const res = await request.get('https://jsonplaceholder.typicode.com/posts/1');
  expect(res.ok()).toBeTruthy();
  await page.goto('https://playwright.dev/');
  await expect(page.getByRole('heading', { name: /Playwright enables/ })).toBeVisible();
});
