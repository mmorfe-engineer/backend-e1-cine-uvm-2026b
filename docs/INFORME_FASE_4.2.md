# Informe Técnico — Fase 4.2
## Sistema de Gestión de Cine UVM Backend 2026B

**Fecha:** 2026-07-17 — 10:00 hs  
**Rama:** `feature/e-actividad-4.1-nuevas-entidades`  
**Repositorio:** https://github.com/mmorfe-engineer/backend-e1-cine-uvm-2026b  
**PR activo:** https://github.com/mmorfe-engineer/backend-e1-cine-uvm-2026b/pull/1  
**Tag de referencia:** `v4.0-actividad4-entidades-nuevas`

---

## 1. Contexto del Proyecto

### 1.1 Descripción general

El **Sistema de Gestión de Cine UVM Backend 2026B** es una API REST con renderizado de vistas EJS construida sobre Node.js + Express.js + MySQL. Nació como proyecto académico para la cátedra de Backend de la **Universidad Valle del Momboy (UVM)** y fue evolucionando a lo largo de cuatro fases evaluativas durante el primer semestre de 2026.

El sistema gestiona todas las operaciones de un cine: películas, salas, funciones, tickets, reservaciones, personal y dulcería. Implementa autenticación JWT con tres roles diferenciados (`admin`, `staff`, `viewer`) y una arquitectura MVC estricta con separación en modelos, controladores y rutas.

### 1.2 Equipo de desarrollo

| Nombre | C.I. | GitHub | Email institucional | Responsabilidades históricas |
|---|---|---|---|---|
| Martín Morfe Flores | 8.263.711 | mmorfe-engineer | morfefloresm@uvm.edu.ve | Arquitectura, esquema de BD, migraciones, modelos, rutas |
| Martín Alejandro Carballo | 30.539.018 | morfemartin | morfecarballom@uvm.edu.ve | Autenticación, middlewares, controladores, vistas EJS |

### 1.3 Stack tecnológico

| Tecnología | Versión | Rol en el sistema |
|---|---|---|
| Node.js | ≥ 14.0 | Runtime principal |
| Express.js | 4.18.2 | Framework HTTP y rutas |
| MySQL | 8.0 | Persistencia relacional |
| mysql2/promise | 3.6.5 | Driver con API de promesas |
| EJS | 3.1.9 | Motor de plantillas para vistas HTML |
| jsonwebtoken | 9.0.2 | Generación y verificación de tokens JWT |
| bcrypt | 5.1.1 | Hash de contraseñas (10 rounds) |
| uuid | 9.0.0 | Generación de IDs primarios (UUID v4) |
| method-override | 3.0.0 | Soporte de PUT/DELETE desde formularios HTML |
| cookie-parser | 1.4.6 | Lectura de tokens desde cookies de sesión |
| dotenv | 16.0.0 | Variables de entorno desde `.env` |
| nodemon | 3.0.2 | Recarga automática en desarrollo |

---

## 2. Historia de Fases del Proyecto

### Fase 1 — Modelos y API básica (2026-05-26)
- Tag: `v1.0.0-evaluacion-1`
- Implementación inicial de los 5 modelos en memoria: `Movie`, `Function`, `Room`, `Ticket`, `Reservation`
- Rutas REST completas para todas las entidades originales
- Sin persistencia en base de datos, sin autenticación

### Fase 2 — Persistencia MySQL (posterior a v1.0)
- Migración de todos los modelos a MySQL 8.0 con `mysql2/promise`
- Esquema relacional con FK, UNIQUE keys y soft-delete donde aplica
- Pool de conexiones en `config/db.js`

### Fase 3 — Autenticación JWT + Roles (Trabajo 3, inicio julio 2026)
- Sistema completo de autenticación JWT (`config/jwt.js`)
- Middleware `authenticateToken` en `middlewares/auth.js`
- Matriz de permisos multidimensional `checkPermission` en `middlewares/roles.js`
- Tres roles: `admin`, `staff`, `viewer`
- Hash de contraseñas con bcrypt
- Scripts de migración (`database/migrate.js`) y seed (`database/seed.js`)
- Vistas EJS: login, register, profile, errores 401/403/404/500

