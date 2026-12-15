// Script para crear el usuario del bar. Se ejecuta UNA sola vez desde la terminal.
require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User.model");

async function crearAdmin() {
  try {
    // 1. Nos conectamos a la base de datos
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Conectado a MongoDB");

    // 2. Comprobamos si ya existe un usuario con ese email
    const existe = await User.findOne({ email: process.env.ADMIN_EMAIL });
    if (existe) {
      console.log("Ese usuario ya existe. No se ha creado otro.");
      return;
    }

    // 3. Ciframos la contraseña con bcrypt
    const salt = await bcrypt.genSalt(10);
    const passwordCifrada = await bcrypt.hash(process.env.ADMIN_PASSWORD, salt);

    // 4. Creamos el usuario con la contraseña cifrada
    await User.create({
      name: "Administración",
      email: process.env.ADMIN_EMAIL,
      password: passwordCifrada,
    });

    console.log("Usuario del bar creado correctamente");
  } catch (error) {
    console.error("Error al crear el usuario:", error.message);
  } finally {
    // 5. Pase lo que pase, cerramos la conexión para que el script termine
    await mongoose.disconnect();
  }
}

crearAdmin();