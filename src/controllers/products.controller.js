// [Req #5] Controlador de productos — capa intermedia entre rutas y servicios (sin lógica de negocio directa).
import { productsService } from '../services/products.service.js';

export const productsController = {
  async getAll(req, res, next) {
    try {
      const products = await productsService.getAllProducts();

      return res.status(200).json({
        success: true,
        data: products,
      });
    } catch (error) {
      next(error);
    }
  },

  async getById(req, res, next) {
    try {
      const product = await productsService.getProductById(req.params.id);

      return res.status(200).json({
        success: true,
        data: product,
      });
    } catch (error) {
      next(error);
    }
  },

  async create(req, res, next) {
    try {
      const product = await productsService.createProduct(req.body);

      return res.status(201).json({
        success: true,
        message: 'Producto creado correctamente',
        data: product,
      });
    } catch (error) {
      next(error);
    }
  },

  async delete(req, res, next) {
    try {
      const result = await productsService.deleteProduct(req.params.id);

      return res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  },
};
