const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/auth.controller');

// 🔹 GET todos los usuarios
router.get('/', AuthController.getAll);

// 🔹 POST registro o login directo en /auth
router.post('/', AuthController.auth);

// 🔹 GET por ID
router.get('/:id', AuthController.getById);

// 🔹 PUT actualizar
router.put('/:id', AuthController.update);

// 🔹 DELETE eliminar
router.delete('/:id', AuthController.delete);

module.exports = router;