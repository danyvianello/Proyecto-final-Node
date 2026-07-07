// [Req #4] Capa de rutas de autenticación — ruta pública (no requiere JWT).
import { Router } from 'express';
import { authController } from '../controllers/auth.controller.js';

const router = Router();

// POST /auth/login — valida credenciales y devuelve Bearer Token si son correctas.
router.post('/login', authController.login);

export default router;
