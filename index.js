// [Req #1] Punto de entrada de la aplicación — index.js como raíz del proyecto.
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';

import authRoutes from './src/routes/auth.routes.js';
import productsRoutes from './src/routes/products.routes.js';
import { notFoundMiddleware } from './src/middlewares/notFound.middleware.js';
import { errorMiddleware } from './src/middlewares/error.middleware.js';

// [Req #3] Variables de entorno cargadas desde .env (Firebase, JWT, credenciales).
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// [Req #3] CORS habilitado para permitir peticiones desde el frontend de la empresa.
app.use(cors());
// [Req #3] Middleware global body-parser para interpretar JSON en el body de las peticiones.
app.use(bodyParser.json());

// [Req #4] Capa de rutas separada: autenticación y productos.
app.use('/auth', authRoutes);
app.use('/api/products', productsRoutes);

// [Req #3 / Premisa] Orden crítico: 404 para rutas inexistentes, luego manejo centralizado de errores (400/401/403/500).
app.use(notFoundMiddleware);
app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
