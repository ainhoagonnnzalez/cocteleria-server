const { Schema, model } = require("mongoose");

const cocktailSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "El nombre del cóctel es obligatorio"],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    ingredients: {
      type: [String],
      default: [],
    },
    price: {
      type: Number,
      required: [true, "El precio es obligatorio"],
      min: [0, "El precio no puede ser negativo"],
    },
    category: {
      type: String,
      // Las secciones de la carta: una por década, más los sin alcohol
      enum: ["70s", "80s", "90s", "2000s", "sin alcohol"],
      required: [true, "La categoría es obligatoria"],
    },
    image: {
      type: String,
    },
    available: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Cocktail = model("Cocktail", cocktailSchema);

module.exports = Cocktail;