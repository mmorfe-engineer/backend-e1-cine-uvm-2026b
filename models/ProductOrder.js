'use strict';
const { v4: uuidv4 } = require('uuid');
const pool = require('../config/db');

class ProductOrder {
  static async create({ reservation_id, product_id, quantity }) {
    const [[product]] = await pool.query(
      'SELECT price FROM products WHERE id = ? AND is_active = 1',
      [product_id]
    );
    if (!product) throw new Error('Producto no encontrado o inactivo');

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
