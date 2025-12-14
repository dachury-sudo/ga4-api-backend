const User = require('../models/User');

class AuthController {


  static async getAll(req, res) {
    const users = await User.find();
    res.json(users);
  }

  
  static async auth(req, res) {
    const { email, password, name, role } = req.body;

    
    if (name && role) {
      const user = new User({ name, email, password, role });
      await user.save();
      return res.json({ message: 'Usuario registrado correctamente', user });
    }

    
    const user = await User.findOne({ email });
    if (!user || user.password !== password) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }
    res.json({ message: 'Autenticación exitosa', user });
  }

  
  static async update(req, res) {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });
    res.json({ message: 'Usuario actualizado', user });
  }

 
  static async delete(req, res) {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });
    res.json({ message: 'Usuario eliminado correctamente' });
  }

  
  static async getById(req, res) {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });
    res.json(user);
  }
}

module.exports = AuthController;