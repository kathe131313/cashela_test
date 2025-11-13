import { expect } from '@playwright/test';

export class RegisterPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.confirmPasswordInput = page.locator('#confirmPassword');
    this.registerButton = page.locator('button[type="submit"]');
    this.successAlert = page.locator('.alert-success, .alert'); 
  }
  async goto() {
    await this.page.goto('https://practice.expandtesting.com/register');
  }
  async registerUser(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.confirmPasswordInput.fill(password);
    await this.registerButton.click();
  }
  async verifySuccess() {
    await expect(this.successAlert).toBeVisible({ timeout: 10000 });
    await expect(this.successAlert).toContainText(/success|registered|created/i);
  }
}