const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// 1) Servir sua página e assets estáticos
// Ajuste conforme sua estrutura de pastas:
app.use(express.static(path.join(__dirname, '../frontend/app/public')));
app.use(
  '/assets',
  express.static(path.join(__dirname, '../frontend/assets/app')),
);

// 2) Conexão MySQL
const pool = mysql.createPool({
  host: '127.0.0.1',
  user: 'root',
  password: '',
  database: 'produtos',
});

// 3) Rotas da API
app.get('/api/teste-conexao', async (_req, res) => {
  try {
    const conn = await pool.getConnection();
    conn.release();
    res.send('Conexão ao MySQL OK');
  } catch (err) {
    console.error('Falha no teste de conexão:', err.message);
    res.status(500).send('Erro na conexão');
  }
});

app.get('/api/dados', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM sub_categoria');
    res.json(rows);
  } catch (err) {
    console.error('Erro ao buscar dados:', err.message);
    res.status(500).json({ error: 'Erro ao buscar dados' });
  }
});

// 4) Inicia o servidor
app.listen(PORT, () => {
  console.log(`Backend rodando em http://localhost:${PORT}`);
});
