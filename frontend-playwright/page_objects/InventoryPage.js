export class InventoryPage {
  constructor(page) {
    this.page = page;
    this.secondProduct = page.locator("[data-test='item-1-title-link']");
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
  }

  async selectSecondProduct() {
    await this.secondProduct.waitFor({ state: 'visible' });
    await this.secondProduct.click();
  }

  async openCart() {
    await this.cartLink.waitFor({ state: 'visible' });
    await this.cartLink.click();
  }

  async verifyCartCount(expectedCount) {
    await expect(this.cartBadge).toHaveText(expectedCount.toString());
  }
}

