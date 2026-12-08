import { test, expect, Page } from '@playwright/test';


async function login(page: Page, username = 'student', password = 'playwright123') {
  await page.goto('/');
  await page.getByLabel('Username').fill(username);
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', { name: 'Log in' }).click();
}

test.describe('Login', () => {
  test('user can log in with valid credentials', async ({ page }) => {
    await login(page);
    await expect(page.getByText('Welcome, student!')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible();
  });

  test('user sees an error with a wrong password', async ({ page }) => {
    await login(page, 'student', 'wrong-password');
    await expect(page.getByRole('alert')).toHaveText('Invalid username or password');
    await expect(page.getByRole('heading', { name: 'Products' })).toBeHidden();
  });
});

test.describe('Cart', () => {
  test.beforeEach(async ({ page }) => {
    await login(page);
  });

  test('adding a product updates the item count', async ({ page }) => {
    await page.getByRole('button', { name: 'Add Backpack to cart' }).click();
    await expect(page.locator('#cart-count')).toHaveText('1');
  });

  test('cart total is calculated correctly', async ({ page }) => {
    await page.getByRole('button', { name: 'Add Backpack to cart' }).click(); // $30
    await page.getByRole('button', { name: 'Add T-shirt to cart' }).click();  // $15
    await expect(page.locator('#cart-count')).toHaveText('2');
    await expect(page.locator('#cart-summary')).toHaveText('Total: $45');
  });

  test('clearing the cart resets count and total', async ({ page }) => {
    await page.getByRole('button', { name: 'Add Coffee mug to cart' }).click();
    await page.getByRole('button', { name: 'Clear cart' }).click();
    await expect(page.locator('#cart-count')).toHaveText('0');
    await expect(page.locator('#cart-summary')).toHaveText('Total: $0');
  });
});
