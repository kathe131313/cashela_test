import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';

test('Login and logout flow', async ({ page }) => {
  const loginPage = new LoginPage(page);

  // Ir a la página de login
  await loginPage.goto();

  // Hacer login
  await loginPage.login('practice', 'SuperSecretPassword!');

  // Verificar mensaje de éxito del login
  const successMessage = page.locator('#flash');
  await expect(successMessage).toContainText('You logged into a secure area!');

  // ---- LOGOUT directo sin SecurePage ----
  const logoutButton = page.locator('a.button.secondary.radius');
  await logoutButton.click();

  // Verificar mensaje de logout exitoso
  const logoutMessage = page.locator('#flash');
  await expect(logoutMessage).toContainText('You logged out of the secure area!');
});