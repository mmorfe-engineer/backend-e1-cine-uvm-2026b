'use strict';
const express = require('express');
const router  = express.Router();
const C       = require('../controllers/EmployeeController');
const { authenticateToken } = require('../middlewares/auth');
const { checkPermission }   = require('../middlewares/roles');

// Todas las rutas son exclusivas de admin
router.get('/view',          authenticateToken, checkPermission('employees', 'readAll'), C.viewList);
router.get('/view/new',      authenticateToken, checkPermission('employees', 'create'),  C.viewNew);
router.get('/view/:id/edit', authenticateToken, checkPermission('employees', 'update'),  C.viewEdit);

router.get('/',    authenticateToken, checkPermission('employees', 'readAll'), C.getAll);
router.get('/:id', authenticateToken, checkPermission('employees', 'read'),    C.getById);
router.post('/',   authenticateToken, checkPermission('employees', 'create'),  C.create);
router.put('/:id', authenticateToken, checkPermission('employees', 'update'),  C.update);
router.delete('/:id', authenticateToken, checkPermission('employees', 'delete'), C.delete);

module.exports = router;
