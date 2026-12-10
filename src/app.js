const express = require('express');
const authRoutes = require('./modules/auth/auth.routes');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.type('text/plain; charset=utf-8').send('esto es una prueba de rama desarrollo v3');
});

app.get('/hola', (req, res) => {
  res.send('Hola, mundo!');
});

app.use('/api/auth', authRoutes);

// Middleware global de errores
app.use((err, req, res, next) => {
  const status = err.statusCode || 500;
  res.status(status).json({
    message: err.message || 'Error interno del servidor'
  });
});

module.exports = app;