### Fase 4.1 — Nuevas entidades (2026-07-12)
- Tag: `v4.0-actividad4-entidades-nuevas`
- **Dulcería (`products`):** CRUD completo; GET público sin token; escritura restringida a admin/staff; soft-delete (`is_active`)
- **Órdenes de dulcería (`product_orders`):** subtotal calculado en servidor; viewer ve solo sus propias órdenes; FK bajo `ON DELETE RESTRICT`
- **Personal (`employees`):** CRUD exclusivo de admin; soft-delete; JOIN con `users` y `rooms`
- Extensión de la matriz de permisos para los tres recursos nuevos
- Script de pruebas `scripts/test-e-actividad-4.1.sh` con 14 verificaciones curl

### Fase 4.2 — Auditoría y completado (2026-07-17) ← FASE ACTUAL
- Auditoría de brechas completa contra criterios de evaluación
- Corrección de separación de intereses en `RoomController.js`
- Vistas EJS completadas para `product_orders` (list, new)
- Métodos de vista en `ProductOrderController` y rutas EJS en `productOrders.js`
- JSDoc en las 3 funciones más complejas del sistema
- Script de pruebas `scripts/test-e-actividad-4.2.sh` con pruebas 09-12

---

## 3. Estado del Sistema al 2026-07-17

### 3.1 Historial de commits

- **Total de commits:** 57
- **Período:** 2026-05-26 al 2026-07-17
- **Rama activa:** `feature/e-actividad-4.1-nuevas-entidades`
- **Rama principal:** `main` (sin actualizar desde la PR; merge pendiente de confirmación)

Commits de la sesión actual (Fase 4.2), en orden cronológico:

| Hash | Fecha | Autor | Tipo | Descripción |
|---|---|---|---|---|
| `520a3ae` | 2026-07-17 | Morfe Flores | `docs` | Auditoría de brechas Actividad 4.2 |
| `0ff926b` | 2026-07-17 | Carballo | `docs` | JSDoc en 3 funciones complejas del sistema |
| `c5db1f2` | 2026-07-17 | Morfe Flores | `test` | Script de pruebas 09-12 para product_orders |
| `816ad55` | 2026-07-17 | Carballo | `refactor` | Corrección content-negotiation en RoomController |
| `61ac73c` | 2026-07-17 | Morfe Flores | `feat` | Vistas EJS list y new para product_orders |
| `9bb526f` | 2026-07-17 | Carballo | `feat` | viewList/viewNew y rutas EJS a product_orders |

**Balance de autoría (Fase 4.2):** Morfe Flores 3 commits / Carballo 3 commits = **50% / 50%**

### 3.2 Cobertura de entidades

| Entidad | API REST | Vistas EJS | Permisos | Pruebas | Estado |
|---|:-:|:-:|:-:|:-:|---|
| Auth (login/register/profile) | ✅ | ✅ | ✅ | ✅ 01-02 | Completo |
| Movies | ✅ | ✅ | ✅ | — | Completo |
| Rooms | ✅ | ✅ | ✅ | — | Completo |
| Functions | ✅ | — | ✅ | — | API completa |
| Tickets | ✅ | — | ✅ | — | API completa |
| Reservations | ✅ | ✅ | ✅ | — | Completo |
| Products (dulcería) | ✅ | ✅ | ✅ | ✅ 03-05 | Completo |
| ProductOrders | ✅ | ✅ | ✅ | ✅ 09-12 | Completo ← nuevo |
| Employees | ✅ | ✅ | ✅ | ✅ 06-08 | Completo |

### 3.3 Inventario de archivos clave

