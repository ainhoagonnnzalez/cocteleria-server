const router = require("express").Router();
const Cocktail = require("../models/Cocktail.model");
const { isAuthenticated } = require("../middleware/jwt.middleware");

// RUTA PÚBLICA (la carta de la web) 

// GET /api/cocktails → la carta: solo los cócteles disponibles
router.get("/", async (req, res, next) => {
  try {
    const cocteles = await Cocktail.find({ available: true }).sort({ category: 1, name: 1 });

    // Caché: Vercel guarda esta respuesta 60 segundos y se la da al siguiente visitante
    // sin preguntar a la base de datos. Si cambias la carta en el panel,
    // la web pública tarda como mucho un minuto en enterarse.
    res.set("Cache-Control", "public, s-maxage=60, stale-while-revalidate=300");

    res.json(cocteles);
  } catch (error) {
    next(error);
  }
});

//RUTAS PRIVADAS (panel del bar)

// GET /api/cocktails/all → todos los cócteles, también los ocultos
router.get("/all", isAuthenticated, async (req, res, next) => {
  try {
    const cocteles = await Cocktail.find().sort({ category: 1, name: 1 });
    res.json(cocteles);
  } catch (error) {
    next(error);
  }
});

// POST /api/cocktails → crear un cóctel nuevo
router.post("/", isAuthenticated, async (req, res, next) => {
  try {
    const { name, description, ingredients, price, category, image, available } = req.body;

    const nuevoCoctel = await Cocktail.create({
      name, description, ingredients, price, category, image, available,
    });

    res.status(201).json(nuevoCoctel);
  } catch (error) {
    next(error);
  }
});

// PUT /api/cocktails/:id → editar un cóctel
router.put("/:id", isAuthenticated, async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, description, ingredients, price, category, image, available } = req.body;

    const coctelActualizado = await Cocktail.findByIdAndUpdate(
      id,
      { name, description, ingredients, price, category, image, available },
      { new: true, runValidators: true } // runValidators: aplica las reglas del modelo también al editar
    );

    if (!coctelActualizado) {
      return res.status(404).json({ message: "Cóctel no encontrado" });
    }

    res.json(coctelActualizado);
  } catch (error) {
    next(error);
  }
});

// DELETE /api/cocktails/:id → borrar un cóctel
router.delete("/:id", isAuthenticated, async (req, res, next) => {
  try {
    const { id } = req.params;

    const coctelBorrado = await Cocktail.findByIdAndDelete(id);

    if (!coctelBorrado) {
      return res.status(404).json({ message: "Cóctel no encontrado" });
    }

    res.json({ message: "Cóctel borrado" });
  } catch (error) {
    next(error);
  }
});

module.exports = router;