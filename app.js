const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config();

app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.type('text/plain; charset=utf-8').send('esto es una prueba de rama desarrollo v3');
});

app.get('/hola', (req, res) => {
  res.send('Hola, mundo!');
});