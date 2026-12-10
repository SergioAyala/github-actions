const { Router } = require('express');
const { loginHandler, profileHandler } = require('./auth.controller');
const { requireAuth } = require('../../middlewares/auth.middleware');

const router = Router();

router.post('/login', loginHandler);
router.get('/perfil', requireAuth, profileHandler);

module.exports = router;