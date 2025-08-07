const {test, expect} = require('@playwright/test');
import specPage from '../page_objects/specPage';
import { LoginPage } from '../page_objects/LoginPage';
import { InventoryPage } from '../page_objects/InventoryPage';
import { ProductPage } from '../page_objects/ProductPage';
import { CheckoutPage } from '../page_objects/CheckoutPage';

test.describe('SauceDemo - Compra de producto', () => {
  test('El usuario completa el flujo de compra', async ({ page }) => {
    // Instanciar páginas
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const productPage = new ProductPage(page);
    const checkoutPage = new CheckoutPage(page);

    // GIVEN: El usuario está en la página de login
    await page.goto('https://www.saucedemo.com/');

    // WHEN: El usuario inicia sesión
    await loginPage.login('standard_user', 'secret_sauce');

    // AND: selecciona el segundo producto
    await inventoryPage.selectSecondProduct();

    // THEN: debería ver el detalle del producto
    await productPage.verifyProductDetails();

    // WHEN: lo agrega al carrito
    await productPage.addToCart();
    await expect(inventoryPage.cartBadge).toHaveText('1');

    // AND: continúa con la compra
    await inventoryPage.openCart();
    await checkoutPage.completeCheckout('Facundo', 'QA', '1234');

    // THEN: finaliza la compra con éxito
    await checkoutPage.verifyOrderComplete();
  });
});