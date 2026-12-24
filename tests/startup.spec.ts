import { expect, test } from '@playwright/test';

test('the production entry page renders all three demo roles', async ({ page, baseURL }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));

  // Keep startup independent of the styling CDN, web fonts and external services.
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin === baseURL) return route.continue();
    if (url.hostname === 'cdn.tailwindcss.com') {
      return route.fulfill({ contentType: 'application/javascript', body: 'window.tailwind = {};' });
    }
    return route.abort();
  });

  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'SmartCampus ERP' })).toBeVisible();
  for (const name of ['STUDENT', 'FACULTY', 'ADMIN']) {
    await expect(page.getByRole('button', { name, exact: true })).toBeVisible();
  }
  expect(errors).toEqual([]);
});
