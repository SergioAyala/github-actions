// src/app.js
const express = require('express');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.type('text/plain; charset=utf-8').send('esto es una prueba de rama desarrollo v3.1');
});

app.get('/hola', (req, res) => {
  res.send('Hola, mundo!');
});

module.exports = app;