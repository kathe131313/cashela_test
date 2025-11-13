# 🧪 Cashela Playwright Tests

Este proyecto automatiza el flujo completo de **registro, login y validación** en la web [Practice Expand Testing](https://practice.expandtesting.com), utilizando **Playwright** y **JavaScript** bajo el patrón **Page Object Model (POM)**.

---

## 🚀 Características principales

- Automatización con **Playwright** (UI Testing E2E)
- Generación **dinámica** de usuarios únicos en cada ejecución
- Creación y lectura de un archivo `userData.json` para guardar credenciales temporales
- Validación de mensajes y redirecciones
- Eliminación automática del archivo de datos al finalizar
- **Diagrama de flujo visual** con Mermaid
- Estructura modular y profesional de carpetas

---

## 📂 Estructura del proyecto
<img width="364" height="573" alt="image" src="https://github.com/user-attachments/assets/2fc50f45-08cf-4b8d-833c-191a372f5bca" />

Cashela/
│
├── pages/ # Clases POM (LoginPage, RegisterPage, DemosPage, etc.)
│ ├── loginPage.js
│ ├── registerPage.js
│ └── demosPage.js
│
├── tests/ # Archivos de pruebas
│ ├── registerLogin.spec.js
│ ├── demos.spec.js
│ └── loginLogout.spec.js
│
├── data/ # Datos temporales o de prueba
│ └── userData.json
│
├── registro_login_flow.md # Diagrama Mermaid del flujo de registro/login
│
├── playwright.config.js # Configuración de Playwright
├── .gitignore
└── README.md


---

## 🧠 Flujo de prueba

El test **registra un nuevo usuario**, **almacena sus credenciales** y luego **las reutiliza** para validar el login.

Pasos automáticos:

1. Acceder a la página de registro.  
2. Generar dinámicamente un nombre de usuario (`user${Date.now()}`).  
3. Completar registro y validar el mensaje de éxito.  
4. Guardar `username` y `password` en un archivo JSON.  
5. Acceder a la página de login.  
6. Leer datos del JSON y realizar el login.  
7. Verificar mensaje “✅ You logged into a secure area!”.  
8. Validar redirección a `/secure`.  
9. Eliminar el archivo JSON al finalizar.

---

## 🧭 Diagrama de flujo (Mermaid)

El flujo se encuentra en el archivo [`registro_login_flow.md`](./registro_login_flow.md)

Para visualizarlo:

1. Abrí VS Code  
2. Instalá la extensión **Markdown Preview Mermaid Support**  
3. Presioná `Ctrl + Shift + V`  
4. Verás el diagrama renderizado con flechas y colores

---

## ⚙️ Instalación

```bash
# Clonar el repositorio
git clone https://github.com/<tu-usuario>/Cashela_test.git
cd Cashela_test

# Instalar dependencias
npm install

# Instalar Playwright browsers
npx playwright install

# Instrucciones para ejecutar los test

Para ejecutar todos los tests
npx playwright test

Para ejecutar sólo un tests
npx playwright test tests/loginLogout headed
npx playwright test tests/demos headed
npx playwright test tests/register headed

Para ejecutar de modo Interactivo (UI)
npx palywright test --ui

Para ejecutar en todos los navegadores
npx playwright test --browser=all

Para ver reportes de resultados
npx playwright show-report