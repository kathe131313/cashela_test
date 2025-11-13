import { test, expect  } from '@playwright/test';
import { RegisterPage } from '../pages/registerPage';
import { LoginPage } from '../pages/loginPage';
import path from 'path';
import fs from 'fs';
const userDataPath = path.resolve(__dirname, '../data/userData.json');

test.describe.serial('Registro y Login de Usuario', () => {


  test('Debe registrar un nuevo user correctamente', async ({ page }) => {   
    const registerPage = new RegisterPage(page);
    await registerPage.goto();    
    const random = Date.now();
    const username =  `user${random}`;
    const password = 'PassCashela6.2026';

    await registerPage.registerUser(username, password);
    await registerPage.verifySuccess();
    // Guardar las credenciales en un archivo JSON para usarlas en el siguiente test
    fs.writeFileSync(userDataPath, JSON.stringify({ username, password }));
    console.log(`Usuario registrado: y guardado  ${username}`);

  });

  test('Login con User registrado', async ({ page }) => {
   
    const loginPage = new LoginPage(page);
    await loginPage.goto();    

    // Leer las credenciales del nuevo usuario desde el archivo JSON
    const userData = JSON.parse(fs.readFileSync(userDataPath, 'utf-8'));
    const { username, password } = userData;
    
    await loginPage.login(username, password);
    const successMessage = await loginPage.getSuccessMessage();
    console.log('Mensaje de éxito de login:', successMessage);
  });

  //limpiar el archivo de datos después de las pruebas
  test.afterAll(() => {
    if (fs.existsSync(userDataPath)) {
      fs.unlinkSync(userDataPath);
      console.log('Archivo de datos de usuario eliminado.');
    }   
  });
});