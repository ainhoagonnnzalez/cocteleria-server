const router = require("express").Router();
const bcrypt = require("bcryptjs");
const User = require("../models/User.model");
const { isAuthenticated } = require("../middleware/jwt.middleware");

// Todas las rutas de este archivo son privadas.
// En vez de poner isAuthenticated en cada una, lo ponemos UNA vez para todo el router:
router.use(isAuthenticated);

// GET /api/users → ver el equipo
router.get("/", async (req, res, next) => {
  try {
    // .select("-password") = traer todo MENOS la contraseña (nunca se envía al frontend)
    const usuarios = await User.find().select("-password").sort({ name: 1 });
    res.json(usuarios);
  } catch (error) {
    next(error);
  }
});

// POST /api/users → crear una cuenta para alguien del equipo
router.post("/", async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // 1. Comprobamos que lleguen todos los datos
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Nombre, email y contraseña son obligatorios" });
    }

    // 2. Contraseña con un mínimo de seguridad
    if (password.length < 8) {
      return res.status(400).json({ message: "La contraseña debe tener al menos 8 caracteres" });
    }

    // 3. Que no exista ya alguien con ese email
    const existe = await User.findOne({ email: email.toLowerCase() });
    if (existe) {
      return res.status(400).json({ message: "Ya existe un usuario con ese email" });
    }

    // 4. Ciframos la contraseña, igual que en el script
    const salt = await bcrypt.genSalt(10);
    const passwordCifrada = await bcrypt.hash(password, salt);

    // 5. Creamos el usuario
    const nuevoUsuario = await User.create({
      name,
      email,
      password: passwordCifrada,
    });

    // 6. Respondemos SIN la contraseña
    res.status(201).json({
      _id: nuevoUsuario._id,
      name: nuevoUsuario.name,
      email: nuevoUsuario.email,
    });
  } catch (error) {
    next(error);
  }
});

// DELETE /api/users/:id → borrar una cuenta del equipo
router.delete("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    // No dejamos que alguien se borre a sí mismo (se quedaría sin acceso al panel)
    // req.payload._id es el id de quien ha hecho login (lo guardó el guardia)
    if (id === req.payload._id) {
      return res.status(400).json({ message: "No puedes borrar tu propia cuenta" });
    }

    const usuarioBorrado = await User.findByIdAndDelete(id);

    if (!usuarioBorrado) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    res.json({ message: "Usuario borrado" });
  } catch (error) {
    next(error);
  }
});

module.exports = router;