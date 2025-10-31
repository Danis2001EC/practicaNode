const express = require('express'); 
const app = express();
const sequelize = require('./config/database');
const productoRoutes = require('./routers/producto.route');
const categoriaRoutes = require('./routers/categoria.route');
require('dotenv').config();

app.use(express.json());

// Rutas
app.use('/api/productos', productoRoutes);
app.use('/api/categorias', categoriaRoutes);

// Función autoejecutable para iniciar servidor y base de datos
(async () => {
    try {
        await sequelize.authenticate();
        console.log(' Conexión a la base de datos establecida');

        await sequelize.sync({ alter: true });
        console.log(' Tablas sincronizadas');

        app.listen(process.env.PORT, () => {
            console.log(` Servidor corriendo en el puerto ${process.env.PORT}`);
        });
    } catch (error) {
        console.error(' Error al iniciar el servidor:', error);
    }
})();
