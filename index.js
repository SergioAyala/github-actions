const http = require('node:http');

// Render asigna el puerto mediante la variable de entorno PORT
const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Hola Mundo desde Node.js y Docker en Render v2');
});

// Es importante escuchar en '0.0.0.0' dentro de contenedores
server.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});
