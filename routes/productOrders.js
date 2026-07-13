'use strict';
const express = require('express');
const router  = express.Router();
const C       = require('../controllers/ProductOrderController');
const { authenticateToken } = require('../middlewares/auth');
const { checkPermission }   = require('../middlewares/roles');

// Todas las rutas requieren autenticación
router.get('/',    authenticateToken, checkPermission('product_orders', 'read'),    C.getAll);
router.get('/:id', authenticateToken, checkPermission('product_orders', 'read'),    C.getById);
router.post('/',   authenticateToken, checkPermission('product_orders', 'create'),  C.create);
router.delete('/:id', authenticateToken, checkPermission('product_orders', 'delete'), C.delete);

module.exports = router;
