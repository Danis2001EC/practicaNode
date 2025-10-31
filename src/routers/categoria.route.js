// src/routers/categoria.route.js
const express = require('express');
const controller = require('../controllers/categoria.controller');
const router = express.Router();

// CREATE
router.post('/', controller.crearCategoria);

// READ ALL
router.get('/', controller.obtenerCategorias);

// READ ONE
router.get('/:id', controller.obtenerCategoriaPorId);

// UPDATE
router.put('/:id', controller.actualizarCategoria);

// DELETE
router.delete('/:id', controller.eliminarCategoria);

module.exports = router; // ← ¡IMPORTANTE!