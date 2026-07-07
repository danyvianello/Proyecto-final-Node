// [Req #4] Capa de rutas de productos — endpoints REST definidos según consigna.
import { Router } from 'express';
import { productsController } from '../controllers/products.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = Router();

// [Req #7] Todas las rutas de productos están protegidas con JWT (middleware de autenticación).
router.use(authMiddleware);

// GET /api/products — listar todos los productos.
router.get('/', productsController.getAll);
// GET /api/products/:id — obtener un producto por ID.
router.get('/:id', productsController.getById);
// POST /api/products/create — crear un nuevo producto en Firestore.
router.post('/create', productsController.create);
// DELETE /api/products/:id — eliminar un producto por ID.
router.delete('/:id', productsController.delete);

export default router;
