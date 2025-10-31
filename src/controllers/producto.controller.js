// src/controllers/producto.controller.js
const Producto = require("../models/producto.model");

// CREATE - Crear producto
exports.crearProducto = async (req, res) => {
    try {
        const { nombre, precio, stock, categoriaID } = req.body;
        const nuevoProducto = await Producto.create({
            nombre,
            precio,
            stock,
            categoriaID
        });
        res.status(201).json(nuevoProducto);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al crear el producto' });
    }
};

// READ ALL - Listar todos los productos
exports.obtenerProductos = async (req, res) => {
    try {
        const productos = await Producto.findAll();
        res.status(200).json(productos);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los productos' });
    }
};

// READ ONE - Obtener un producto por ID
exports.obtenerProductoPorId = async (req, res) => {
    try {
        const producto = await Producto.findByPk(req.params.id);
        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' });
        }
        res.status(200).json(producto);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener el producto' });
    }
};

// UPDATE - Actualizar producto
exports.actualizarProducto = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, precio, stock, categoriaID } = req.body;

        const [actualizado] = await Producto.update(
            { nombre, precio, stock, categoriaID },
            { where: { id } }
        );

        if (!actualizado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' });
        }

        const productoActualizado = await Producto.findByPk(id);
        res.status(200).json(productoActualizado);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar el producto' });
    }
};

// DELETE - Eliminar producto
exports.eliminarProducto = async (req, res) => {
    try {
        const { id } = req.params;
        const eliminado = await Producto.destroy({ where: { id } });

        if (!eliminado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' });
        }

        res.status(200).json({ mensaje: 'Producto eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar el producto' });
    }
};