# 🌿 HabitFlow - Gestión de Hábitos Saludables

Aplicación web completa para gestionar hábitos saludables, construida con **React** y **Node.js/Express**.

## ✨ Características

- 🔐 **Registro e inicio de sesión** con autenticación JWT
- ✅ **Crear, editar y eliminar hábitos** (CRUD completo)
- 📊 **Dashboard con estadísticas** en tiempo real
- 🔥 **Sistema de rachas** para mantener la motivación
- 🎨 **Diseño moderno** con tema oscuro y Bootstrap 5
- 📱 **Diseño responsive** adaptado a móviles y tablets
- 🏷️ **Categorías e iconos** personalizables para cada hábito

## 🛠️ Tecnologías

| Frontend | Backend |
|----------|---------|
| React 18 | Node.js |
| React Router v6 | Express |
| Bootstrap 5 | JWT (JSON Web Tokens) |
| React Bootstrap | bcryptjs |
| Axios | UUID |
| React Icons | JSON file DB |

## 📁 Estructura del Proyecto

```
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── HabitCard.js
│   │   ├── HabitModal.js
│   │   ├── Navbar.js
│   │   ├── ProtectedRoute.js
│   │   └── StatsCard.js
│   ├── pages/
│   │   ├── DashboardPage.js
│   │   ├── LoginPage.js
│   │   └── RegisterPage.js
│   ├── services/
│   │   ├── authService.js
│   │   └── habitService.js
│   ├── utils/
│   │   ├── AuthContext.js
│   │   └── helpers.js
│   ├── App.css
│   ├── App.js
│   └── index.js
├── db.json
├── server.js
├── package.json
└── README.md
```

## 🚀 Instalación y Uso

### 1. Instalar dependencias

```bash
npm install
```

### 2. Instalar dependencias del backend

```bash
npm install express cors bcryptjs jsonwebtoken uuid
```

### 3. Ejecutar ambos servidores

```bash
npm run dev
```

Esto iniciará:
- **Frontend** en `http://localhost:3000`
- **Backend** en `http://localhost:5000`

### Ejecutar por separado

```bash
# Solo frontend
npm start

# Solo backend
npm run server
```

## 📝 API Endpoints

### Autenticación
| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/api/auth/register` | Registrar nuevo usuario |
| POST | `/api/auth/login` | Iniciar sesión |

### Hábitos (requieren autenticación)
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/habits` | Obtener todos los hábitos |
| POST | `/api/habits` | Crear un hábito |
| PUT | `/api/habits/:id` | Actualizar un hábito |
| DELETE | `/api/habits/:id` | Eliminar un hábito |
| PATCH | `/api/habits/:id/toggle` | Marcar/desmarcar completado |

## 👤 Autor

Desarrollado como proyecto de gestión de hábitos saludables.
