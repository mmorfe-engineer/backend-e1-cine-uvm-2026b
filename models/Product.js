'use strict';
const { v4: uuidv4 } = require('uuid');
const pool = require('../config/db');

class Product {
  static async create({ name, category, price, stock }) {
    const id = uuidv4();
    await pool.query(
      `INSERT INTO products (id, name, category, price, stock)
       VALUES (?, ?, ?, ?, ?)`,
      [id, name, category, price, stock || 0]
    );
    return Product.findById(id);
  }

  static async findAll() {
    const [rows] = await pool.query(
      'SELECT * FROM products WHERE is_active = 1 ORDER BY created_at DESC'
    );
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.query(
      'SELECT * FROM products WHERE id = ? AND is_active = 1',
      [id]
    );
    return rows[0] || null;
  }

  static async update(id, fields) {
    const { name, category, price, stock } = fields;
    await pool.query(
      `UPDATE products SET
        name     = COALESCE(?, name),
        category = COALESCE(?, category),
        price    = COALESCE(?, price),
        stock    = COALESCE(?, stock)
       WHERE id = ? AND is_active = 1`,
      [name, category, price, stock, id]
    );
    return Product.findById(id);
  }

  /**
   * Elimina lógicamente un producto (soft-delete: is_active = 0).
   *
   * Se usa soft-delete en lugar de DELETE físico porque la tabla
   * `product_orders` tiene ON DELETE RESTRICT sobre `products.id`:
   * eliminar físicamente un producto con órdenes activas generaría un
   * error de integridad referencial en MySQL. El soft-delete preserva
   * la integridad histórica y permite consultar órdenes antiguas.
   *
   * @param {string} id - UUID del producto a desactivar
   * @returns {Promise<boolean>} true si el producto fue desactivado, false si no existía
   */
  static async delete(id) {
    const [result] = await pool.query(
      'UPDATE products SET is_active = 0 WHERE id = ? AND is_active = 1',
      [id]
    );
    return result.affectedRows > 0;
  }
}

module.exports = Product;
