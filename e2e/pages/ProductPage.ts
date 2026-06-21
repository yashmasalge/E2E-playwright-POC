import { Page, Locator, expect } from '@playwright/test';

export class ProductPage {
  readonly page: Page;
  readonly addToCartButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addToCartButton = page.getByRole('button', { name: 'Add to Cart' });
  }

  async verifyProductTitleVisible(productName: string) {
    const titleHeading = this.page.getByRole('heading', { name: productName });
    await expect(titleHeading).toBeVisible();
  }

  async verifyProductPriceVisible(priceString: string) {
    const priceText = this.page.getByText(priceString, { exact: true });
    await expect(priceText).toBeVisible();
  }

  async verifyAddToCartEnabled() {
    await expect(this.addToCartButton).toBeEnabled();
  }

  async addToCart() {
    await this.addToCartButton.click();
  }
}
