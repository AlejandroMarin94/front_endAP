# 🎨 AdminPanel – Frontend

Frontend desarrollado en **JavaScript Vanilla** + **Vite**, encargado del sistema de login y del panel de gestión de usuarios para el AdminPanel.

---

## 📘 Contenidos

* Autores
* Descripción
* Instalación
* Dependencias
* Funcionalidades
* Estructura del proyecto
* Uso del proyecto
* Notas

---

## 🧑‍🤝‍🧑 Autores

Proyecto desarrollado por:

* **Alejandro Marín del Toro**
* **Sergio Martínez Padilla**

---

## 📄 Descripción

Este frontend permite iniciar sesión como **Usuario** o **Administrador** y acceder a diferentes vistas según el rol:

* **Usuario:** visualiza su información y estado de suscripción.
* **Administrador:** dispone de un panel completo donde puede listar, editar, crear y desactivar usuarios conectándose al backend mediante peticiones API.

---

## ⚙️ Instalación

### 1️⃣ Clonar el repositorio

```bash
git clone https://github.com/AlejandroMarin94/FRONTEND_ADMIN_PANEL.git
```

### 2️⃣ Entrar en el proyecto

```bash
cd FRONTEND_ADMIN_PANEL
```

### 3️⃣ Instalar dependencias

```bash
npm install
```

### 4️⃣ Ejecutar en modo desarrollo

```bash
npm run dev
```

### 5️⃣ Generar build para producción

```bash
npm run build
```

### 6️⃣ Previsualizar build

```bash
npm run preview
```

---

## 📦 Dependencias

Este proyecto **no utiliza dependencias externas**, solo:

* **vite** → Servidor de desarrollo, bundler y herramienta de build

---

## 🛠 Funcionalidades

### 🔐 Login con roles

* Inicio de sesión como **Usuario** o **Administrador**
* Validación mediante la API del backend
* Redirección automática a la vista correspondiente

### 👤 Vista Usuario

* Muestra datos de suscripción
* Permite ver información personal

### 🛡️ Vista Administrador

* Listado completo de usuarios
* Edición de información
* Creación de usuarios
* Desactivación de cuentas
* Actualización dinámica mediante fetch

### 🎨 Interfaz y lógica

* JavaScript modular (componentes + utils)
* Estilos propios con CSS
* Animaciones internas y funciones reutilizables

---

## 📂 Estructura del proyecto

```
/public

/src
 ├── components
 ├── css
 ├── utils
 └── main.js

index.html  
package.json  
```

---

## ▶️ Uso del proyecto

1. Ejecuta `npm run dev`
2. Abre la URL generada por Vite (por defecto: [http://localhost:5173/](http://localhost:5173/))
3. Accede al login
4. Según el rol elegido:

   * **Usuario** → Vista de suscripción
   * **Administrador** → Panel de gestión de usuarios
5. Interactúa con el backend para crear, editar o desactivar usuarios

---

## 📌 Notas

* Asegúrate de que el backend esté ejecutándose antes de usar el frontend.
* Actualiza las URLs de las peticiones dentro de tu módulo de fetch si el backend corre en otro puerto o dominio.
* Proyecto optimizado para ser simple, modular y escalable sin frameworks externos.

