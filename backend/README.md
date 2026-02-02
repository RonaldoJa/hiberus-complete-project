# Hiberus - Order Management API (Backend)

Sistema de gestión de pedidos y pagos desarrollado con PHP/Symfony 7 y PostgreSQL.

## Tecnologías Utilizadas

- **PHP 8.2+**
- **Symfony 7.0**
- **Doctrine ORM** con migraciones
- **PostgreSQL 15**
- **PHPUnit** para testing
- **Docker & Docker Compose**

## Requisitos Previos

- Docker y Docker Compose instalados
- O alternativamente: PHP 8.2+, Composer, PostgreSQL 15

## Instalación con Docker (Recomendado)

### 1. Clonar el repositorio y construir contenedores

```bash
# Desde la raíz del proyecto
docker-compose up -d --build
```

### 2. Instalar dependencias y ejecutar migraciones

```bash
# Entrar al contenedor del backend
docker exec -it hiberus_backend bash

# Instalar dependencias
composer install

# Ejecutar migraciones (crea tablas y seed de datos)
php bin/console doctrine:migrations:migrate --no-interaction
```

### 3. Verificar que todo funciona

La API estará disponible en: `http://localhost:8000`

```bash
# Probar endpoint de productos
curl http://localhost:8000/api/products
```

## Instalación Local (Sin Docker)

### 1. Instalar dependencias

```bash
cd backend
composer install
```

### 2. Configurar base de datos

Editar `.env` con tus credenciales de PostgreSQL:

```env
DATABASE_URL="postgresql://usuario:password@localhost:5432/hiberus_db?serverVersion=15&charset=utf8"
```

### 3. Crear base de datos y ejecutar migraciones

```bash
# Crear base de datos
php bin/console doctrine:database:create

# Ejecutar migraciones
php bin/console doctrine:migrations:migrate --no-interaction
```

### 4. Iniciar servidor

```bash
php -S localhost:8000 -t public
```

## 📚 Estructura del Proyecto

```
backend/
├── bin/                    # Scripts ejecutables (console)
├── config/                 # Configuración de Symfony
│   ├── packages/          # Configuración de bundles
│   ├── routes.yaml        # Definición de rutas
│   └── services.yaml      # Servicios e inyección de dependencias
├── migrations/            # Migraciones de base de datos
├── public/                # Punto de entrada público
│   └── index.php
├── src/
│   ├── Controller/        # Controladores REST
│   ├── Entity/           # Entidades de Doctrine
│   ├── Repository/       # Repositorios de datos
│   └── Service/          # Lógica de negocio
├── tests/                # Tests unitarios
│   ├── Entity/
│   └── Service/
├── composer.json         # Dependencias PHP
├── phpunit.xml          # Configuración PHPUnit
├── DATA_MODEL.md        # Documentación del modelo de datos
└── postman_collection.json  # Colección Postman
```

## API Endpoints

### Productos

#### Listar productos (con filtros y paginación)
```http
GET /api/products?search=laptop&page=1&limit=10&sort=name
```

**Query Parameters:**
- `search` (opcional): Buscar por nombre o descripción
- `page` (opcional, default: 1): Número de página
- `limit` (opcional, default: 10): Items por página
- `sort` (opcional, default: name): Campo de ordenamiento (name, price, createdAt)

**Respuesta:**
```json
{
  "data": [
    {
      "id": 1,
      "name": "Laptop HP Pavilion",
      "description": "Laptop HP...",
      "price": "899.99",
      "stock": 15,
      "createdAt": "2025-02-02 10:00:00"
    }
  ],
  "page": 1,
  "limit": 10,
  "total": 10,
  "pages": 1
}
```

#### Obtener producto por ID
```http
GET /api/products/{id}
```

#### Crear producto (Solo Admin)
```http
POST /api/products
Headers:
  X-User-Role: ADMIN
  Content-Type: application/json

Body:
{
  "name": "MacBook Pro 16\"",
  "description": "Laptop Apple...",
  "price": "2499.99",
  "stock": 5
}
```

### Pedidos

#### Crear pedido
```http
POST /api/orders
Headers:
  X-Customer-Id: customer-123
  Content-Type: application/json

Body:
{
  "items": [
    {
      "productId": 1,
      "quantity": 2
    },
    {
      "productId": 2,
      "quantity": 1
    }
  ]
}
```

**Respuesta:**
```json
{
  "id": 1,
  "customerId": "customer-123",
  "status": "pending",
  "total": "1999.97",
  "items": [
    {
      "id": 1,
      "product": {
        "id": 1,
        "name": "Laptop HP Pavilion"
      },
      "quantity": 2,
      "unitPrice": "899.99",
      "subtotal": "1799.98"
    }
  ],
  "createdAt": "2025-02-02 10:30:00"
}
```

#### Ver detalle de pedido
```http
GET /api/orders/{id}
Headers:
  X-Customer-Id: customer-123
```

#### Checkout (Procesar pago)
```http
POST /api/orders/{id}/checkout
Headers:
  X-Customer-Id: customer-123
  Content-Type: application/json

Body:
{
  "payment": {
    "cardNumber": "4111111111111111",
    "cardHolder": "John Doe",
    "expiryDate": "12/25",
    "cvv": "123"
  }
}
```

**Respuesta:**
```json
{
  "message": "Payment processed successfully",
  "order": {
    "id": 1,
    "status": "paid",
    "total": "1999.97",
    ...
  }
}
```

## Ejecutar Tests

### Con Docker

```bash
docker exec -it hiberus_backend bash
composer test
```

### Local

```bash
./vendor/bin/phpunit
```

### Ejecutar tests con coverage

```bash
./vendor/bin/phpunit --coverage-text
```

**Tests incluidos:**
- ✅ ProductServiceTest: Tests del servicio de productos
- ✅ OrderServiceTest: Tests del servicio de pedidos
- ✅ ProductTest: Tests de la entidad Product
- ✅ OrderTest: Tests de la entidad Order

## Colección Postman

Importar el archivo `postman_collection.json` en Postman para probar todos los endpoints.

La colección incluye:
- Listado de productos con filtros
- Creación de productos (Admin)
- Creación de pedidos
- Ver detalle de pedido
- Proceso de checkout

## 🗄️ Modelo de Datos

Ver documentación completa en [DATA_MODEL.md](DATA_MODEL.md)

### Entidades principales:
- **Product**: Productos del catálogo
- **Order**: Pedidos de clientes
- **OrderItem**: Items individuales de cada pedido

## Autenticación Simulada

La API utiliza headers HTTP para simular autenticación:

- **X-User-Role**: `ADMIN` para operaciones administrativas
- **X-Customer-Id**: ID del cliente para operaciones de pedidos

**Ejemplo:**
```bash
curl -H "X-User-Role: ADMIN" \
     -H "Content-Type: application/json" \
     -d '{"name":"Product","price":"99.99","stock":10}' \
     http://localhost:8000/api/products
```

## Troubleshooting

### Error: Connection refused to database

```bash
# Verificar que el contenedor de DB esté corriendo
docker ps

# Ver logs de la base de datos
docker logs hiberus_db
```

### Error: Vendor directory not found

```bash
# Instalar dependencias
docker exec -it hiberus_backend composer install
```

### Resetear base de datos

```bash
docker exec -it hiberus_backend bash
php bin/console doctrine:database:drop --force
php bin/console doctrine:database:create
php bin/console doctrine:migrations:migrate --no-interaction
```