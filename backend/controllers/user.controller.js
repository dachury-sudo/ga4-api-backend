const User = require('../models/User');


const getUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};


const getUserById = async (req, res) => {
  const user = await User.findById(req.params.id);
  res.json(user);
};


const createUser = async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.json({
    message: 'Usuario creado correctamente',
    user
  });
};


const updateUser = async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json({
    message: 'Usuario actualizado',
    user
  });
};


const deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: 'Usuario eliminado correctamente' });
};

module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};