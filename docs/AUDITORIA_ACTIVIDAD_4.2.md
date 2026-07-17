# Auditoría de Brechas — Actividad 4.2
## Sistema de Gestión de Cine UVM Backend 2026B

---

### Datos del Proyecto

| Campo              | Valor                                                                 |
|--------------------|-----------------------------------------------------------------------|
| Proyecto           | Sistema de Gestión de Cine UVM Backend 2026B                         |
| Repositorio        | https://github.com/mmorfe-engineer/backend-e1-cine-uvm-2026b         |
| Rama principal     | main                                                                  |
| Rama activa        | feature/e-actividad-4.1-nuevas-entidades                             |
| PR abierto         | https://github.com/mmorfe-engineer/backend-e1-cine-uvm-2026b/pull/1  |
| Tag actual         | v4.0-actividad4-entidades-nuevas                                      |
| Autor 1            | Martín Morfe Flores (mmorfe-engineer) — morfefloresm@uvm.edu.ve      |
| Autor 2            | Martín Alejandro Carballo (morfemartin) — morfecarballom@uvm.edu.ve  |
| Stack              | Node.js, Express.js, MySQL, EJS, JWT, bcrypt                         |
| Fecha de auditoría | 2026-07-17                                                            |

---

## a) Controladores con sintaxis de clase ES6

**Criterio evaluado:** Todos los controladores deben usar `class NombreController { ... }` con métodos estáticos.

| Archivo                        | Declara clase ES6 | Métodos estáticos | Cumple |
|--------------------------------|:-----------------:|:-----------------:|:------:|
| controllers/AuthController.js  | ✅ `class AuthController`         | ✅ | ✅ CUMPLE |
| controllers/EmployeeController.js | ✅ `class EmployeeController`  | ✅ | ✅ CUMPLE |
| controllers/FunctionController.js | ✅ `class FunctionController`  | ✅ | ✅ CUMPLE |
| controllers/MovieController.js | ✅ `class MovieController`        | ✅ | ✅ CUMPLE |
| controllers/ProductController.js | ✅ `class ProductController`    | ✅ | ✅ CUMPLE |
| controllers/ProductOrderController.js | ✅ `class ProductOrderController` | ✅ | ✅ CUMPLE |
| controllers/ReservationController.js | ✅ `class ReservationController` | ✅ | ✅ CUMPLE |
| controllers/RoomController.js  | ✅ `class RoomController`         | ✅ | ✅ CUMPLE |
| controllers/TicketController.js | ✅ `class TicketController`      | ✅ | ✅ CUMPLE |

**Conclusión:** Los 9 controladores cumplen la sintaxis de clase ES6. No hay refactorizaciones pendientes en este criterio.

---

## b) Separación de Intereses

**Criterio evaluado:** Rutas solo enrutan (sin lógica de negocio), controladores solo manejan request/response, modelos solo ejecutan queries.

### Violaciones encontradas

#### VIOLACIÓN 1 — `controllers/RoomController.js` líneas 20, 28 y 36
**Descripción:** El controlador inspecciona directamente el header HTTP crudo en lugar de usar la API de Express para negociación de contenido.

```js
// Línea 20 — INCORRECTO
if (req.headers['content-type']?.includes('application/json'))

// Línea 28 — INCORRECTO
if (req.headers['content-type']?.includes('application/json'))

// Línea 36 — INCORRECTO
if (req.headers.accept?.includes('application/json'))
```

**Por qué es una violación:** `content-type` describe el formato del cuerpo que el *cliente envía*, no lo que el cliente espera recibir. Usar `content-type` para decidir el formato de respuesta acopla incorrectamente la presentación con el transporte. El resto del sistema (AuthController, ProductController, EmployeeController, ReservationController) usa consistentemente `req.accepts('html')`, que evalúa el header `Accept` del cliente —la forma correcta de content negotiation en Express.

**Impacto:** Un cliente que envía un POST con `Content-Type: application/json` pero tiene `Accept: text/html` (por ejemplo, una petición AJAX de formulario) recibe JSON en lugar de ser redirigido, rompiendo el flujo de vistas EJS.

**Corrección:** Reemplazar con `!req.accepts('html')` en los tres puntos, igualando el patrón de todos los demás controladores.

#### Observación (no violación, solo inconsistencia menor)
- `ReservationController.create()` (línea 54): Llama a `User.findById()` desde el modelo `User` para enriquecer los datos de la reservación. Esto es aceptable en la capa de controlador (los controladores pueden usar múltiples modelos), y el patrón es intencional para capturar datos del usuario autenticado.

### Rutas — sin violaciones
Todos los archivos de `routes/` cumplen el principio: solo registran endpoints con sus middlewares y delegan al controlador correspondiente. No contienen lógica de negocio.

### Modelos — sin violaciones
Todos los archivos de `models/` ejecutan únicamente queries SQL y transforman datos. No contienen lógica de presentación ni de enrutamiento.

---

## c) CRUD completo de `product_orders` con vistas EJS

**Criterio evaluado:** La entidad `product_orders` debe tener CRUD con vistas EJS análogas a `products` y `employees`.

### Comparativa con entidades de referencia

