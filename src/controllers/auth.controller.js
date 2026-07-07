// [Req #5] Capa de controladores — recibe la petición HTTP y delega la lógica al servicio.
import { authService } from '../services/auth.service.js';

export const authController = {
  async login(req, res, next) {
    try {
      const { username, password } = req.body;

      // [Premisa] 400 — petición con datos incompletos o inválidos.
      if (!username || !password) {
        return res.status(400).json({
          success: false,
          message: 'Usuario y contraseña son requeridos',
        });
      }

      const isValid = authService.validateCredentials(username, password);

      // [Req #7 / Premisa] 401 — credenciales incorrectas.
      if (!isValid) {
        return res.status(401).json({
          success: false,
          message: 'Credenciales inválidas',
        });
      }

      const token = authService.generateToken(username);

      // [Req #7] Devuelve Bearer Token para usar en el header Authorization de rutas protegidas.
      return res.status(200).json({
        success: true,
        message: 'Autenticación exitosa',
        token: `Bearer ${token}`,
      });
    } catch (error) {
      next(error);
    }
  },
};
