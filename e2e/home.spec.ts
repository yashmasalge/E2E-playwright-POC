import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test('should display the store and products', async ({ page }) => {
    await page.goto('/');

    // Check header
    await expect(page.locator('header')).toBeVisible();
    await expect(page.locator('header a').filter({ hasText: 'Store' })).toBeVisible();

    // Check main content
    const heading = page.locator('h1', { hasText: 'Products' });
    await expect(heading).toBeVisible();

    // Check if products are loaded
    const productCards = page.locator('div.border.rounded.p-4');
    await expect(productCards).toHaveCount(3); // Expecting 3 products from our static list

    // Check first product details
    const firstProduct = productCards.nth(0);
    await expect(firstProduct.locator('h2')).toHaveText('Product 1');
    await expect(firstProduct.locator('p').first()).toHaveText('$10');
    
    // Check navigation to product detail page
    const viewButton = firstProduct.locator('a', { hasText: 'View Product' });
    await expect(viewButton).toBeVisible();
    await viewButton.click();
    
    // Verify URL changed to product page
    await expect(page).toHaveURL(/\/product\/1/);
    
    // Check product page content
    await expect(page.locator('h1', { hasText: 'Product 1' })).toBeVisible();
  });
});
