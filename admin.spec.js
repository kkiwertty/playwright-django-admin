const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('/admin/login/');
  await page.getByLabel('Username:').fill('tester');
  await page.getByLabel('Password:').fill(process.env.LAB_PASSWORD);
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page).toHaveURL('/admin/');
});

test('Главная страница содержит заголовок и разделы панели управления', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Site administration' })).toBeVisible();
  for (const name of ['Groups', 'Users']) {
    await expect(page.getByRole('link', { name, exact: true })).toBeVisible();
  }
});

test('Форма поиска оставляет в списке только подходящую группу', async ({ page }) => {
  await page.getByRole('link', { name: 'Groups', exact: true }).click();
  const rows = page.locator('#result_list tbody tr');
  await expect(rows).toHaveCount(2);
  await page.locator('#searchbar').fill('Edit');
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  await expect(page).toHaveURL(/groups?\/?\?q=Edit$/);
  await expect(rows).toHaveCount(1);
  await expect(rows).toContainText('Editors');
});

test('Переход из списка групп в карточку Editors', async ({ page }) => {
  await page.getByRole('link', { name: 'Groups', exact: true }).click();
  await expect(page).toHaveURL('/admin/auth/group/');
  await page.getByRole('link', { name: 'Editors', exact: true }).click();
  await expect(page).toHaveURL(/\/admin\/auth\/group\/\d+\/change\/$/);
  await expect(page.getByRole('heading', { name: 'Change group' })).toBeVisible();
  await expect(page.getByLabel('Name:', { exact: true })).toHaveValue('Editors');
});
