# INSTRUCCIONES DE INSTALACIÓN
## Proyecto: Challenge Desarrollo App React

### 1. REQUISITOS PREVIOS

Instalar las siguientes herramientas:

- Node.js (versión utilizada durante el desarrollo: v26.15.1).
- npm.
- PostgreSQL.
- pgAdmin 4 (administración de la base de datos).
- Visual Studio Code (editor recomendado).

### 2. INSTALACIÓN DEL BACKEND

Abrir una terminal en la carpeta backend y ejecutar:

```bash
npm install
```

Para iniciar el servidor:

```bash
npm run dev
```

El backend se ejecuta en el puerto 3000.

### 3. INSTALACIÓN DEL FRONTEND

Abrir una segunda terminal en la carpeta frontend y ejecutar:

```bash
npm install
```

Para iniciar la aplicación:

```bash
npm run dev
```

Vite mostrará la dirección local para acceder a la página web, habitualmente:

http://localhost:5173

### 4. CONFIGURACIÓN DE VARIABLES DE ENTORNO

Backend (.env):

PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=challenge
DB_USER=postgres
DB_PASSWORD=[contraseña de PostgreSQL]

Frontend (.env):

VITE_API_URL=http://localhost:3000

Configurar las credenciales de acuerdo con el entorno donde se instale el proyecto.

### 5. BASE DE DATOS

- Instalar e iniciar PostgreSQL.
- Crear una base de datos llamada challenge.
- Crear la tabla posts con su estructura correspondiente.
- Configurar las credenciales de conexión en el archivo .env del backend.

### 6. EJECUCIÓN

Mantener dos terminales abiertas:

Terminal 1: Backend (npm run dev).

Terminal 2: Frontend (npm run dev).

Una vez iniciados ambos servicios, acceder a la dirección local proporcionada por Vite.

### 7. TECNOLOGÍAS UTILIZADAS

- React
- Vite
- JavaScript
- JSX
- CSS
- Node.js
- Express
- PostgreSQL
- npm
