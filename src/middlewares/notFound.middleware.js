// [Req #3 / Premisa] Middleware 404 — responde cuando la ruta solicitada no existe en la API.
export const notFoundMiddleware = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Ruta no encontrada: ${req.method} ${req.originalUrl}`,
  });
};
