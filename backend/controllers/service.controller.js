const Service = require('../models/Service');

class ServiceController {
  static async getAll(req, res) {
    const services = await Service.find();
    res.json(services);
  }

  static async getById(req, res) {
    try {
      const service = await Service.findById(req.params.id);
      if (!service) return res.status(404).json({ message: 'Servicio no encontrado' });
      res.json(service);
    } catch (error) {
      res.status(400).json({ message: 'ID inválido' });
    }
  }

  static async create(req, res) {
    const service = new Service(req.body);
    await service.save();
    res.json({ message: 'Servicio creado correctamente', service });
  }

  static async update(req, res) {
    try {
      const service = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true });
      if (!service) return res.status(404).json({ message: 'Servicio no encontrado' });
      res.json({ message: 'Servicio actualizado', service });
    } catch (error) {
      res.status(400).json({ message: 'ID inválido' });
    }
  }

  static async delete(req, res) {
    try {
      const service = await Service.findByIdAndDelete(req.params.id);
      if (!service) return res.status(404).json({ message: 'Servicio no encontrado' });
      res.json({ message: 'Servicio eliminado correctamente' });
    } catch (error) {
      res.status(400).json({ message: 'ID inválido' });
    }
  }
}

module.exports = ServiceController;