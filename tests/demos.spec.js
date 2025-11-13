
import { test } from '@playwright/test';
import { DemosPage } from '../pages/demosPage.js';

test('Recorrer todas las opciones del menú Demos', async ({ page }) => {
  const demosPage = new DemosPage(page);

  await demosPage.goto();
  await demosPage.openDemosMenu();
  await demosPage.visitAllDemos();

  console.log('✅ Navegación por todas las demos completada con éxito.');
});
