require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
const port = 3000;

// Configuración de PostgreSQL para Neon.tech
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

app.use(cors());
app.use(express.json());

// Test de conexión
pool.connect((err, client, release) => {
  if (err) {
    console.error('Error conectando a la base de datos:', err);
  } else {
    console.log('Conectado exitosamente a Neon PostgreSQL');
    release();
  }
});

// Obtener pedidos por fecha
app.get('/api/pedidos/:fecha', async (req, res) => {
  try {
    const { fecha } = req.params;
    const result = await pool.query('SELECT * FROM pedidos WHERE fecha = $1', [fecha]);
    res.json(result.rows);
  } catch (err) {
    console.error('Error obteniendo pedidos:', err);
    res.status(500).json({ error: 'Error al obtener pedidos' });
  }
});

// Guardar nuevo pedido
app.post('/api/pedidos', async (req, res) => {
  try {
    const { fecha, persona, pedido, cantidad } = req.body;
    const result = await pool.query(
      `INSERT INTO pedidos (fecha, persona, pedido, cantidad) 
       VALUES ($1, $2, $3, $4) 
       ON CONFLICT (fecha, persona) 
       DO UPDATE SET pedido = $3, cantidad = $4`,
      [fecha, persona, pedido, cantidad]
    );
    res.json({ success: true });
  } catch (err) {
    console.error('Error guardando pedido:', err);
    res.status(500).json({ error: 'Error al guardar pedido' });
  }
});

// Eliminar pedido
app.delete('/api/pedidos/:fecha/:persona', async (req, res) => {
  try {
    const { fecha, persona } = req.params;
    const result = await pool.query('DELETE FROM pedidos WHERE fecha = $1 AND persona = $2', [fecha, persona]);
    res.json({ success: true });
  } catch (err) {
    console.error('Error eliminando pedido:', err);
    res.status(500).json({ error: 'Error al eliminar pedido' });
  }
});

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
  console.log('Base de datos: Neon PostgreSQL');
});