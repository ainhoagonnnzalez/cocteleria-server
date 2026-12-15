// Script para llenar la carta con cócteles de ejemplo.
// OJO: borra los cócteles que haya y mete estos. Se ejecuta desde la terminal.
require("dotenv").config();
const mongoose = require("mongoose");
const Cocktail = require("../models/Cocktail.model");

const cocteles = [
  // ===== CLÁSICOS =====
  {
    name: "Old Fashioned",
    description: "El cóctel más antiguo de la carta: whisky, un toque dulce y amargo, y nada más.",
    ingredients: ["Bourbon", "Azúcar", "Angostura", "Piel de naranja"],
    price: 11,
    category: "clásicos",
  },
  {
    name: "Bee's Knees",
    description: "Nació durante la Ley Seca: la miel y el limón disimulaban la ginebra de contrabando.",
    ingredients: ["Ginebra", "Miel", "Zumo de limón"],
    price: 10,
    category: "clásicos",
  },
  {
    name: "Sidecar",
    description: "Elegante y cítrico, con el azúcar en el borde de la copa.",
    ingredients: ["Coñac", "Triple seco", "Zumo de limón"],
    price: 12,
    category: "clásicos",
  },
  {
    name: "French 75",
    description: "Burbujas y ginebra. Su nombre viene de un cañón de la Primera Guerra Mundial.",
    ingredients: ["Ginebra", "Zumo de limón", "Azúcar", "Champán"],
    price: 13,
    category: "clásicos",
  },
  {
    name: "Mary Pickford",
    description: "Dedicado a la estrella del cine mudo. Afrutado y de color rosa.",
    ingredients: ["Ron blanco", "Zumo de piña", "Marrasquino", "Granadina"],
    price: 11,
    category: "clásicos",
  },
  {
    name: "The Last Word",
    description: "Herbal y equilibrado, a partes iguales. Un clásico redescubierto.",
    ingredients: ["Ginebra", "Chartreuse verde", "Marrasquino", "Zumo de lima"],
    price: 13,
    category: "clásicos",
  },
  {
    name: "Hanky Panky",
    description: "Creado por una de las primeras grandes bartenders de la historia.",
    ingredients: ["Ginebra", "Vermut rojo", "Fernet"],
    price: 11,
    category: "clásicos",
  },
  {
    name: "Manhattan",
    description: "Whisky, vermut y unas gotas de amargo. Intenso y sin prisas.",
    ingredients: ["Whisky de centeno", "Vermut rojo", "Angostura"],
    price: 12,
    category: "clásicos",
  },

  // ===== DE LA CASA =====
  {
    name: "Humo de Jazz",
    description: "Nuestra firma: ahumado, profundo y con un final de naranja amarga.",
    ingredients: ["Mezcal", "Vermut rojo", "Licor de naranja", "Bitter de chocolate"],
    price: 14,
    category: "de la casa",
  },
  {
    name: "Ley Seca",
    description: "Un homenaje a los años en que beber era un secreto.",
    ingredients: ["Bourbon", "Sirope de arce", "Zumo de limón", "Clara de huevo"],
    price: 13,
    category: "de la casa",
  },

  // ===== SIN ALCOHOL =====
  {
    name: "Charlestón",
    description: "Fresco y con burbujas, para bailar toda la noche.",
    ingredients: ["Zumo de pomelo", "Sirope de romero", "Tónica"],
    price: 8,
    category: "sin alcohol",
  },
  {
    name: "Gatsby sin prisa",
    description: "Todo el glamour, cero alcohol.",
    ingredients: ["Zumo de manzana", "Jengibre", "Zumo de limón", "Soda"],
    price: 8,
    category: "sin alcohol",
  },
];

async function sembrar() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Conectado a MongoDB");

    // 1. Borramos los cócteles que hubiera (así no se repiten si lo ejecutas dos veces)
    await Cocktail.deleteMany({});

    // 2. Metemos todos los de la lista de golpe
    const creados = await Cocktail.insertMany(cocteles);
    console.log(`${creados.length} cócteles añadidos a la carta`);
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

sembrar();