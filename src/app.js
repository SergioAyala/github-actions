const express = require('express');
const errorHandler = require('./middlewares/error.middleware');
const userRoutes = require('./modules/users/user.routes'); // ejemplo cuando agregues módulos

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.type('text/plain; charset=utf-8').send('esto es una prueba de rama desarrollo v3.1');
});

app.use(errorHandler);

module.exports = app;