const { test, expect } = require('@playwright/test');

test('Rahul Shetty Academy login, add product to cart and checkout', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  // Extract credentials from the page
  const credentialsText = await page.locator('p').filter({ hasText: 'username is' }).textContent();
  const usernameMatch = credentialsText.match(/username is (\w+)/);
  const passwordMatch = credentialsText.match(/Password is ([^)]+)/);
  const username = usernameMatch[1];
  const password = passwordMatch[1];

  // Fill login form
  await page.fill('input[name="username"]', username);
  await page.fill('input[name="password"]', password);
  await page.check('input[name="terms"]');
  await page.click('input[type="submit"]');

  // Wait for product page
  await page.waitForURL('**/shop');

  // Set mobile viewport to make toggle visible
  await page.setViewportSize({ width: 375, height: 667 });

  // Select 3rd product and add to cart
  const products = page.locator('.card');
  await products.nth(2).locator('button').click();

  // Click checkout
  await page.click('.navbar-toggler'); // toggle nav
  await page.click('text=Checkout');

  // Confirm product in cart
  await expect(page.locator('h4').filter({ hasText: 'Nokia Edge' })).toBeVisible();
});