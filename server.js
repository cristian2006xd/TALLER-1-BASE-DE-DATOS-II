const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors());
app.use(express.static('.'));

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'videojuegos',
    password: '123456',
    port: 5432,
});

// Ruta para ver biblioteca
app.get('/api/biblioteca', async (req, res) => {
    const result = await pool.query('SELECT * FROM biblioteca_usuario');
    res.json(result.rows);
});

// Rutas para insertar datos
app.post('/api/usuarios', async (req, res) => {
    const { nickname, email, estado_cuenta } = req.body;
    await pool.query('INSERT INTO usuarios (nickname, email, estado_cuenta) VALUES ($1, $2, $3)', [nickname, email, estado_cuenta]);
    res.send({ success: true });
});

app.post('/api/juegos', async (req, res) => {
    const { titulo, genero, precio, stock_licencias } = req.body;
    await pool.query('INSERT INTO juegos (titulo, genero, precio, stock_licencias) VALUES ($1, $2, $3, $4)', [titulo, genero, precio, stock_licencias]);
    res.send({ success: true });
});

app.post('/api/ventas', async (req, res) => {
    const { id_usuario, id_juego, monto_total } = req.body;
    await pool.query('INSERT INTO ventas (id_usuario, id_juego, fecha_venta, monto_total) VALUES ($1, $2, NOW(), $3)', [id_usuario, id_juego, monto_total]);
    res.send({ success: true });
});

app.listen(3000, () => console.log('Servidor en http://localhost:3000'));