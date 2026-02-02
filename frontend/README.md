# Hiberus - Order Management Frontend

Aplicación React con TypeScript para el sistema de gestión de pedidos.

## Tecnologías

- **React 18**
- **TypeScript**
- **React Router DOM** para navegación
- **Axios** para peticiones HTTP
- **Context API** para gestión de estado

## Requisitos

- Node.js 18+
- npm o yarn

## Instalación con Docker (Recomendado)

La aplicación se ejecuta automáticamente con `docker-compose up` desde la raíz del proyecto.

## Instalación Local

```bash
cd frontend

# Instalar dependencias
npm install

# Iniciar en modo desarrollo
npm start
```

La aplicación estará disponible en: http://localhost:3000

## 📁 Estructura del Proyecto

```
frontend/
├── public/
│   └── index.html           # HTML principal
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── Header.tsx       # Barra de navegación
│   │   ├── ProductCard.tsx  # Tarjeta de producto
│   │   └── ProtectedRoute.tsx # Rutas protegidas
│   │
│   ├── context/             # Context API
│   │   ├── AuthContext.tsx  # Autenticación
│   │   └── CartContext.tsx  # Carrito de compras
│   │
│   ├── pages/               # Páginas principales
│   │   ├── LoginPage.tsx    # Inicio de sesión
│   │   ├── CatalogPage.tsx  # Catálogo de productos
│   │   ├── CartPage.tsx     # Carrito de compras
│   │   ├── OrderDetailPage.tsx # Detalle de pedido
│   │   └── AdminProductPage.tsx # Crear producto (Admin)
│   │
│   ├── services/            # Servicios de API
│   │   └── api.ts           # Cliente Axios
│   │
│   ├── types/               # Definiciones TypeScript
│   │   └── index.ts         # Tipos e interfaces
│   │
│   ├── App.tsx              # Componente principal
│   ├── index.tsx            # Punto de entrada
│   └── index.css            # Estilos globales
│
├── package.json
├── tsconfig.json
└── .env
```

## Flujo de Autenticación

La aplicación usa un sistema de autenticación simulado:

1. **Login** - Ingresa un ID de cliente y selecciona rol (CLIENT o ADMIN)
2. Los datos se guardan en `localStorage`
3. Las rutas protegidas validan la autenticación
4. Los headers HTTP se agregan automáticamente a cada petición

### IDs Sugeridos:
- **Cliente**: `customer-123`
- **Admin**: `admin-001`

## Funcionalidades

### Para Clientes (CLIENT)

#### 1. Catálogo de Productos
- Ver listado de productos con paginación
- Buscar productos por nombre o descripción
- Agregar productos al carrito
- Control de cantidad (respeta stock disponible)

#### 2. Carrito de Compras
- Ver productos agregados
- Modificar cantidades
- Eliminar productos
- Ver total del pedido
- Crear pedido

#### 3. Detalle de Pedido
- Ver información completa del pedido
- Ver items y precios
- Estado del pedido (pending, paid, cancelled)
- Proceso de checkout (solo para pedidos pendientes)

#### 4. Checkout
- Formulario de pago simulado
- Validación de datos de tarjeta
- Procesamiento de pago
- Actualización de estado a "paid"

### Para Administradores (ADMIN)

#### Crear Productos
- Formulario completo de creación
- Validaciones en tiempo real
- Redirección automática al catálogo

## Componentes Principales

### Header
Barra de navegación con:
- Logo y navegación
- Indicador de items en carrito
- Información de usuario
- Botón de logout

### ProductCard
Tarjeta de producto con:
- Información del producto
- Indicador de stock
- Control de cantidad
- Botón agregar al carrito

### ProtectedRoute
HOC para proteger rutas:
- Valida autenticación
- Valida rol (para rutas admin)
- Redirecciona si no autorizado

## 🔌 Integración con API

### Configuración

La URL de la API se configura en `.env`:

```env
REACT_APP_API_URL=http://localhost:8000
```

### Interceptor de Axios

El cliente Axios incluye un interceptor que agrega automáticamente los headers de autenticación:

```typescript
api.interceptors.request.use((config) => {
  const user = localStorage.getItem('user');
  if (user) {
    const { customerId, role } = JSON.parse(user);
    config.headers['X-Customer-Id'] = customerId;
    config.headers['X-User-Role'] = role;
  }
  return config;
});
```

## Rutas de la Aplicación

| Ruta | Componente | Protección | Descripción |
|------|------------|------------|-------------|
| `/login` | LoginPage | Pública | Inicio de sesión |
| `/` | CatalogPage | Autenticado | Catálogo de productos |
| `/cart` | CartPage | Autenticado | Carrito de compras |
| `/orders/:id` | OrderDetailPage | Autenticado | Detalle de pedido |
| `/admin/products` | AdminProductPage | Admin | Crear producto |

## Scripts Disponibles

```bash
# Desarrollo
npm start

# Build para producción
npm run build

# Tests
npm test

# Eject (no recomendado)
npm run eject
```


## Manejo de Errores

La aplicación maneja errores de:
- Peticiones HTTP fallidas
- Validaciones de formularios
- Stock insuficiente
- Pagos rechazados
- Rutas no autorizadas

## Variables de Entorno

| Variable | Valor por Defecto | Descripción |
|----------|-------------------|-------------|
| `REACT_APP_API_URL` | `http://localhost:8000` | URL del backend |
