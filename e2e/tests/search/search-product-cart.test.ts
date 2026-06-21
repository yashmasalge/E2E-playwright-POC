import { test, expect } from '@playwright/test';
import { SearchPage } from '../../pages/SearchPage';
import { ProductPage } from '../../pages/ProductPage';
import { CartPage } from '../../pages/CartPage';

test.describe('E2E Journey: Search to Cart', () => {

  test('Search Product → Add To Cart → Verify Cart @smoke', async ({ page }) => {
    const searchPage = new SearchPage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);

    await test.step('Navigate to application and search for product', async () => {
      await searchPage.goto();
      await searchPage.searchForProduct('Running Shoes');
      await searchPage.verifyProductAppears('Running Shoes');
    });

    await test.step('Open the product detail page', async () => {
      await searchPage.openProduct('Running Shoes');
      await page.waitForURL('**/product/*');
      
      await productPage.verifyProductTitleVisible('Running Shoes');
      await productPage.verifyProductPriceVisible('$120'); 
      await productPage.verifyAddToCartEnabled();
    });

    await test.step('Add product to cart and verify cart transition', async () => {
      await productPage.addToCart();
      
      // The application pushes router to /cart after adding to cart
      await page.waitForURL('**/cart');
    });

    await test.step('Verify cart contents and total visibility', async () => {
      await cartPage.verifyProductExists('Running Shoes');
      await cartPage.verifyTotalVisible();
    });
  });

});
