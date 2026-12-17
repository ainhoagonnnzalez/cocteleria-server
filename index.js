// 1. Cargamos las variables del archivo .env
require("dotenv").config();

// 2. Importamos las librerías
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

// 3. Creamos la aplicación de Express
const app = express();

// 4. Middlewares: se ejecutan en todas las peticiones antes de llegar a las rutas
app.use(cors());
app.use(express.json());

// 5. Conexión con MongoDB
// En Vercel el servidor se enciende y se apaga solo, y puede haber varias copias a la vez.
// Por eso no nos conectamos una sola vez al arrancar: antes de cada petición comprobamos
// que hay conexión y, si no la hay, nos conectamos (o esperamos a la conexión en curso).
let conexionEnCurso = null;

async function conectarDB() {
  // readyState 1 = conectado: no hay que hacer nada
  if (mongoose.connection.readyState === 1) return;

  // Si nadie está conectando ya, empezamos nosotros
  if (!conexionEnCurso) {
    conexionEnCurso = mongoose
      .connect(process.env.MONGODB_URI)
      .then((x) => {
        console.log(`Conectado a MongoDB. Base de datos: "${x.connections[0].name}"`);
      })
      .catch((error) => {
        conexionEnCurso = null; // así la próxima petición lo vuelve a intentar
        throw error;
      });
  }

  await conexionEnCurso;
}

// Middleware: se ejecuta antes de todas las rutas
app.use(async (req, res, next) => {
  try {
    await conectarDB();
    next();
  } catch (error) {
    console.error("Error al conectar con MongoDB:", error.message);
    res.status(503).json({ message: "No hay conexión con la base de datos. Inténtalo en un momento." });
  }
});

// 6. Ruta de prueba
app.get("/", (req, res) => {
  res.json({ message: "Servidor de la coctelería funcionando" });
});

// 7. Rutas de la API
const reservationRoutes = require("./routes/reservation.routes");
app.use("/api/reservations", reservationRoutes);

const authRoutes = require("./routes/auth.routes");
app.use("/api/auth", authRoutes);

const cocktailRoutes = require("./routes/cocktail.routes");
app.use("/api/cocktails", cocktailRoutes);

const userRoutes = require("./routes/user.routes");
app.use("/api/users", userRoutes);

// 8. Gestor de errores: aquí llegan todos los next(error)
app.use((error, req, res, next) => {
  console.error("Error:", error.message);

  // Faltan datos o no cumplen las reglas del modelo (por ejemplo, falta el nombre)
  if (error.name === "ValidationError") {
    return res.status(400).json({ message: error.message });
  }

  // El id de la URL no tiene el formato de MongoDB (por ejemplo, "EL_ID")
  if (error.name === "CastError") {
    return res.status(400).json({ message: "Id no válido" });
  }

  // Cualquier otro error: es culpa del servidor
  res.status(500).json({ message: "Error interno del servidor" });
});

// 9. Ponemos el servidor a escuchar
const PORT = process.env.PORT || 5005;

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});