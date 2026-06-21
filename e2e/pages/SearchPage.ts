import { Page, Locator, expect } from '@playwright/test';

export class SearchPage {
  readonly page: Page;
  readonly searchInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.getByTestId('search-input');
  }

  async goto() {
    await this.page.goto('/');
  }

  async searchForProduct(productName: string) {
    await expect(this.searchInput).toBeVisible();
    await this.searchInput.fill(productName);
  }

  async verifyProductAppears(productName: string) {
    const productHeading = this.page.getByRole('heading', { name: productName });
    await expect(productHeading).toBeVisible();
  }

  async openProduct(productName: string) {
    // Locate the specific product container using text, then locate its 'View Product' link
    const productCard = this.page.locator('div').filter({ has: this.page.getByRole('heading', { name: productName }) });
    const viewButton = productCard.getByRole('link', { name: 'View Product' });
    await viewButton.click();
  }
}
