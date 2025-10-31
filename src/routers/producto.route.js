// src/routers/producto.route.js
const express = require('express');
const controller = require('../controllers/producto.controller');
const router = express.Router();

// CREATE
router.post('/', controller.crearProducto);           // POST   /api/productos

// READ ALL
router.get('/', controller.obtenerProductos);         // GET    /api/productos

// READ ONE
router.get('/:id', controller.obtenerProductoPorId);  // GET    /api/productos/1

// UPDATE
router.put('/:id', controller.actualizarProducto);    // PUT    /api/productos/1

// DELETE
router.delete('/:id', controller.eliminarProducto);   // DELETE /api/productos/1

module.exports = router;