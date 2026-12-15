const router = require("express").Router();
const Reservation = require("../models/Reservation.model");

// Configuración del bar
const HORAS_DISPONIBLES = [
  "19:00", "19:30", "20:00", "20:30", "21:00",
  "21:30", "22:00", "22:30", "23:00", "23:30",
];
const AFORO_POR_TURNO = 30; // máximo de personas a la misma hora

// Función auxiliar: cuenta cuántas personas hay reservadas un día a una hora
// La usan las dos rutas, así no repetimos código
async function contarPersonas(date, time) {
  const reservasDelTurno = await Reservation.find({
    date: new Date(date),
    time: time,
    status: { $ne: "cancelada" }, // no contamos las canceladas
  });

  let personas = 0;
  reservasDelTurno.forEach((reserva) => {
    personas += reserva.guests;
  });

  return personas;
}

// GET /api/reservations/availability?date=2026-12-20&guests=4
// → devuelve cada hora del bar y si queda sitio para ese número de personas
router.get("/availability", async (req, res, next) => {
  try {
    // Los datos llegan en la URL, después del "?" (req.query)
    const { date, guests } = req.query;

    if (!date || !guests) {
      return res.status(400).json({ message: "Faltan la fecha o el número de personas" });
    }

    // Recorremos todas las horas y calculamos el sitio libre en cada una
    const disponibilidad = [];

    for (const time of HORAS_DISPONIBLES) {
      const personasReservadas = await contarPersonas(date, time);
      const sitiosLibres = AFORO_POR_TURNO - personasReservadas;

      disponibilidad.push({
        time: time,
        available: sitiosLibres >= Number(guests), // ¿caben estas personas?
        freeSeats: sitiosLibres,
      });
    }

    res.json(disponibilidad);
  } catch (error) {
    next(error);
  }
});

// POST /api/reservations → un cliente crea una reserva
router.post("/", async (req, res, next) => {
  try {
    const { name, email, phone, date, time, guests, notes } = req.body;

    // 1. Que la fecha no sea pasada
    const hoy = new Date(new Date().toISOString().slice(0, 10));
    if (new Date(date) < hoy) {
      return res.status(400).json({ message: "No se puede reservar en una fecha pasada" });
    }

    // 2. Que la hora sea una de las del bar
    if (!HORAS_DISPONIBLES.includes(time)) {
      return res.status(400).json({ message: "Esa hora no está disponible" });
    }

    // 3. Que quede sitio (ahora usamos la función auxiliar)
    const personasReservadas = await contarPersonas(date, time);
    if (personasReservadas + Number(guests) > AFORO_POR_TURNO) {
      return res.status(409).json({ message: "No queda sitio a esa hora. Prueba con otra." });
    }

    // 4. Creamos la reserva
    const nuevaReserva = await Reservation.create({
      name, email, phone, date, time, guests, notes,
    });

    res.status(201).json(nuevaReserva);
  } catch (error) {
    next(error);
  }
});

module.exports = router;