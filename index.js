const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.type('text/plain; charset=utf-8').send('esto es una prueba de rama desarrollo v3');
});

app.get('/hola', (req, res) => {
  res.send('Hola, mundo!');
});

app.post('/hola', (req, res) => {
  res.send('Hola, mundo post!');
});

app.get('/adios', (req, res) => {
    res.status(200).send('Adiós, mundo!');
});

app.get('/error', (req, res) => {
    res.status(500).send('Error interno del servidor')
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});