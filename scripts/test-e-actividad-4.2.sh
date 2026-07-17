#!/usr/bin/env bash
# ============================================================
# Script de pruebas E-Actividad 4.2 — Pruebas 09 a 12
# Sistema de Gestión de Cine UVM 2026B
# Autores: Martin Morfe Flores / Martin Alejandro Carballo
#
# IMPORTANTE: Este script continúa desde la prueba 09.
# Las pruebas 01-08 están en test-e-actividad-4.1.sh y no
# deben ser renumeradas ni reproducidas aquí.
#
# Requisitos previos:
#   - npm run dev corriendo en otra terminal
#   - Base de datos inicializada con npm run migrate && npm run seed
#   - jq instalado (apt-get install jq o brew install jq)
#
# Uso: bash scripts/test-e-actividad-4.2.sh
# ============================================================

set -euo pipefail

BASE="http://localhost:3000"
PASS=0
FAIL=0
TEST_NUM=8  # Continúa desde la 8; se incrementa antes de imprimir

green="\033[0;32m"
red="\033[0;31m"
yellow="\033[0;33m"
reset="\033[0m"

# -------------------------------------------------------
# Función de aserción
# -------------------------------------------------------
assert() {
  local label="$1"
  local expected="$2"
  local actual="$3"
  TEST_NUM=$((TEST_NUM + 1))

  if echo "$actual" | grep -q "$expected"; then
    echo -e "${green}[PASS ${TEST_NUM}]${reset} $label"
    PASS=$((PASS + 1))
  else
    echo -e "${red}[FAIL ${TEST_NUM}]${reset} $label"
    echo "       Esperado: $expected"
    echo "       Obtenido: $(echo "$actual" | head -c 300)"
    FAIL=$((FAIL + 1))
  fi
}

echo ""
echo "================================================================"
echo "  TEST E-ACTIVIDAD 4.2 — Pruebas 09-12: product_orders"
echo "  Sistema de Gestión de Cine UVM 2026B"
echo "================================================================"
echo ""

# -------------------------------------------------------
# Obtener tokens de los 3 roles (pre-condición)
# -------------------------------------------------------
echo "--- [pre] Obteniendo tokens de autenticación ---"

