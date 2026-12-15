const { Schema, model } = require("mongoose");

// Molde de un cóctel de la carta
const cocktailSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "El nombre del cóctel es obligatorio"],
      trim: true,
    },
    description: {
      type: String, // la historia o descripción del cóctel
      trim: true,
    },
    ingredients: {
      type: [String], // una lista de textos: ["Ginebra", "Limón", "Azúcar"]
      default: [],
    },
    price: {
      type: Number,
      required: [true, "El precio es obligatorio"],
      min: [0, "El precio no puede ser negativo"],
    },
    category: {
      type: String,
      enum: ["clásicos", "de la casa", "sin alcohol"], // las secciones de la carta
      default: "clásicos",
    },
    image: {
      type: String, // la URL de la foto del cóctel
    },
    available: {
      type: Boolean, // false = no se muestra en la carta (por ejemplo, si se acaba un ingrediente)
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Cocktail = model("Cocktail", cocktailSchema);

module.exports = Cocktail;s