// src/models/producto.model.js

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Categoria = require("./categoria.model");

const Producto = sequelize.define('producto', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    precio: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    stock: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    categoriaId: {  // ← AÑADIDO: clave foránea
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Categoria,
            key: 'id'
        }
    }
});

// Relaciones
Categoria.hasMany(Producto, {
    foreignKey: 'categoriaId',
    as: 'productos'
});

Producto.belongsTo(Categoria, {
    foreignKey: 'categoriaId',
    as: 'Categoria'
});

module.exports = Producto;