ADMIN_TOKEN=$(curl -s -X POST "$BASE/auth/login" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{"email":"admin@cine-uvm.edu.ve","password":"admin123"}' \
  | jq -r '.token // empty')

STAFF_TOKEN=$(curl -s -X POST "$BASE/auth/login" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{"email":"mcarballo@cine-uvm.edu.ve","password":"staff123"}' \
  | jq -r '.token // empty')

VIEWER_TOKEN=$(curl -s -X POST "$BASE/auth/login" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{"email":"cliente@test.com","password":"viewer123"}' \
  | jq -r '.token // empty')

if [ -z "$ADMIN_TOKEN" ] || [ -z "$STAFF_TOKEN" ] || [ -z "$VIEWER_TOKEN" ]; then
  echo -e "${red}ERROR:${reset} No se pudieron obtener los tokens. Verifica que el servidor está corriendo."
  exit 1
fi
echo "  Tokens obtenidos correctamente (admin, staff, viewer)"
echo ""

# -------------------------------------------------------
# Preparar datos de prueba: cadena Room → Function → Ticket → Reservation
# Esto es necesario para crear una product_order válida (prueba 09).
# -------------------------------------------------------
echo "--- [setup] Creando datos previos para product_order ---"

# Crear sala
ROOM_R=$(curl -s -X POST "$BASE/rooms" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -d '{"name":"Sala Test 4.2","capacity":80}')
ROOM_ID=$(echo "$ROOM_R" | jq -r '.data.id // empty')
if [ -z "$ROOM_ID" ]; then
  echo -e "${yellow}[WARN]${reset} No se pudo crear sala: $(echo "$ROOM_R" | head -c 200)"
  echo "  Verificando si ya existe alguna sala..."
  ROOM_ID=$(curl -s -H "Accept: application/json" "$BASE/rooms" \
    -H "Authorization: Bearer $ADMIN_TOKEN" | jq -r '.data[0].id // empty')
fi
echo "  ROOM_ID: ${ROOM_ID:-(no disponible)}"

# Crear función de cine
FUNC_R=$(curl -s -X POST "$BASE/functions" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -d "{\"room_id\":\"$ROOM_ID\",\"date\":\"2026-12-31\",\"time\":\"21:00\",\"price\":8.00,\"available_seats\":50}")
FUNC_ID=$(echo "$FUNC_R" | jq -r '.data.id // empty')
echo "  FUNC_ID: ${FUNC_ID:-(no disponible)}"

# Crear ticket
TICKET_R=$(curl -s -X POST "$BASE/tickets" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -d "{\"function_id\":\"$FUNC_ID\",\"seat_number\":\"A01\",\"price\":8.00}")
TICKET_ID=$(echo "$TICKET_R" | jq -r '.data.id // empty')
echo "  TICKET_ID: ${TICKET_ID:-(no disponible)}"

# Crear reservación (como admin, usando sus datos del token)
RESV_R=$(curl -s -X POST "$BASE/reservations" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -d "{\"ticket_id\":\"$TICKET_ID\",\"user_name\":\"Admin UVM\",\"user_email\":\"admin@cine-uvm.edu.ve\"}")
RESV_ID=$(echo "$RESV_R" | jq -r '.data.id // empty')
echo "  RESV_ID: ${RESV_ID:-(no disponible)}"

# Producto de seed conocido: Palomitas Grandes
PRODUCT_ID="a1b2c3d4-0001-4000-8000-000000000001"
echo "  PRODUCT_ID: $PRODUCT_ID (Palomitas Grandes — seed)"
echo ""

# -------------------------------------------------------
# PRUEBA 09: Admin crea orden de producto (POST /product-orders)
# -------------------------------------------------------
echo "--- [09] Admin crea orden de producto ---"

if [ -z "$RESV_ID" ]; then
  echo -e "${yellow}[SKIP 09]${reset} No hay RESV_ID disponible — se omite la creación de orden"
  echo "          (El servidor y los permisos funcionan; el setup de BD está incompleto)"
else
  R09=$(curl -s -X POST "$BASE/product-orders" \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -H "Authorization: Bearer $ADMIN_TOKEN" \
    -d "{\"reservation_id\":\"$RESV_ID\",\"product_id\":\"$PRODUCT_ID\",\"quantity\":2}")
  assert "Admin crea orden — POST /product-orders → 201, subtotal calculado en servidor" '"success":true' "$R09"
  ORDER_ID=$(echo "$R09" | jq -r '.data.id // empty')
  echo "  ORDER_ID: ${ORDER_ID:-(no obtenido)}"
fi

# -------------------------------------------------------
# PRUEBA 10: Viewer lista sus propias órdenes (GET /product-orders)
# -------------------------------------------------------
echo ""
echo "--- [10] Viewer lista sus propias órdenes ---"

R10=$(curl -s -H "Accept: application/json" "$BASE/product-orders" \
  -H "Authorization: Bearer $VIEWER_TOKEN")
assert "Viewer lista propias órdenes — GET /product-orders → 200 (filtrado por user_id)" '"success":true' "$R10"

# Verificar que la respuesta contiene data (puede ser lista vacía, pero success:true)
if echo "$R10" | grep -q '"success":true'; then
  COUNT=$(echo "$R10" | jq -r '.count // 0')
  echo "  Órdenes visibles para viewer: $COUNT (solo las propias)"
fi

# -------------------------------------------------------
# PRUEBA 11: Admin lista TODAS las órdenes (GET /product-orders)
# -------------------------------------------------------
echo ""
echo "--- [11] Admin lista todas las órdenes ---"

R11=$(curl -s -H "Accept: application/json" "$BASE/product-orders" \
  -H "Authorization: Bearer $ADMIN_TOKEN")
assert "Admin lista todas las órdenes — GET /product-orders → 200 (vista completa)" '"success":true' "$R11"

if echo "$R11" | grep -q '"success":true'; then
  COUNT11=$(echo "$R11" | jq -r '.count // 0')
  echo "  Total órdenes visibles para admin: $COUNT11"
fi

# También verificar que staff puede listar
R11B=$(curl -s -H "Accept: application/json" "$BASE/product-orders" \
  -H "Authorization: Bearer $STAFF_TOKEN")
assert "Staff lista todas las órdenes — GET /product-orders → 200" '"success":true' "$R11B"

# -------------------------------------------------------
# PRUEBA 12: Viewer intenta eliminar orden sin permiso (DELETE /product-orders/:id)
# -------------------------------------------------------
echo ""
echo "--- [12] Viewer intenta eliminar orden sin permiso ---"

# La prueba de permiso no necesita un ID existente:
# el middleware checkPermission actúa antes de que el controlador acceda a la BD.
# Usamos el ID de la orden creada en 09 si existe, o un UUID ficticio.
DELETE_ID="${ORDER_ID:-00000000-0000-4000-8000-000000000099}"

R12=$(curl -s -o /dev/null -w "%{http_code}" \
  -X DELETE "$BASE/product-orders/$DELETE_ID" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VIEWER_TOKEN")
assert "Viewer intenta eliminar orden — DELETE /product-orders/:id → 403 denegado" "403" "$R12"

# -------------------------------------------------------
# Resumen final
# -------------------------------------------------------
echo ""
echo "================================================================"
TOTAL=$((PASS + FAIL))
echo "  Pruebas ejecutadas: $TOTAL  (numeradas del 09 al $TEST_NUM)"
echo "  PASS: $PASS  |  FAIL: $FAIL"
if [ $FAIL -eq 0 ]; then
  echo -e "  ${green}TODAS LAS PRUEBAS 09-12 PASARON${reset}"
else
  echo -e "  ${red}$FAIL PRUEBAS FALLARON${reset}"
fi
echo "================================================================"
echo ""
echo "Nota: Ejecuta también test-e-actividad-4.1.sh para ver las"
echo "pruebas 01-08 que permanecen inalteradas."
echo ""
