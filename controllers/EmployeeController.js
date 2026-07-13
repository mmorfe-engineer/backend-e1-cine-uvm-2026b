'use strict';
const Employee = require('../models/Employee');

class EmployeeController {
  static async getAll(req, res) {
    try {
      const data = await Employee.findAll();
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }

  static async getById(req, res) {
    try {
      const data = await Employee.findById(req.params.id);
      if (!data) return res.status(404).json({ success: false, error: 'Empleado no encontrado' });
      res.status(200).json({ success: true, data });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }

  static async create(req, res) {
    try {
      const { user_id, position, hire_date } = req.body;
      if (!user_id || !position || !hire_date) {
        return res.status(400).json({ success: false, error: 'user_id, position y hire_date son requeridos' });
      }
      const data = await Employee.create(req.body);
      res.status(201).json({ success: true, data });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }

  static async update(req, res) {
    try {
      const data = await Employee.update(req.params.id, req.body);
      if (!data) return res.status(404).json({ success: false, error: 'Empleado no encontrado' });
      res.status(200).json({ success: true, data });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }

  static async delete(req, res) {
    try {
      const ok = await Employee.delete(req.params.id);
      if (!ok) return res.status(404).json({ success: false, error: 'Empleado no encontrado' });
      res.status(200).json({ success: true, message: 'Empleado desactivado' });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }

  static async viewList(req, res) {
    try {
      const employees = await Employee.findAll();
      res.render('employees/list', { title: 'Gestión de Personal', employees, user: req.user });
    } catch (err) {
      res.status(500).send(err.message);
    }
  }

  static async viewNew(req, res) {
    res.render('employees/new', { title: 'Nuevo Empleado', user: req.user });
  }

  static async viewEdit(req, res) {
    try {
      const employee = await Employee.findById(req.params.id);
      if (!employee) return res.redirect('/employees/view');
      res.render('employees/edit', { title: 'Editar Empleado', employee, user: req.user });
    } catch (err) {
      res.status(500).send(err.message);
    }
  }
}

module.exports = EmployeeController;
