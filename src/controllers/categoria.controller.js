// src/controllers/categoria.controller.js

const Categoria = require("../models/categoria.model");

// CREATE - Crear categoría
exports.crearCategoria = async (req, res) => {
    try {
        const { nombre, descripcion } = req.body;
        const nuevaCategoria = await Categoria.create({
            nombre,
            descripcion
        });
        res.status(201).json(nuevaCategoria);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al crear la categoría', error: error.message });
    }
};

// READ ALL - Listar todas las categorías
exports.obtenerCategorias = async (req, res) => {
    try {
        const categorias = await Categoria.findAll({
            include: [{
                model: require("../models/producto.model"),
                as: 'productos',
                attributes: ['id', 'nombre', 'precio', 'stock']
            }]
        });
        res.status(200).json(categorias);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener las categorías', error: error.message });
    }
};

// READ ONE - Obtener una categoría por ID
exports.obtenerCategoriaPorId = async (req, res) => {
    try {
        const categoria = await Categoria.findByPk(req.params.id, {
            include: [{
                model: require("../models/producto.model"),
                as: 'productos',
                attributes: ['id', 'nombre', 'precio', 'stock']
            }]
        });
        if (!categoria) {
            return res.status(404).json({ mensaje: 'Categoría no encontrada' });
        }
        res.status(200).json(categoria);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener la categoría', error: error.message });
    }
};

// UPDATE - Actualizar categoría
exports.actualizarCategoria = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, descripcion } = req.body;

        const [actualizado] = await Categoria.update(
            { nombre, descripcion },
            { where: { id } }
        );

        if (!actualizado) {
            return res.status(404).json({ mensaje: 'Categoría no encontrada' });
        }

        const categoriaActualizada = await Categoria.findByPk(id);
        res.status(200).json(categoriaActualizada);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar la categoría', error: error.message });
    }
};

// DELETE - Eliminar categoría
exports.eliminarCategoria = async (req, res) => {
    try {
        const { id } = req.params;
        const eliminado = await Categoria.destroy({ where: { id } });

        if (!eliminado) {
            return res.status(404).json({ mensaje: 'Categoría no encontrada' });
        }

        res.status(200).json({ mensaje: 'Categoría eliminada correctamente' });
    } catch (error) {
        // Si hay productos asociados, Sequelize lanzará error por FK
        if (error.name === 'SequelizeForeignKeyConstraintError') {
            return res.status(400).json({ 
                mensaje: 'No se puede eliminar la categoría porque tiene productos asociados' 
            });
        }
        res.status(500).json({ mensaje: 'Error al eliminar la categoría', error: error.message });
    }
};