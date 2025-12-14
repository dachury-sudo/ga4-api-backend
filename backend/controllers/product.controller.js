const Product = require('../models/Product');

class ProductController {

  static async getAll(req, res) {
    const products = await Product.find();
    res.json(products);
  }

  static async getById(req, res) {
    try {
      const product = await Product.findById(req.params.id);
      if (!product) return res.status(404).json({ message: 'Producto no encontrado' });
      res.json(product);
    } catch (error) {
      res.status(400).json({ message: 'ID inválido' });
    }
  }

  static async create(req, res) {
    const product = new Product(req.body);
    await product.save();
    res.json({ message: 'Producto creado correctamente', product });
  }

  static async update(req, res) {
    try {
      const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
      if (!product) return res.status(404).json({ message: 'Producto no encontrado' });
      res.json({ message: 'Producto actualizado', product });
    } catch (error) {
      res.status(400).json({ message: 'ID inválido' });
    }
  }

  static async delete(req, res) {
    try {
      const product = await Product.findByIdAndDelete(req.params.id);
      if (!product) return res.status(404).json({ message: 'Producto no encontrado' });
      res.json({ message: 'Producto eliminado correctamente' });
    } catch (error) {
      res.status(400).json({ message: 'ID inválido' });
    }
  }
}

module.exports = ProductController;