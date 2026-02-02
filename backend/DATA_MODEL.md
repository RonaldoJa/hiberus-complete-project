# Modelo de Datos

## Diagrama Entidad-Relación

```
┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│    PRODUCTS     │         │   ORDER_ITEMS   │         │     ORDERS      │
├─────────────────┤         ├─────────────────┤         ├─────────────────┤
│ id (PK)         │◄────────│ product_id (FK) │         │ id (PK)         │
│ name            │         │ order_id (FK)   │────────►│ customer_id     │
│ description     │         │ quantity        │         │ status          │
│ price           │         │ unit_price      │         │ total           │
│ stock           │         │ id (PK)         │         │ created_at      │
│ created_at      │         └─────────────────┘         └─────────────────┘
└─────────────────┘
```

## Entidades

### Product (Producto)
Representa los productos disponibles en el catálogo.

**Campos:**
- `id` (integer, PK): Identificador único del producto
- `name` (string, 255): Nombre del producto (requerido)
- `description` (text, nullable): Descripción detallada del producto
- `price` (decimal 10,2): Precio unitario del producto (requerido, positivo)
- `stock` (integer): Cantidad disponible en inventario (requerido, >= 0)
- `created_at` (timestamp): Fecha de creación del producto

**Validaciones:**
- name: mínimo 3 caracteres, máximo 255
- price: debe ser positivo
- stock: debe ser mayor o igual a cero

**Relaciones:**
- Uno a muchos con OrderItem

### Order (Pedido)
Representa un pedido realizado por un cliente.

**Campos:**
- `id` (integer, PK): Identificador único del pedido
- `customer_id` (string, 100): Identificador del cliente (requerido)
- `status` (string, 20): Estado del pedido
  - `pending`: Pendiente de pago (por defecto)
  - `paid`: Pagado
  - `cancelled`: Cancelado
- `total` (decimal 10,2): Monto total del pedido
- `created_at` (timestamp): Fecha de creación del pedido

**Relaciones:**
- Uno a muchos con OrderItem

**Métodos importantes:**
- `calculateTotal()`: Calcula el total sumando todos los items
- `markAsPaid()`: Marca el pedido como pagado
- `isPending()`: Verifica si el pedido está pendiente

### OrderItem (Item de Pedido)
Representa cada producto dentro de un pedido.

**Campos:**
- `id` (integer, PK): Identificador único del item
- `order_id` (integer, FK): Referencia al pedido
- `product_id` (integer, FK): Referencia al producto
- `quantity` (integer): Cantidad de productos (requerido, positivo)
- `unit_price` (decimal 10,2): Precio unitario al momento de la compra

**Relaciones:**
- Muchos a uno con Order
- Muchos a uno con Product

**Nota:** El `unit_price` se captura al momento de crear el pedido para mantener un histórico del precio, independientemente de cambios futuros en el precio del producto.

## Índices

Para optimizar el rendimiento de las consultas, se crean los siguientes índices:

- `idx_orders_customer`: Índice en `orders.customer_id` para búsquedas por cliente
- `idx_order_items_order`: Índice en `order_items.order_id` para joins
- `idx_order_items_product`: Índice en `order_items.product_id` para joins

## Reglas de Negocio

1. **Control de Stock**: Al crear un pedido, se valida que haya stock suficiente y se decrementa automáticamente.

2. **Cálculo de Total**: El total del pedido se calcula automáticamente sumando (cantidad × precio_unitario) de cada item.

3. **Precio Histórico**: El precio se captura en OrderItem para mantener un registro histórico, independiente de cambios futuros en el precio del producto.

4. **Estados de Pedido**: 
   - Un pedido comienza en estado `pending`
   - Solo se puede hacer checkout de pedidos en estado `pending`
   - Una vez pagado, el estado cambia a `paid`

5. **Validación de Pertenencia**: Un cliente solo puede ver y hacer checkout de sus propios pedidos.
