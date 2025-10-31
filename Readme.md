# Guía Práctica - API de Tienda con Node.js, Express y Sequelize

## ¿Qué hace esta app?

Esta es una **API RESTful** para gestionar una tienda simple con **productos** y **categorías**. Permite realizar operaciones CRUD completas sobre:

- **Productos**: nombre, precio, stock y categoría.
- **Categorías**: nombre y descripción, con relación 1:N (una categoría → muchos productos).

La API está construida con:
- **Node.js** + **Express**
- **Sequelize** como ORM
- **MySQL** como base de datos
- **dotenv** para variables de entorno

---

## Endpoints Disponibles

### Categorías (`/api/categorias`)


| **GET**    | `/api/categorias`       | Lista todas las categorías (con sus productos) | - |
| **GET**    | `/api/categorias/:id`   | Obtiene una categoría por ID         | - |
| **POST**   | `/api/categorias`       | Crea una nueva categoría             | `{ "nombre": "Electrónica", "descripcion": "Dispositivos y gadgets" }` |
| **PUT**    | `/api/categorias/:id`   | Actualiza una categoría              | `{ "nombre": "Hogar", "descripcion": "Artículos para el hogar" }` |
| **DELETE** | `/api/categorias/:id`   | Elimina una categoría (si no tiene productos) | - |

---

### Productos (`/api/productos`)


| **GET**    | `/api/productos`        | Lista todos los productos            | - |
| **GET**    | `/api/productos/:id`    | Obtiene un producto por ID           | - |
| **POST**   | `/api/productos`        | Crea un nuevo producto               | `{ "nombre": "Laptop", "precio": 999.99, "stock": 10, "categoriaId": 1 }` |
| **PUT**    | `/api/productos/:id`    | Actualiza un producto                | `{ "nombre": "Laptop Pro", "precio": 1299.99, "stock": 5 }` |
| **DELETE** | `/api/productos/:id`    | Elimina un producto                  | - |

---

## Base de Datos

- Tabla `categorias`: `id`, `nombre`, `descripcion`
- Tabla `productos`: `id`, `nombre`, `precio`, `stock`, `categoriaId` (FK → `categorias.id`)

> Relación: **1:N** (una categoría tiene muchos productos)

---

## Cómo ejecutarlo

1. Clona el repositorio
2. Instala dependencias:
   ```bash
   npm install