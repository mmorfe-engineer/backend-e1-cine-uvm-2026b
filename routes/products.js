'use strict';
const express = require('express');
const router  = express.Router();
const C       = require('../controllers/ProductController');
const { authenticateToken } = require('../middlewares/auth');
const { checkPermission }   = require('../middlewares/roles');

// Vistas (requieren autenticación)
router.get('/view',          authenticateToken, checkPermission('products', 'readAll'), C.viewList);
router.get('/view/new',      authenticateToken, checkPermission('products', 'create'),  C.viewNew);
router.get('/view/:id/edit', authenticateToken, checkPermission('products', 'update'),  C.viewEdit);

// API — GET público (viewer y anónimos pueden leer)
router.get('/',    C.getAll);
router.get('/:id', C.getById);

// API — escritura protegida
router.post('/',    authenticateToken, checkPermission('products', 'create'), C.create);
router.put('/:id',  authenticateToken, checkPermission('products', 'update'), C.update);
router.delete('/:id', authenticateToken, checkPermission('products', 'delete'), C.delete);

module.exports = router;
