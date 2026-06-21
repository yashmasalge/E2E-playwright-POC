import { Page, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async verifyProductExists(productName: string) {
    const itemHeading = this.page.getByRole('heading', { name: productName });
    await expect(itemHeading).toBeVisible();
  }

  async verifyTotalVisible() {
    const totalHeading = this.page.getByRole('heading', { name: /Total:\s*\$\d+(\.\d{2})?/i });
    await expect(totalHeading).toBeVisible();
  }
}
