const pool = require('../config/database');

// Obtener todos los posts
const getPosts = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT id, nombre AS name, descripcion AS description
             FROM posts
             ORDER BY id ASC`
        );

        res.json(result.rows);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al obtener los posts' });
    }
};

// Crear un post
const createPost = async (req, res) => {
    try {
        const { name, description } = req.body;

        if (!name || !name.trim() || !description || !description.trim()) {
            return res.status(400).json({
                message: 'El nombre y la descripción son obligatorios'
            });
        }

        if (name.trim().length > 50) {
            return res.status(400).json({
                message: 'El nombre no puede superar los 50 caracteres'
            });
        }

        const result = await pool.query(
            `INSERT INTO posts (nombre, descripcion)
             VALUES ($1, $2)
             RETURNING id, nombre AS name, descripcion AS description`,
            [name.trim(), description.trim()]
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al crear el post' });
    }
};

// Eliminar un post
const deletePost = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            `DELETE FROM posts
             WHERE id = $1
             RETURNING id, nombre AS name, descripcion AS description`,
            [id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                message: 'Post no encontrado'
            });
        }

        res.json(result.rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al eliminar el post' });
    }
};

module.exports = {
    getPosts,
    createPost,
    deletePost
};