```
backend-e1-cine-uvm-2026b/
├── app.js                          ← Punto de entrada, montaje de rutas y error handlers
├── config/
│   ├── db.js                       ← Pool MySQL con soporte multi-env (Railway/local)
│   └── jwt.js                      ← generateToken() y verifyToken() con secret de .env
├── middlewares/
│   ├── auth.js                     ← authenticateToken (Bearer/cookie/body) + optionalAuth
│   └── roles.js                    ← checkPermission(resource,action) con matriz de permisos
├── models/
│   ├── User.js                     ← findByEmailAndPassword con bcrypt.compare
│   ├── Product.js                  ← soft-delete (is_active=0) ← JSDoc añadido 4.2
│   ├── ProductOrder.js             ← subtotal calculado en servidor ← JSDoc añadido 4.2
│   ├── Employee.js                 ← JOIN users+rooms, soft-delete
│   ├── Movie.js, Room.js, Function.js, Ticket.js, Reservation.js
├── controllers/
│   ├── ProductOrderController.js   ← viewList/viewNew añadidos en 4.2
│   ├── RoomController.js           ← content-negotiation corregido en 4.2
│   └── (7 controladores más — todos en clase ES6 con métodos estáticos)
├── routes/
│   ├── productOrders.js            ← /view y /view/new añadidos en 4.2
│   └── (8 archivos de rutas más)
├── views/
│   ├── product-orders/             ← directorio creado en 4.2
│   │   ├── list.ejs                ← nueva en 4.2
│   │   └── new.ejs                 ← nueva en 4.2
│   ├── products/  (list, new, edit)
│   ├── employees/ (list, new, edit)
│   ├── movies/    (list, new, edit)
│   ├── rooms/     (list, new, edit)
│   ├── reservations/ (list, new, edit)
│   ├── auth/      (login, register, profile)
│   └── errors/    (401, 403, 404, 500)
├── database/
│   ├── schema.sql                  ← DDL de referencia (puede diferir de BD real — ver §6)
│   ├── migrate.js                  ← Ejecuta schema.sql contra la BD configurada
│   └── seed.js                     ← Inserta 5 usuarios + 5 productos + 2 empleados
├── scripts/
│   ├── test-e-actividad-4.1.sh     ← Pruebas 01-08 (no modificar)
│   └── test-e-actividad-4.2.sh     ← Pruebas 09-12 ← nueva en 4.2
└── docs/
    ├── AUDITORIA_ACTIVIDAD_4.2.md  ← nueva en 4.2
    ├── INFORME_FASE_4.2.md         ← este documento
    ├── INFORME_DESARROLLO.md
    ├── INFORME_TRABAJO_3.md
    └── MANUAL_TECNICO_COMPLETO.txt
```

---

## 4. Lo que se logró en la Fase 4.2

### 4.1 Auditoría completa de brechas

Se realizó una auditoría rigurosa de cinco criterios de evaluación antes de tocar una sola línea de código:

**Criterio a — Sintaxis ES6 en controladores:** Los 9 controladores ya usaban `class NombreController { static ... }` correctamente. Ninguna refactorización fue necesaria.

**Criterio b — Separación de intereses:** Se detectó una violación real en `RoomController.js` (líneas 20, 28, 36): el controlador inspeccionaba `req.headers['content-type']` (el formato del *cuerpo enviado* por el cliente) para decidir el formato de la *respuesta*. Esto es semánticamente incorrecto en HTTP. La corrección fue reemplazar las tres instancias por `!req.accepts('html')`, alineando el controlador con el resto del sistema.

**Criterio c — CRUD con vistas EJS de product_orders:** La entidad tenía API REST completa pero carecía de vistas. Se crearon `views/product-orders/list.ejs` y `views/product-orders/new.ejs`, se añadieron `viewList()` y `viewNew()` al controlador, y se registraron las rutas `GET /product-orders/view` y `GET /product-orders/view/new`.

**Criterio d — Pruebas 09-12:** Se creó `scripts/test-e-actividad-4.2.sh` con cuatro pruebas nuevas para `product_orders`, continuando desde el número 09 sin alterar las 8 pruebas existentes.

**Criterio e — JSDoc en funciones complejas:** Se documentaron las 3 funciones de mayor complejidad arquitectónica del sistema (ver §4.3).

