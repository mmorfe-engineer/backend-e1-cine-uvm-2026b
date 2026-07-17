'use strict';
const ProductOrder = require('../models/ProductOrder');
const Product      = require('../models/Product');

class ProductOrderController {
  static async getAll(req, res) {
    try {
      const userRole = req.user.role;
      let data;
      if (userRole === 'viewer') {
        data = await ProductOrder.findByUser(req.user.id);
      } else {
        data = await ProductOrder.findAll();
      }
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }

  static async getById(req, res) {
    try {
      const data = await ProductOrder.findById(req.params.id);
      if (!data) return res.status(404).json({ success: false, error: 'Orden no encontrada' });
      res.status(200).json({ success: true, data });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }

  static async create(req, res) {
    try {
      const { reservation_id, product_id, quantity } = req.body;
      if (!reservation_id || !product_id || !quantity) {
        return res.status(400).json({ success: false, error: 'reservation_id, product_id y quantity son requeridos' });
      }
      const data = await ProductOrder.create({ reservation_id, product_id, quantity });
      res.status(201).json({ success: true, data });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }

  static async delete(req, res) {
    try {
      const ok = await ProductOrder.delete(req.params.id);
      if (!ok) return res.status(404).json({ success: false, error: 'Orden no encontrada' });
      if (!req.accepts('html')) return res.status(200).json({ success: true, message: 'Orden eliminada' });
      res.redirect('/product-orders/view');
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }

  static async viewList(req, res) {
    try {
      const userRole = req.user.role;
      let orders;
      if (userRole === 'viewer') {
        orders = await ProductOrder.findByUser(req.user.sub || req.user.id);
      } else {
        orders = await ProductOrder.findAll();
      }
      res.render('product-orders/list', {
        title: 'Órdenes de Dulcería',
        orders,
        user: req.user
      });
    } catch (err) {
      res.status(500).send(err.message);
    }
  }

  static async viewNew(req, res) {
    try {
      const products = await Product.findAll();
      res.render('product-orders/new', {
        title: 'Nueva Orden de Dulcería',
        products,
        user: req.user
      });
    } catch (err) {
      res.status(500).send(err.message);
    }
  }
}

module.exports = ProductOrderController;
