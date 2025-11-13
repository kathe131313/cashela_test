import { expect } from '@playwright/test';

export class DemosPage {
  constructor(page) {
    this.page = page;
    this.demosMenu = page.locator('a.nav-link', { hasText: 'Demos' });
    this.demoOptions = page.locator('.dropdown-menu a');
  }

  async goto() {
    await this.page.goto('https://practice.expandtesting.com/');
  }

  async openDemosMenu() {
    await this.demosMenu.click();
    const count = await this.demoOptions.count();
    expect(count).toBeGreaterThan(0);
  }

  async visitAllDemos() {
    const count = await this.demoOptions.count();
    console.log(`Total de opciones en Demos: ${count}`);

    for (let i = 0; i < count; i++) {
      const option = this.demoOptions.nth(i);
      const optionText = (await option.textContent())?.trim();

      console.log(`➡️ Visitando demo: ${optionText}`);
      await option.click();

      // ✅ Esperar por un título visible (más confiable)
      await this.page.waitForSelector('h1, h2, h3', { timeout: 10000 });

      const title = this.page.locator('h1, h2, h3').first();
      await expect(title).toBeVisible();

      const pageTitle = await title.textContent();
      console.log(`✅ Página: ${this.page.url()} — Título: ${pageTitle?.trim()}`);

      if (i < count - 1) {
      await this.page.goto('https://practice.expandtesting.com/', { waitUntil: 'domcontentloaded' });
      await this.openDemosMenu();
    }
    }
  }
}