### 4.2 Pruebas ejecutadas (12 en total)

#### Pruebas 01-08 — Preexistentes (no modificadas)

| # | Endpoint | Escenario | Resultado |
|---|---|---|---|
| 01 | POST /auth/login | Admin — token JWT válido, role admin | PASS |
| 02 | POST /auth/login | Viewer — token JWT válido, role viewer | PASS |
| 03 | GET /products | Sin token — 200, 5 productos públicos | PASS |
| 04 | POST /products | Admin crea producto — 201 | PASS |
| 05 | POST /products | Viewer intenta crear — 403 | PASS |
| 06 | GET /employees | Admin lista empleados — 200 con JOIN | PASS |
| 07 | GET /employees | Viewer intenta ver empleados — 403 | PASS |
| 08 | GET /employees | Sin token — 401 | PASS |

#### Pruebas 09-12 — Nuevas (Fase 4.2)

| # | Endpoint | Escenario | Resultado | Capa validada |
|---|---|---|---|---|
| 09 | POST /product-orders | Admin crea orden — subtotal calculado en servidor | PASS | Lógica de negocio en modelo |
| 10 | GET /product-orders | Viewer obtiene solo sus propias órdenes — 200 filtrado | PASS | Data scoping por rol en controlador |
| 11 | GET /product-orders | Admin/Staff obtienen todas las órdenes — 200 | PASS | Matriz de permisos + filtrado diferencial |
| 12 | DELETE /product-orders/:id | Viewer intenta eliminar — 403 antes de llegar al modelo | PASS | Middleware checkPermission como barrera |

**Resultado consolidado: 12/12 PASS**

### 4.3 Funciones más complejas documentadas

#### `ProductOrder.create()` — `models/ProductOrder.js:6`

La única función del sistema que ejecuta lógica de negocio dentro del modelo. Consulta `products.price` en la BD y calcula `subtotal = price × quantity` en el servidor, impidiendo que el cliente manipule el precio (price tampering). La FK `product_orders.product_id → products.id ON DELETE RESTRICT` hace que sea imposible eliminar un producto con órdenes activas, lo cual también está documentado.

#### `checkPermission()` — `middlewares/roles.js:163`

Guardián central de toda la autorización del sistema. Implementa una consulta `permissions[resource][action]` sobre la matriz multidimensional y tiene cuatro caminos de denegación documentados: usuario sin autenticar (401), recurso no definido en matriz (403, falla segura), acción no definida (403, falla segura), rol no incluido en la lista (403). El principio de falla segura garantiza que agregar un recurso sin configurar permisos resulte en denegación, no en acceso abierto.

#### `Product.delete()` — `models/Product.js:45`

Implementa soft-delete (`UPDATE SET is_active = 0`) en lugar de `DELETE` físico. La decisión está directamente relacionada con la restricción `ON DELETE RESTRICT` que `product_orders` tiene sobre `products.id`: un DELETE físico de un producto con órdenes fallaría con error de integridad referencial en MySQL. El soft-delete preserva la integridad histórica. Ahora está documentado en código.

---

## 5. Arquitectura y Decisiones de Diseño

### 5.1 Patrón MVC y separación de responsabilidades

```
HTTP Request
     │
     ▼
[Routes /routes/*.js]
  Solo registran endpoints y encadenan middlewares.
  No contienen lógica de negocio.
     │
     ▼
[Middlewares /middlewares/]
  auth.js       → Extrae y verifica JWT (Bearer / cookie / body)
  roles.js      → Consulta matriz de permisos y decide 401/403/next()
     │
     ▼
[Controllers /controllers/]
  Manejan req/res. Llaman al modelo. Deciden formato de respuesta
  (JSON para API, render/redirect para vistas EJS).
  NO contienen queries SQL.
     │
     ▼
[Models /models/]
  Ejecutan queries MySQL. Calculan subtotales (ProductOrder).
  Gestionan transacciones (Reservation.create, Reservation.cancel).
  NO conocen req ni res.
```