| Elemento                          | products | employees | product_orders |
|-----------------------------------|:--------:|:---------:|:--------------:|
| API GET / (listar)                | ✅        | ✅         | ✅              |
| API GET /:id (por ID)             | ✅        | ✅         | ✅              |
| API POST / (crear)                | ✅        | ✅         | ✅              |
| API PUT /:id (actualizar)         | ✅        | ✅         | ⬜ N/A (diseño) |
| API DELETE /:id (eliminar)        | ✅        | ✅         | ✅              |
| Ruta GET /view (lista EJS)        | ✅        | ✅         | ❌ FALTA        |
| Ruta GET /view/new (form EJS)     | ✅        | ✅         | ❌ FALTA        |
| Ruta GET /view/:id/edit (form EJS)| ✅        | ✅         | ⬜ N/A (diseño) |
| Vista views/x/list.ejs            | ✅        | ✅         | ❌ FALTA        |
| Vista views/x/new.ejs             | ✅        | ✅         | ❌ FALTA        |
| Vista views/x/edit.ejs            | ✅        | ✅         | ⬜ N/A (diseño) |
| Método viewList en controller     | ✅        | ✅         | ❌ FALTA        |
| Método viewNew en controller      | ✅        | ✅         | ❌ FALTA        |

**Nota sobre "N/A (diseño)":** Las órdenes de dulcería no tienen update en el modelo (`ProductOrder` no implementa `update()`), lo cual es correcto por diseño —una orden inmutable con relaciones FK bajo `ON DELETE RESTRICT`. La ausencia de `/edit` es coherente con el modelo de dominio.

**Brechas a corregir:**
1. Crear `views/product-orders/list.ejs`
2. Crear `views/product-orders/new.ejs`
3. Agregar `ProductOrderController.viewList()` y `viewNew()`
4. Agregar rutas `GET /product-orders/view` y `GET /product-orders/view/new`

---

## d) Pruebas para `product_orders`

**Criterio evaluado:** Existencia de pruebas 09-12 (nunca renumerando las 8 ya ejecutadas).

| # | Prueba                                       | Existe |
|---|----------------------------------------------|:------:|
| 09 | Admin crea orden de producto                | ❌ FALTA |
| 10 | Viewer lista sus propias órdenes            | ❌ FALTA |
| 11 | Admin/Staff lista todas las órdenes         | ❌ FALTA |
| 12 | Viewer intenta eliminar orden sin permiso   | ❌ FALTA |

Las pruebas 09-12 deben crearse en un nuevo script `scripts/test-e-actividad-4.2.sh` sin modificar el script existente `scripts/test-e-actividad-4.1.sh` (que contiene las pruebas 01-08).

---

## e) Documentación de las 3 funciones más complejas

**Criterio evaluado:** Las 3 funciones más complejas del sistema deben tener JSDoc.

| Función                        | Archivo                          | JSDoc actual     | Requiere acción |
|-------------------------------|----------------------------------|------------------|:---------------:|
| `ProductOrder.create()`       | `models/ProductOrder.js:6`       | ❌ Sin JSDoc      | ✅ SÍ            |
| `checkPermission()`           | `middlewares/roles.js:163`       | ⚠️ Mínimo (2 líneas) | ✅ SÍ          |
| `Product.delete()` (soft)     | `models/Product.js:45`           | ❌ Sin JSDoc      | ✅ SÍ            |

### Por qué son las 3 más complejas

**1. `ProductOrder.create()` (`models/ProductOrder.js:6`)**
Es la única función del sistema que ejecuta lógica de negocio dentro del modelo: consulta el precio del producto en la base de datos y calcula el `subtotal` en el servidor (`parseFloat(product.price) * parseInt(quantity, 10)`). Esto previene que el cliente manipule el precio. El cálculo en servidor es una decisión arquitectónica crítica sin documentar.

**2. `checkPermission()` (`middlewares/roles.js:163`)**
Implementa una matriz de permisos multidimensional `{recurso: {accion: [roles]}}` con cuatro casos de retorno posibles (usuario sin autenticar → 401, recurso no definido → 403, acción no definida → 403, rol no permitido → 403). Es el guardián central de toda la autorización del sistema y su comportamiento ante casos borde no está completamente documentado.

**3. `Product.delete()` (`models/Product.js:45`)**
Implementa el patrón de *soft-delete* (`UPDATE SET is_active = 0`) en lugar de `DELETE`. Esta decisión está directamente relacionada con la restricción `ON DELETE RESTRICT` que `product_orders` tiene sobre `products` en el esquema: si se permitiera un DELETE físico de productos con órdenes asociadas, la FK rechazaría la operación con error de integridad. El soft-delete es la solución correcta pero no está documentada en el código.

---

## Resumen de Brechas y Acciones

| # | Criterio                 | Estado       | Acción requerida                                    |
|---|--------------------------|:------------:|-----------------------------------------------------|
| a | Sintaxis ES6 en controllers | ✅ CUMPLE  | Ninguna                                             |
| b | Separación de intereses  | ⚠️ 1 violación | Corregir `RoomController.js` líneas 20, 28, 36     |
| c | CRUD/vistas product_orders | ❌ INCOMPLETO | Crear vistas, métodos de vista y rutas EJS         |
| d | Pruebas 09-12            | ❌ NO EXISTEN | Crear `scripts/test-e-actividad-4.2.sh`            |
| e | Documentación JSDoc      | ❌ INCOMPLETO | Agregar JSDoc en 3 funciones identificadas          |

**Orden de ejecución:**
1. JSDoc en las 3 funciones complejas (sin riesgo de regresión)
2. Script de pruebas 09-12 (validación independiente)
3. Corrección de `RoomController.js` (refactor puntual)
4. Vistas, métodos y rutas de `product_orders` (feature nueva)
