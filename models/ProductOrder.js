'use strict';
const { v4: uuidv4 } = require('uuid');
const pool = require('../config/db');

class ProductOrder {
  /**
   * Crea una orden de dulcería calculando el subtotal en el servidor.
   *
   * El precio unitario se lee de la base de datos (columna `products.price`)
   * en lugar de aceptarlo del cliente, evitando manipulación de precios.
   * Invariante: subtotal = products.price × quantity (ambos valores del servidor).
   *
   * La FK `product_orders.product_id → products.id` usa ON DELETE RESTRICT:
   * no es posible eliminar un producto que tenga órdenes asociadas.
   *
   * @param {Object} params
   * @param {string} params.reservation_id - UUID de la reservación asociada
   * @param {string} params.product_id     - UUID del producto (debe estar activo)
   * @param {number} params.quantity       - Cantidad de unidades (entero > 0)
   * @returns {Promise<Object>} Orden creada con subtotal calculado
   * @throws {Error} Si el producto no existe o está inactivo
   */
  static async create({ reservation_id, product_id, quantity }) {
    const [[product]] = await pool.query(
      'SELECT price FROM products WHERE id = ? AND is_active = 1',
      [product_id]
    );
    if (!product) throw new Error('Producto no encontrado o inactivo');

    // Cálculo de subtotal en servidor: previene manipulación de precio desde el cliente
    const subtotal = parseFloat(product.price) * parseInt(quantity, 10);
    const id = uuidv4();

    await pool.query(
      `INSERT INTO product_orders (id, reservation_id, product_id, quantity, subtotal)
       VALUES (?, ?, ?, ?, ?)`,
      [id, reservation_id, product_id, quantity, subtotal]
    );
    return ProductOrder.findById(id);
  }

  static async findAll() {
    const [rows] = await pool.query(
      `SELECT po.*, p.name AS product_name, p.category
       FROM product_orders po
       JOIN products p ON po.product_id = p.id
       ORDER BY po.created_at DESC`
    );
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.query(
      `SELECT po.*, p.name AS product_name, p.category
       FROM product_orders po
       JOIN products p ON po.product_id = p.id
       WHERE po.id = ?`,
      [id]
    );
    return rows[0] || null;
  }

  static async findByUser(user_id) {
    const [rows] = await pool.query(
      `SELECT po.*, p.name AS product_name, p.category
       FROM product_orders po
       JOIN products p ON po.product_id = p.id
       JOIN reservations r ON po.reservation_id = r.id
       WHERE r.user_id = ?
       ORDER BY po.created_at DESC`,
      [user_id]
    );
    return rows;
  }

  static async delete(id) {
    const [result] = await pool.query(
      'DELETE FROM product_orders WHERE id = ?',
      [id]
    );
    return result.affectedRows > 0;
  }
}

module.exports = ProductOrder;
