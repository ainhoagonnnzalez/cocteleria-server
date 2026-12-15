const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User.model");

// POST /api/auth/login → el bar inicia sesión
router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // 1. Comprobamos que lleguen los dos datos
    if (!email || !password) {
      return res.status(400).json({ message: "Escribe tu email y tu contraseña" });
    }

    // 2. Buscamos el usuario por email
    const usuario = await User.findOne({ email: email.toLowerCase() });
    if (!usuario) {
      // No decimos "el email no existe" para no dar pistas a quien intente entrar
      return res.status(401).json({ message: "Email o contraseña incorrectos" });
    }

    // 3. Comparamos la contraseña escrita con la cifrada de la base de datos
    const passwordCorrecta = await bcrypt.compare(password, usuario.password);
    if (!passwordCorrecta) {
      return res.status(401).json({ message: "Email o contraseña incorrectos" });
    }

    // 4. Preparamos los datos que irán dentro del token (nunca la contraseña)
    const payload = {
      _id: usuario._id,
      name: usuario.name,
      email: usuario.email,
    };

    // 5. Creamos el token, firmado con nuestra clave secreta del .env
    const authToken = jwt.sign(payload, process.env.TOKEN_SECRET, {
      algorithm: "HS256",
      expiresIn: "6h", // pasadas 6 horas hay que volver a iniciar sesión
    });

    // 6. Se lo enviamos al frontend
    res.status(200).json({ authToken });
  } catch (error) {
    next(error);
  }
});

module.exports = router;