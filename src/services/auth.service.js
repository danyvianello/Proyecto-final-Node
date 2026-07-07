// [Req #5 / #7] Capa de servicios de autenticación — lógica de negocio separada del controlador.
import jwt from 'jsonwebtoken';

export const authService = {
  // Credenciales de administrador definidas en .env (no hardcodeadas en el código).
  validateCredentials(username, password) {
    const validUser = process.env.ADMIN_USER;
    const validPassword = process.env.ADMIN_PASSWORD;

    return username === validUser && password === validPassword;
  },

  // [Req #7] Generación de JWT con expiración de 24 horas.
  generateToken(username) {
    return jwt.sign({ username }, process.env.JWT_SECRET, { expiresIn: '24h' });
  },
};
