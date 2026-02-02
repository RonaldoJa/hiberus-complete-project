# 🏪 Hiberus - Sistema de Gestión de Pedidos y Pagos

MVP funcional de un sistema de gestión de pedidos con backend en PHP/Symfony y frontend en React.

## 📋 Descripción del Proyecto

Sistema que permite a clientes autenticados (simulados) interactuar con un catálogo de productos, crear pedidos y realizar un proceso de pago simulado.

### Casos de Uso Implementados

#### Productos (UC-P01, UC-P02)
- ✅ Listar productos con filtros, paginación y ordenamiento
- ✅ Crear productos (solo Admin simulado)

#### Pedidos (UC-O01, UC-O02, UC-O03)
- ✅ Crear pedido validando stock y calculando totales
- ✅ Ver detalle de pedido (con validación de pertenencia)
- ✅ Checkout con pago simulado


## 📁 Estructura del Proyecto

```
hiberus-test/
├── backend/                # API REST en Symfony
│   ├── src/
│   │   ├── Controller/    # Endpoints REST
│   │   ├── Entity/       # Modelos de datos
│   │   ├── Repository/   # Acceso a datos
│   │   └── Service/      # Lógica de negocio
│   ├── tests/            # Tests unitarios (PHPUnit)
│   ├── migrations/       # Migraciones de DB
│   └── README.md        # Documentación backend
│
├── frontend/             # Aplicación React
│   ├── src/
│   │   ├── components/  # Componentes React
│   │   ├── pages/       # Páginas/vistas
│   │   ├── services/    # Servicios API
│   │   └── context/     # Context API
│   └── README.md       # Documentación frontend
│
├── docker-compose.yml   # Orquestación de servicios
└── README.md           # Este archivo
```

## 🚀 Inicio Rápido

### Requisitos Previos

- Docker y Docker Compose instalados
- Puertos disponibles: 3000, 8000, 5432

### Instalación Completa (1 comando)

```bash
# Levantar todos los servicios
docker-compose up -d --build

# Esperar ~30 segundos para que se instalen dependencias

# Ejecutar migraciones del backend
docker exec -it hiberus_backend php bin/console doctrine:migrations:migrate --no-interaction
```

### Verificar que todo funciona

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **Base de datos**: localhost:5432

```bash
# Verificar backend
curl http://localhost:8000/api/products

# Verificar frontend
open http://localhost:3000
```

## 📚 Documentación Detallada

### Backend
Ver [backend/README.md](backend/README.md) para:
- Endpoints de la API
- Modelo de datos
- Ejecutar tests
- Colección Postman

### Frontend
Ver [frontend/README.md](frontend/README.md) para:
- Componentes y páginas
- Flujo de navegación
- Configuración de la aplicación

### Modelo de Datos
Ver [backend/DATA_MODEL.md](backend/DATA_MODEL.md) para:
- Diagrama entidad-relación
- Descripción de tablas
- Reglas de negocio

## 🧪 Tests

### Backend (Obligatorio - PHPUnit)

```bash
# Ejecutar todos los tests
docker exec -it hiberus_backend ./vendor/bin/phpunit

# Con coverage
docker exec -it hiberus_backend ./vendor/bin/phpunit --coverage-text
```

**Tests implementados:**
- ✅ ProductServiceTest (8 tests)
- ✅ OrderServiceTest (7 tests)
- ✅ ProductTest (3 tests)
- ✅ OrderTest (5 tests)

**Total: 23 tests unitarios**

## 🔌 Endpoints Principales

### Productos

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/products` | Listar productos con filtros |
| GET | `/api/products/{id}` | Obtener producto |
| POST | `/api/products` | Crear producto (Admin) |

### Pedidos

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/orders` | Crear pedido |
| GET | `/api/orders/{id}` | Ver detalle de pedido |
| POST | `/api/orders/{id}/checkout` | Procesar pago |

## 🔐 Autenticación Simulada

La aplicación usa una autenticación básica simulada:

### Frontend
- Login con `customerId` y rol (`ADMIN` o `CLIENT`)
- No requiere registro previo
- IDs predefinidos para testing:
  - Admin: `admin-001`
  - Cliente: `customer-123`

### Backend
- Headers HTTP para autenticación:
  - `X-Customer-Id`: ID del cliente
  - `X-User-Role`: Rol del usuario

## 📦 Colección Postman

Importar `backend/postman_collection.json` en Postman para probar la API.

Incluye:
- ✅ Listado y filtrado de productos
- ✅ Creación de productos (Admin)
- ✅ Creación de pedidos
- ✅ Consulta de pedidos
- ✅ Proceso de checkout

## 🛠️ Comandos Útiles

### Docker

```bash
# Levantar servicios
docker-compose up -d

# Ver logs
docker-compose logs -f

# Parar servicios
docker-compose down

# Reconstruir contenedores
docker-compose up -d --build

# Acceder a un contenedor
docker exec -it hiberus_backend bash
```

### Base de Datos

```bash
# Crear migraciones
docker exec -it hiberus_backend php bin/console doctrine:migrations:diff

# Ejecutar migraciones
docker exec -it hiberus_backend php bin/console doctrine:migrations:migrate

# Resetear base de datos
docker exec -it hiberus_backend php bin/console doctrine:database:drop --force
docker exec -it hiberus_backend php bin/console doctrine:database:create
docker exec -it hiberus_backend php bin/console doctrine:migrations:migrate --no-interaction
```

## Troubleshooting

### El backend no responde

```bash
# Ver logs del backend
docker logs hiberus_backend

# Reiniciar servicio
docker-compose restart backend
```

### Error de conexión a la base de datos

```bash
# Verificar que PostgreSQL esté corriendo
docker ps | grep postgres

# Ver logs de la base de datos
docker logs hiberus_db

# Recrear base de datos
docker-compose down -v
docker-compose up -d
```

### Frontend no se conecta al backend

Verificar la variable de entorno en `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:8000
```