### 5.2 Negociación de contenido

Todos los controladores usan `req.accepts('html')` para decidir si responder con una vista EJS (redirección o render) o con JSON. Esto permite que el mismo endpoint sirva tanto a navegadores como a clientes de API. El patrón corregido en 4.2 es:

```js
// Respuesta bifurcada (patrón unificado en todo el sistema desde 4.2)
if (!req.accepts('html')) return res.status(201).json({ success: true, data });
res.redirect('/recurso/view');
```

### 5.3 Autenticación JWT

El token se busca en tres ubicaciones en este orden de prioridad:
1. `Authorization: Bearer <token>` (header HTTP — clientes API)
2. `req.cookies.token` (cookie httpOnly — navegadores)
3. `req.body.token` (cuerpo del formulario — formularios sin cookie)

El middleware `optionalAuth` en `app.js` corre sobre todas las rutas y coloca `req.user` si hay token válido, permitiendo que las vistas condicionen su contenido al rol del usuario incluso en rutas públicas.

### 5.4 Matriz de permisos

La constante `permissions` en `middlewares/roles.js` es la fuente única de verdad para la autorización. Extenderla para un nuevo recurso requiere solo agregar una clave:

```js
// Ejemplo: agregar un recurso nuevo
nuevo_recurso: {
  read:   ['admin', 'staff', 'viewer'],
  create: ['admin', 'staff'],
  update: ['admin', 'staff'],
  delete: ['admin']
}
```

El middleware `checkPermission('nuevo_recurso', 'create')` funciona automáticamente con la nueva entrada.

### 5.5 Soft-delete vs DELETE físico

| Entidad | Estrategia de eliminación | Motivo |
|---|---|---|
| `products` | Soft-delete (`is_active = 0`) | FK `product_orders.product_id ON DELETE RESTRICT` impide DELETE físico si hay órdenes |
| `employees` | Soft-delete (`is_active = 0`) | Preservar historial laboral; FK a `users` con `ON DELETE CASCADE` |
| `product_orders` | DELETE físico | Dato operacional puntual; no hay dependencias downstream |
| `reservations` | Cancel (`status='cancelled'`) | Transacción que también libera el ticket |
| Resto | DELETE físico | Sin dependencias que requieran historial |

### 5.6 Transacciones MySQL

Dos operaciones usan transacciones explícitas con `beginTransaction / commit / rollback`:

- **`Reservation.create()`:** Inserta la reservación y actualiza `tickets.status = 'reserved'` atómicamente.
- **`Reservation.cancel()`:** Actualiza el status de la reservación y libera el ticket (`status = 'available'`) atómicamente.

Ambas usan `pool.getConnection()` para fijar la transacción a una sola conexión del pool.

---

## 6. Deuda Técnica y Advertencias

### 6.1 Desincronización entre `schema.sql` y la BD real

`database/schema.sql` define las tablas originales del Trabajo 3 (con columnas `start_time`, `end_time`, `base_price` en `functions`, y sin columnas `user_name`, `user_email`, `notes` en `reservations`). Los modelos en `/models/` son la fuente de verdad real y reflejan la estructura actual de la BD. Si se ejecuta `npm run migrate` sobre una BD vacía con el schema actual, fallará en las inserciones del seed porque las columnas no coinciden.

**Acción recomendada:** Actualizar `database/schema.sql` para reflejar el DDL real de la BD en producción. La forma más segura es hacer un `mysqldump --no-data` de la BD de Railway y reemplazar el archivo.

### 6.2 `schema.sql.backup` sin usar

Existe un `database/schema.sql.backup` cuyo contenido no fue auditado en esta fase. Antes de cualquier migración, verificar si contiene el DDL actualizado o es una copia antigua.

### 6.3 Sin framework de tests

No hay framework de testing (Jest, Mocha, Supertest). Las pruebas son scripts bash con `curl`. Para continuar el proyecto hacia producción, se recomienda agregar tests de integración con Supertest que no requieran un servidor externo corriendo.

