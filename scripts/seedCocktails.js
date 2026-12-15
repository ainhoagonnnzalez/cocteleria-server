// Script para llenar la carta con cócteles de ejemplo.
// OJO: borra los cócteles que haya y mete estos.
require("dotenv").config();
const mongoose = require("mongoose");
const Cocktail = require("../models/Cocktail.model");

const cocteles = [
  // ===== AÑOS 70 =====
  {
    name: "Tequila Sunrise",
    description: "Un amanecer en la copa: naranja arriba y granadina que cae al fondo.",
    ingredients: ["Tequila", "Zumo de naranja", "Granadina"],
    price: 11,
    category: "70s",
  },
  {
    name: "Harvey Wallbanger",
    description: "Un destornillador con un toque de licor de hierbas y vainilla.",
    ingredients: ["Vodka", "Zumo de naranja", "Galliano"],
    price: 11,
    category: "70s",
  },
  {
    name: "Long Island Iced Tea",
    description: "Parece un té helado, pero no lo es. Intenso y refrescante.",
    ingredients: ["Vodka", "Ginebra", "Ron", "Tequila", "Triple seco", "Limón", "Cola"],
    price: 13,
    category: "70s",
  },

  // ===== AÑOS 80 =====
  {
    name: "Espresso Martini",
    description: "Café recién hecho, vodka y una espuma cremosa. Un clásico moderno.",
    ingredients: ["Vodka", "Licor de café", "Espresso", "Sirope de azúcar"],
    price: 12,
    category: "80s",
  },
  {
    name: "Bramble",
    description: "Ginebra y limón con un hilo de licor de mora que tiñe el hielo picado.",
    ingredients: ["Ginebra", "Zumo de limón", "Sirope de azúcar", "Licor de mora"],
    price: 11,
    category: "80s",
  },
  {
    name: "Sex on the Beach",
    description: "Afrutado y veraniego, el favorito de las terrazas de los 80.",
    ingredients: ["Vodka", "Licor de melocotón", "Zumo de naranja", "Zumo de arándanos"],
    price: 11,
    category: "80s",
  },

  // ===== AÑOS 90 =====
  {
    name: "Cosmopolitan",
    description: "Rosa, cítrico y elegante. El cóctel de las noches en la gran ciudad.",
    ingredients: ["Vodka cítrico", "Triple seco", "Zumo de arándanos", "Zumo de lima"],
    price: 12,
    category: "90s",
  },
  {
    name: "Appletini",
    description: "Verde manzana y ácido, en copa de martini.",
    ingredients: ["Vodka", "Licor de manzana verde", "Zumo de limón"],
    price: 11,
    category: "90s",
  },
  {
    name: "Breakfast Martini",
    description: "Ginebra con mermelada de naranja amarga. Un desayuno muy especial.",
    ingredients: ["Ginebra", "Triple seco", "Zumo de limón", "Mermelada de naranja"],
    price: 12,
    category: "90s",
  },

  // ===== AÑOS 2000 =====
  {
    name: "Mojito",
    description: "Hierbabuena, lima y ron blanco. El verano en un vaso.",
    ingredients: ["Ron blanco", "Hierbabuena", "Lima", "Azúcar", "Soda"],
    price: 10,
    category: "2000s",
  },
  {
    name: "Penicillin",
    description: "Whisky, jengibre y miel con un final ahumado.",
    ingredients: ["Whisky escocés", "Zumo de limón", "Miel", "Jengibre", "Whisky ahumado"],
    price: 13,
    category: "2000s",
  },
  {
    name: "Gin Basil Smash",
    description: "Albahaca fresca machacada con ginebra y limón. Verde y aromático.",
    ingredients: ["Ginebra", "Albahaca", "Zumo de limón", "Sirope de azúcar"],
    price: 11,
    category: "2000s",
  },

  // ===== SIN ALCOHOL =====
  {
    name: "Midnight Garden",
    description: "Pomelo, romero y tónica. Fresco y con burbujas.",
    ingredients: ["Zumo de pomelo", "Sirope de romero", "Tónica"],
    price: 8,
    category: "sin alcohol",
  },
  {
    name: "Velvet Ginger",
    description: "Manzana, jengibre y lima, para quien quiere todo el sabor sin alcohol.",
    ingredients: ["Zumo de manzana", "Jengibre", "Zumo de lima", "Soda"],
    price: 8,
    category: "sin alcohol",
  },
];

async function sembrar() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Conectado a MongoDB");

    await Cocktail.deleteMany({});
    const creados = await Cocktail.insertMany(cocteles);
    console.log(`${creados.length} cócteles añadidos a la carta`);
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

sembrar();