import dotenv from 'dotenv';    
dotenv.config();
const app = require('./app');

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

function shutdown(signal) {
  console.log(`Recibida señal ${signal}. Cerrando servidor...`);
  server.close(() => {
    console.log('Servidor cerrado limpiamente.');
    process.exit(0);
  });
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));