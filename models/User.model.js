const { Schema, model } = require("mongoose");

// Molde del usuario del bar (el que entra al panel privado)
const userSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "El nombre es obligatorio"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "El email es obligatorio"],
      unique: true, // no puede haber dos usuarios con el mismo email
      trim: true,
      lowercase: true,
    },
    password: {
      type: String, // aquí NO se guarda la contraseña tal cual, sino cifrada con bcrypt
      required: [true, "La contraseña es obligatoria"],
    },
  },
  {
    timestamps: true,
  }
);

const User = model("User", userSchema);

module.exports = User;