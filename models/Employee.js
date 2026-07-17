'use strict';
const { v4: uuidv4 } = require('uuid');
const pool = require('../config/db');

class Employee {
  static async create({ user_id, position, assigned_room_id, hire_date }) {
    const id = uuidv4();
    await pool.query(
      `INSERT INTO employees (id, user_id, position, assigned_room_id, hire_date)
       VALUES (?, ?, ?, ?, ?)`,
      [id, user_id, position, assigned_room_id || null, hire_date]
    );
    return Employee.findById(id);
  }

  static async findAll() {
    const [rows] = await pool.query(
      `SELECT e.*, u.name AS user_name, u.email AS user_email,
              r.name AS room_name
       FROM employees e
       JOIN users u ON e.user_id = u.id
       LEFT JOIN rooms r ON e.assigned_room_id = r.id
       WHERE e.is_active = 1
       ORDER BY e.created_at DESC`
    );
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.query(
      `SELECT e.*, u.name AS user_name, u.email AS user_email,
              r.name AS room_name
       FROM employees e
       JOIN users u ON e.user_id = u.id
       LEFT JOIN rooms r ON e.assigned_room_id = r.id
       WHERE e.id = ? AND e.is_active = 1`,
      [id]
    );
    return rows[0] || null;
  }

  static async update(id, fields) {
    const { position, assigned_room_id, hire_date } = fields;
    await pool.query(
      `UPDATE employees SET
        position         = COALESCE(?, position),
        assigned_room_id = COALESCE(?, assigned_room_id),
        hire_date        = COALESCE(?, hire_date)
       WHERE id = ? AND is_active = 1`,
      [position, assigned_room_id || null, hire_date, id]
    );
    return Employee.findById(id);
  }

  static async delete(id) {
    const [result] = await pool.query(
      'UPDATE employees SET is_active = 0 WHERE id = ? AND is_active = 1',
      [id]
    );
    return result.affectedRows > 0;
  }
}

module.exports = Employee;