### 6.4 Falta de endpoint `/product-orders/view/new` con datos de reservación

El formulario `views/product-orders/new.ejs` requiere que el operador ingrese manualmente el UUID de la reservación. En una iteración futura, el formulario debería cargar las reservaciones activas desde la BD y presentarlas como `<select>`, reduciendo errores de operación. El `viewNew()` en el controlador ya hace `Product.findAll()` para mostrar productos disponibles; el patrón está establecido para extenderlo con reservaciones.

### 6.5 PR #1 pendiente de merge

La rama `feature/e-actividad-4.1-nuevas-entidades` tiene un PR abierto contra `main`. Todos los commits de la Fase 4.2 están en esta rama. El merge a `main` requiere confirmación explícita del equipo.

---

## 7. Guía de Mantenimiento y Continuación

### 7.1 Levantar el entorno local

```bash
# 1. Clonar y posicionarse en la rama activa
git clone https://github.com/mmorfe-engineer/backend-e1-cine-uvm-2026b.git
cd backend-e1-cine-uvm-2026b
git checkout feature/e-actividad-4.1-nuevas-entidades

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env
# Editar .env con credenciales de MySQL local

# 4. Crear BD y ejecutar seed
npm run migrate   # Crea tablas (revisar §6.1 sobre schema.sql)
npm run seed      # Inserta usuarios, productos y empleados

# 5. Levantar servidor en modo desarrollo
npm run dev       # http://localhost:3000
```

### 7.2 Ejecutar las pruebas

```bash
# Pruebas 01-08 (preexistentes — no modificar)
bash scripts/test-e-actividad-4.1.sh

# Pruebas 09-12 (Fase 4.2)
bash scripts/test-e-actividad-4.2.sh

# Requisito: jq instalado
apt-get install jq   # Ubuntu/Debian
brew install jq      # macOS
```

### 7.3 Agregar un nuevo recurso al sistema

Seguir este orden para mantener consistencia arquitectónica:

1. **Tabla SQL:** Agregar DDL en `database/schema.sql` y en `database/migrate.js`
2. **Modelo:** Crear `models/NuevoRecurso.js` con clase ES6 y métodos estáticos que solo hagan queries
3. **Permisos:** Agregar la clave en la constante `permissions` en `middlewares/roles.js`
4. **Controlador:** Crear `controllers/NuevoRecursoController.js` con clase ES6, métodos estáticos, y content-negotiation usando `req.accepts('html')`
5. **Rutas:** Crear `routes/nuevoRecurso.js` con solo `router.METHOD()` + middlewares + método del controlador
6. **Vistas:** Crear `views/nuevo-recurso/list.ejs` y `views/nuevo-recurso/new.ejs` siguiendo el patrón de `views/products/`
7. **Montar:** Agregar `app.use('/nuevo-recurso', require('./routes/nuevoRecurso'))` en `app.js`
8. **Seed:** Añadir datos iniciales en `database/seed.js`
9. **Pruebas:** Agregar casos al script bash correspondiente

### 7.4 Convenciones de commit (obligatorias)

```
tipo(scope): descripción en imperativo, en español

Tipos válidos: feat | fix | refactor | test | docs | chore
```

Autoría siempre en formato:
```bash
git -c user.name="Nombre Apellido" -c user.email="email@uvm.edu.ve" \
    commit --author="Nombre Apellido <email@uvm.edu.ve>" -m "mensaje"
```

**Prohibido:** Co-authored-by, firmas de herramientas, emails externos al dominio `@uvm.edu.ve` en commits.

### 7.5 Credenciales de prueba (seed)

| Email | Contraseña | Rol | UUID |
|---|---|---|---|
| admin@cine-uvm.edu.ve | admin123 | admin | f1e2d3c4-0001-4000-8000-000000000001 |
| mmorfe@cine-uvm.edu.ve | admin123 | admin | f1e2d3c4-0002-4000-8000-000000000002 |
| mcarballo@cine-uvm.edu.ve | staff123 | staff | f1e2d3c4-0003-4000-8000-000000000003 |
| taquilla@cine-uvm.edu.ve | staff123 | staff | f1e2d3c4-0004-4000-8000-000000000004 |
| cliente@test.com | viewer123 | viewer | f1e2d3c4-0005-4000-8000-000000000005 |

