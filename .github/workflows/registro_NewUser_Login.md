```mermaid
flowchart TD
    A[Inicio] --> B[Acceder a registro<br>https://practice.expandtesting.com/register]
    B --> C[Generar dinámicamente un nombre de usuario único]
    C --> D[Ingresar contraseña<br>PassCashela6.2026]
    D --> E[Completar el registro]
    E --> F{¿Mensaje de éxito visible?}
    F -->|Sí| G[Crear archivo JSON<br>userData.json<br>con username y password generados]
    F -->|No| Z[Registrar error y finalizar proceso]
    G --> H[Acceder a la página de login<br>https://practice.expandtesting.com/login]
    H --> I[Leer datos del archivo JSON]
    I --> J[Realizar login con el usuario registrado]
    J --> K{Login exitoso}
    K -->|Sí| L[Verificar mensaje<br>You logged into a secure area]
    L --> M[Validar que la URL redirija a /secure]
    M --> N[Eliminar archivo userData.json]
    N --> O[Mostrar mensaje de prueba completada con exito]
    K -->|No| P[Registrar error de login<br>en reporte o consola]
    O --> Q[Fin]
```