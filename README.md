# 🧑‍💻 CRUD de Usuarios – Node.js + MySQL + Frontend

Este proyecto es una aplicación web sencilla que permite realizar un **CRUD (Crear, Leer, Actualizar y Eliminar)** de usuarios, utilizando **Node.js** en el backend, **MySQL** como base de datos y una interfaz web desarrollada con **HTML, CSS y JavaScript** puro.

Su propósito es servir como ejemplo educativo o base para proyectos más complejos de gestión de datos con conexión a bases de datos relacionales.

---

## 🚀 Tecnologías utilizadas

- **Backend:** Node.js, Express.js, MySQL2  
- **Frontend:** HTML5, CSS3, JavaScript  
- **Base de datos:** MySQL  
- **Configuración:** dotenv para manejo de variables de entorno  
- **Control de versiones:** Git + GitHub  

---

## 📂 Estructura del proyecto

```
crud-base/
├── Backend/
│   ├── db.js
│   ├── server.js
│   ├── routes/
│   │   └── usuarios.js
│   ├── database.sql
│   ├── .env.example
│
├── Frontend/
│   ├── index.html
│   ├── script.js
│   └── styles.css
│
├── package.json
└── README.md
```

---

## 🧾 Descripción general

La aplicación se conecta a una base de datos MySQL que contiene una tabla `usuarios` con los campos:

| Campo | Tipo | Descripción |
|-------|------|--------------|
| id | INT (PK, AI) | Identificador único |
| nombre | VARCHAR(100) | Nombre del usuario |
| correo | VARCHAR(100) | Correo electrónico |
| telefono | VARCHAR(20) | Teléfono de contacto |

Desde la interfaz web, el usuario puede:
- **Agregar nuevos usuarios**
- **Visualizar la lista de usuarios registrados**
- **Editar la información existente**
- **Eliminar usuarios**

---

## ⚙️ Instalación y configuración

Sigue los pasos a continuación para clonar y ejecutar el proyecto en tu entorno local:

### 1️⃣ Clonar el repositorio

```bash
git clone https://github.com/LuisLaiton/crud-base.git
cd crud-base
```

---

### 2️⃣ Configurar la base de datos MySQL

1. Abre tu terminal de MySQL o phpMyAdmin.  
2. Crea la base de datos y su estructura importando el archivo SQL incluido:

```bash
mysql -u root -p < backend/database.sql
```

Esto creará la base de datos `crud_db` con la tabla `usuarios`.

---

### 3️⃣ Configurar variables de entorno

1. Dentro de la carpeta `backend`, crea un archivo llamado `.env` basado en el archivo `.env.example`:

```bash
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_contraseña
DB_NAME=crud_db
```

---

### 4️⃣ Instalar dependencias del backend

En la raíz del proyecto, ejecuta:

```bash
npm install
```

Esto instalará las dependencias definidas en `package.json` (`express`, `mysql2`, `cors`, `dotenv`).

---

### 5️⃣ Iniciar el servidor backend

Ejecuta:

```bash
node backend/server.js
```

Verás en la consola:

```
Conectado a la base de datos: crud_db
Servidor corriendo en http://localhost:3000
```

---

### 6️⃣ Ejecutar el frontend

Abre el archivo `frontend/index.html` directamente en tu navegador.  
La interfaz te permitirá realizar operaciones CRUD conectadas al backend.