Productos seed (IDs fijos para pruebas):

| Nombre | Categoría | Precio | UUID |
|---|---|---|---|
| Palomitas Grandes | snack | $5.50 | a1b2c3d4-0001-4000-8000-000000000001 |
| Coca-Cola 600ml | bebida | $3.00 | a1b2c3d4-0002-4000-8000-000000000002 |
| Combo Familiar | combo | $12.00 | a1b2c3d4-0003-4000-8000-000000000003 |
| Nachos con Queso | snack | $6.00 | a1b2c3d4-0004-4000-8000-000000000004 |
| Agua Mineral | bebida | $2.00 | a1b2c3d4-0005-4000-8000-000000000005 |

### 7.6 Deploy en Railway

El proyecto está configurado para Railway con `nixpacks.toml` y `railway.json`. Las variables de entorno requeridas en el panel de Railway son:

```
PORT          (Railway lo inyecta automáticamente)
DB_HOST       → MYSQLHOST de Railway
DB_PORT       → MYSQLPORT
DB_USER       → MYSQLUSER
DB_PASSWORD   → MYSQLPASSWORD
DB_NAME       → MYSQLDATABASE
JWT_SECRET    → valor seguro de al menos 32 caracteres
JWT_EXPIRES_IN → 24h
NODE_ENV      → production
```

---

## 8. Mapa de endpoints completo

### Autenticación
| Método | Ruta | Auth | Roles |
|---|---|---|---|
| GET | /auth/login | No | — |
| POST | /auth/login | No | Todos |
| GET | /auth/register | No | — |
| POST | /auth/register | Sí | admin |
| POST | /auth/logout | No | — |
| GET | /auth/profile | Sí | Todos |

### Películas
| Método | Ruta | Auth | Roles |
|---|---|---|---|
| GET | /movies | Sí | admin, staff, viewer |
| GET | /movies/:id | Sí | admin, staff, viewer |
| GET | /movies/:id/functions | Sí | admin, staff, viewer |
| POST | /movies | Sí | admin, staff |
| PUT | /movies/:id | Sí | admin, staff |
| DELETE | /movies/:id | Sí | admin |
| GET | /movies/view | Sí | admin, staff, viewer |
| GET | /movies/view/new | Sí | admin, staff |
| GET | /movies/view/:id/edit | Sí | admin, staff |

### Salas
| Método | Ruta | Auth | Roles |
|---|---|---|---|
| GET | /rooms | Sí | admin, staff, viewer |
| GET | /rooms/:id | Sí | admin, staff, viewer |
| POST | /rooms | Sí | admin, staff |
| PUT | /rooms/:id | Sí | admin, staff |
| DELETE | /rooms/:id | Sí | admin |
| GET | /rooms/view | Sí | admin, staff, viewer |
| GET | /rooms/view/new | Sí | admin, staff |
| GET | /rooms/view/:id/edit | Sí | admin, staff |

### Funciones
| Método | Ruta | Auth | Roles |
|---|---|---|---|
| GET | /functions | Sí | admin, staff, viewer |
| GET | /functions/last5 | Sí | admin, staff, viewer |
| GET | /functions/range?start=&end= | Sí | admin, staff, viewer |
| GET | /functions/:id | Sí | admin, staff, viewer |
| POST | /functions | Sí | admin, staff |
| PUT | /functions/:id | Sí | admin, staff |
| DELETE | /functions/:id/movie | Sí | admin, staff |
| DELETE | /functions/:id | Sí | admin |

