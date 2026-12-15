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
      // Los tipos de cóctel de la carta
      enum: ["clásicos", "de autor", "aperitivos", "sin alcohol"],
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