// [Req #5 / #6] Capa de servicios — valida datos de entrada y conecta controladores con el modelo Firestore.
import { productsModel } from '../models/products.model.js';

export const productsService = {
  async getAllProducts() {
    return productsModel.getAll();
  },

  async getProductById(id) {
    const product = await productsModel.getById(id);

    if (!product) {
      const error = new Error('Producto no encontrado');
      error.statusCode = 404;
      throw error;
    }

    return product;
  },

  async createProduct(productData) {
    const { name, description, price, stock, category } = productData;

    // [Premisa] 400 — validación de campos obligatorios antes de persistir en Firestore.
    if (!name || price === undefined || stock === undefined) {
      const error = new Error('Los campos name, price y stock son obligatorios');
      error.statusCode = 400;
      throw error;
    }

    if (typeof price !== 'number' || price < 0) {
      const error = new Error('El precio debe ser un número mayor o igual a 0');
      error.statusCode = 400;
      throw error;
    }

    if (typeof stock !== 'number' || stock < 0) {
      const error = new Error('El stock debe ser un número mayor o igual a 0');
      error.statusCode = 400;
      throw error;
    }

    return productsModel.create({
      name,
      description: description || '',
      price,
      stock,
      category: category || 'general',
    });
  },

  async deleteProduct(id) {
    const deleted = await productsModel.delete(id);

    if (!deleted) {
      const error = new Error('Producto no encontrado');
      error.statusCode = 404;
      throw error;
    }

    return { message: 'Producto eliminado correctamente' };
  },
};