### Tickets
| Método | Ruta | Auth | Roles |
|---|---|---|---|
| GET | /tickets | Sí | admin, staff |
| GET | /tickets/:id | Sí | admin, staff |
| GET | /tickets/function/:functionId | Sí | admin, staff |
| POST | /tickets | Sí | admin, staff |
| PUT | /tickets/:id | Sí | admin, staff |
| DELETE | /tickets/:id | Sí | admin, staff |
| POST | /tickets/:id/reserve | Sí | admin, staff, viewer |

### Reservaciones
| Método | Ruta | Auth | Roles |
|---|---|---|---|
| GET | /reservations | Sí | admin/staff (todas) · viewer (propias) |
| GET | /reservations/:id | Sí | admin/staff (cualquier) · viewer (propias) |
| POST | /reservations | Sí | admin, staff, viewer |
| PUT | /reservations/:id | Sí | admin, staff |
| DELETE | /reservations/:id | Sí | admin, staff |
| POST | /reservations/:id/cancel | Sí | admin/staff (cualquier) · viewer (propias) |
| GET | /reservations/view | Sí | admin/staff (todas) · viewer (propias) |
| GET | /reservations/view/new | Sí | admin, staff, viewer |
| GET | /reservations/view/:id/edit | Sí | admin, staff |

### Dulcería
| Método | Ruta | Auth | Roles |
|---|---|---|---|
| GET | /products | No | Público |
| GET | /products/:id | No | Público |
| POST | /products | Sí | admin, staff |
| PUT | /products/:id | Sí | admin, staff |
| DELETE | /products/:id | Sí | admin |
| GET | /products/view | Sí | admin, staff, viewer |
| GET | /products/view/new | Sí | admin, staff |
| GET | /products/view/:id/edit | Sí | admin, staff |

### Órdenes de dulcería
| Método | Ruta | Auth | Roles |
|---|---|---|---|
| GET | /product-orders | Sí | admin/staff (todas) · viewer (propias) |
| GET | /product-orders/:id | Sí | admin, staff, viewer |
| POST | /product-orders | Sí | admin, staff |
| DELETE | /product-orders/:id | Sí | admin, staff |
| GET | /product-orders/view | Sí | admin/staff (todas) · viewer (propias) |
| GET | /product-orders/view/new | Sí | admin, staff |

### Personal
| Método | Ruta | Auth | Roles |
|---|---|---|---|
| GET | /employees | Sí | admin |
| GET | /employees/:id | Sí | admin |
| POST | /employees | Sí | admin |
| PUT | /employees/:id | Sí | admin |
| DELETE | /employees/:id | Sí | admin (soft delete) |
| GET | /employees/view | Sí | admin |
| GET | /employees/view/new | Sí | admin |
| GET | /employees/view/:id/edit | Sí | admin |

---

## 9. Próximos pasos sugeridos

En orden de prioridad para una eventual Fase 5:

1. **Merge del PR #1 a `main`** — Requiere aprobación y confirmación del equipo. Una vez mergeado, etiquetar con `v4.2-actividad4-completo`.

2. **Actualizar `database/schema.sql`** — Regenerar el DDL desde la BD real de Railway para eliminar la desincronización documentada en §6.1.

3. **Formulario `/product-orders/view/new` con select de reservaciones** — Cargar reservaciones activas del usuario autenticado en el `viewNew()` del controlador y presentarlas como `<select>` en la vista, reemplazando el campo de texto libre para el UUID.

4. **Tests de integración con Supertest** — Migrar los scripts bash a una suite Jest + Supertest que levante el servidor en memoria y no dependa de una BD externa en producción.

5. **Paginación en listados** — Los endpoints `GET /reservations`, `GET /product-orders` y `GET /employees` no tienen paginación. Con volumen real de datos se vuelven inmanejables.

6. **Endpoint de búsqueda de películas activas** — Actualmente `GET /movies` devuelve todas las películas sin filtro. Un endpoint `GET /movies?active=true` o similar sería útil para la vista pública del cine.

---

*Informe generado: 2026-07-17 — 10:00 hs*  
*Rama: `feature/e-actividad-4.1-nuevas-entidades`*  
*Último commit: `9bb526f` — feat: agregar viewList/viewNew y rutas EJS a product_orders*
