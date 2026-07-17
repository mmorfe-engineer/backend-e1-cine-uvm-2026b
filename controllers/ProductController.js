'use strict';
const Product = require('../models/Product');

class ProductController {
  static async getAll(req, res) {
    try {
      const data = await Product.findAll();
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }

  static async getById(req, res) {
    try {
      const data = await Product.findById(req.params.id);
      if (!data) return res.status(404).json({ success: false, error: 'Producto no encontrado' });
      res.status(200).json({ success: true, data });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }

  static async create(req, res) {
    try {
      const { name, category, price } = req.body;
      if (!name || !category || price === undefined) {
        return res.status(400).json({ success: false, error: 'name, category y price son requeridos' });
      }
      const data = await Product.create(req.body);
      res.status(201).json({ success: true, data });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }

  static async update(req, res) {
    try {
      const data = await Product.update(req.params.id, req.body);
      if (!data) return res.status(404).json({ success: false, error: 'Producto no encontrado' });
      res.status(200).json({ success: true, data });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }

  static async delete(req, res) {
    try {
      const ok = await Product.delete(req.params.id);
      if (!ok) return res.status(404).json({ success: false, error: 'Producto no encontrado' });
      res.status(200).json({ success: true, message: 'Producto eliminado' });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }

  static async viewList(req, res) {
    try {
      const products = await Product.findAll();
      res.render('products/list', { title: 'Gestión de Dulcería', products, user: req.user });
    } catch (err) {
      res.status(500).send(err.message);
    }
  }

  static async viewNew(req, res) {
    res.render('products/new', { title: 'Nuevo Producto', user: req.user });
  }

  static async viewEdit(req, res) {
    try {
      const product = await Product.findById(req.params.id);
      if (!product) return res.redirect('/products/view');
      res.render('products/edit', { title: 'Editar Producto', product, user: req.user });
    } catch (err) {
      res.status(500).send(err.message);
    }
  }
}

module.exports = ProductController;
