// [Premisa] Manejo centralizado de errores — captura fallos de servicios y devuelve códigos HTTP claros.
export const errorMiddleware = (err, req, res, next) => {
  // statusCode 400 (validación), 404 (no encontrado) o 500 (fallo interno / Firestore).
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Error interno del servidor';

  if (statusCode === 500) {
    console.error('Error interno:', err);
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};
