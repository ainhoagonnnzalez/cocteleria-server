const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User.model");
const { isAuthenticated } = require("../middleware/jwt.middleware");

// POST /api/auth/login → el bar inicia sesión
router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Escribe tu email y tu contraseña" });
    }

    const usuario = await User.findOne({ email: email.toLowerCase() });
    if (!usuario) {
      return res.status(401).json({ message: "Email o contraseña incorrectos" });
    }

    const passwordCorrecta = await bcrypt.compare(password, usuario.password);
    if (!passwordCorrecta) {
      return res.status(401).json({ message: "Email o contraseña incorrectos" });
    }

    const payload = {
      _id: usuario._id,
      name: usuario.name,
      email: usuario.email,
    };

    const authToken = jwt.sign(payload, process.env.TOKEN_SECRET, {
      algorithm: "HS256",
      expiresIn: "6h",
    });

    res.status(200).json({ authToken });
  } catch (error) {
    next(error);
  }
});

// GET /api/auth/verify → comprueba si el token sigue siendo válido
// isAuthenticated va EN MEDIO: primero actúa el guardia y, si deja pasar, se ejecuta la ruta
router.get("/verify", isAuthenticated, (req, res) => {
  // Si llegamos aquí, el token es válido y req.payload tiene los datos del usuario
  res.status(200).json(req.payload);
});

module.exports = router;