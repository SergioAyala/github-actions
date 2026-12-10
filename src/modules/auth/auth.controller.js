const authService = require('../auth/auth.service');

async function loginHandler(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email y contraseña requeridos' });
    }

    const result = await authService.login(email, password);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

function profileHandler(req, res) {
  // req.user viene del middleware de autenticación
  res.json({ message: 'Ruta protegida alcanzada', user: req.user });
}

module.exports = { loginHandler, profileHandler };