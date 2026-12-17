// Script para llenar la carta con cócteles de ejemplo.
// OJO: borra los cócteles que haya y mete estos.
require("dotenv").config();
const mongoose = require("mongoose");
const Cocktail = require("../models/Cocktail.model");

const cocteles = [
  // ===== CLÁSICOS =====
  {
    name: "Tequila Sunrise",
    description: "Años 70. Tequila, naranja y granadina que cae al fondo como un amanecer.",
    ingredients: ["Tequila", "Zumo de naranja", "Granadina"],
    price: 11,
    category: "clásicos",
    image: "/images/cocteles/tequila-sunrise.jpg",
  },
  {
    name: "Long Island Iced Tea",
    description: "Años 70. Parece un té helado, pero no lo es. Intenso y refrescante.",
    ingredients: ["Vodka", "Ginebra", "Ron", "Tequila", "Triple seco", "Limón", "Cola"],
    price: 13,
    category: "clásicos",
    image: "/images/cocteles/long-island.jpg",
  },
  {
    name: "Espresso Martini",
    description: "Años 80. Café recién hecho, vodka y una espuma cremosa.",
    ingredients: ["Vodka", "Licor de café", "Espresso", "Sirope de azúcar"],
    price: 12,
    category: "clásicos",
    image: "/images/cocteles/espresso-martini.jpg",
  },
  {
    name: "Cosmopolitan",
    description: "Años 90. Rosa, cítrico y elegante, el cóctel de la gran ciudad.",
    ingredients: ["Vodka cítrico", "Triple seco", "Zumo de arándanos", "Zumo de lima"],
    price: 12,
    category: "clásicos",
    image: "/images/cocteles/cosmopolitan.jpg",
  },
  {
    name: "Mojito",
    description: "Años 2000. Hierbabuena, lima y ron blanco. El verano en un vaso.",
    ingredients: ["Ron blanco", "Hierbabuena", "Lima", "Azúcar", "Soda"],
    price: 10,
    category: "clásicos",
    image: "/images/cocteles/mojito.jpg",
  },
  {
    name: "Penicillin",
    description: "Años 2000. Whisky, jengibre y miel con un final ahumado.",
    ingredients: ["Whisky escocés", "Zumo de limón", "Miel", "Jengibre"],
    price: 13,
    category: "clásicos",
    image: "/images/cocteles/penicillin.jpg",
  },
  {
    name: "Dry Martini",
    description: "Ginebra, un toque de vermut seco y piel de limón. Elegancia sin adornos.",
    ingredients: ["Ginebra", "Vermut seco", "Piel de limón"],
    price: 12,
    category: "clásicos",
    image: "/images/cocteles/martini.jpg",
  },

  // ===== DE AUTOR =====
  {
    name: "Midnight Old Fashioned",
    description: "Inspirado en los 70. Bourbon, arce ahumado y un toque de chocolate.",
    ingredients: ["Bourbon", "Sirope de arce ahumado", "Bitter de chocolate", "Piel de naranja"],
    price: 14,
    category: "de autor",
    image: "/images/cocteles/midnight-old-fashioned.jpg",
  },
  {
    name: "Velvet Bramble",
    description: "Inspirado en los 80. Ginebra, mora y limón sobre hielo picado.",
    ingredients: ["Ginebra", "Licor de mora", "Zumo de limón", "Sirope de vainilla"],
    price: 13,
    category: "de autor",
    image: "/images/cocteles/velvet-bramble.jpg",
  },
  {
    name: "Rouge 1990",
    description: "Inspirado en los 90. Vodka, frambuesa y un toque de rosa.",
    ingredients: ["Vodka", "Frambuesa", "Agua de rosas", "Zumo de lima"],
    price: 13,
    category: "de autor",
    image: "/images/cocteles/rouge-1990.jpg",
  },

  // ===== APERITIVOS =====
  {
    name: "Negroni",
    description: "Amargo, intenso y equilibrado a partes iguales.",
    ingredients: ["Ginebra", "Bitter rojo", "Vermut rojo", "Piel de naranja"],
    price: 11,
    category: "aperitivos",
    image: "/images/cocteles/negroni.jpg",
  },
  {
    name: "Americano",
    description: "El primo ligero del Negroni, con soda.",
    ingredients: ["Bitter rojo", "Vermut rojo", "Soda"],
    price: 9,
    category: "aperitivos",
    image: "/images/cocteles/americano.jpg",
  },
  {
    name: "Spritz",
    description: "Años 2000. Burbujas, naranja amarga y tardes que no acaban.",
    ingredients: ["Aperitivo de naranja", "Prosecco", "Soda"],
    price: 9,
    category: "aperitivos",
    image: "/images/cocteles/spritz.jpg",
  },

  // ===== SIN ALCOHOL =====
  {
    name: "Midnight Garden",
    description: "Pomelo, romero y tónica. Fresco y con burbujas.",
    ingredients: ["Zumo de pomelo", "Sirope de romero", "Tónica"],
    price: 8,
    category: "sin alcohol",
    image: "/images/cocteles/midnight-garden.jpg",
  },
  {
    name: "Velvet Ginger",
    description: "Manzana, jengibre y lima, todo el sabor sin alcohol.",
    ingredients: ["Zumo de manzana", "Jengibre", "Zumo de lima", "Soda"],
    price: 8,
    category: "sin alcohol",
    image: "/images/cocteles/velvet-ginger.jpg",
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