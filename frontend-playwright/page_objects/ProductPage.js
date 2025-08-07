import { expect } from '@playwright/test';

export class ProductPage {
  constructor(page) {
    this.page = page;
    this.title = page.locator('.inventory_details_name');
    this.description = page.locator('.inventory_details_desc');
    this.price = page.locator('.inventory_details_price');
    this.addToCartButton = page.locator('button:has-text("Add to cart")');
  }

  async verifyProductDetails() {
    await expect(this.title).toBeVisible();
    await expect(this.description).toBeVisible();
    await expect(this.price).toBeVisible();
  }

  async addToCart() {
    await this.addToCartButton.click();
  }
}
