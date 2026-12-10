const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'clave-secreta-solo-para-desarrollo';

// Usuario de prueba (en producción vendrá de tu BD)
const mockUser = {
  id: 1,
  email: 'admin@ejemplo.com',
  // Hash de "123456"
  passwordHash: bcrypt.hashSync('123456', 10),
  role: 'admin'
};

async function login(email, password) {
  if (email !== mockUser.email) {
    const error = new Error('Credenciales inválidas');
    error.statusCode = 401;
    throw error;
  }

  const isValid = await bcrypt.compare(password, mockUser.passwordHash);
  if (!isValid) {
    const error = new Error('Credenciales inválidas');
    error.statusCode = 401;
    throw error;
  }

  const token = jwt.sign(
    { sub: mockUser.id, email: mockUser.email, role: mockUser.role },
    JWT_SECRET,
    { expiresIn: '1h' }
  );

  return {
    token,
    user: { id: mockUser.id, email: mockUser.email, role: mockUser.role }
  };
}

module.exports = { login };