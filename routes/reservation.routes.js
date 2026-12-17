const router = require("express").Router();
const Reservation = require("../models/Reservation.model");
const { isAuthenticated } = require("../middleware/jwt.middleware");
const { emailReservaRecibida, emailCambioEstado } = require("../utils/email");

// Configuración del bar
const HORAS_DISPONIBLES = [
  "19:00", "19:30", "20:00", "20:30", "21:00",
  "21:30", "22:00", "22:30", "23:00", "23:30",
];
const AFORO_POR_TURNO = 30;

// Función auxiliar: cuenta cuántas personas hay reservadas un día a una hora
async function contarPersonas(date, time) {
  const reservasDelTurno = await Reservation.find({
    date: new Date(date),
    time: time,
    status: { $ne: "cancelada" },
  });

  let personas = 0;
  reservasDelTurno.forEach((reserva) => {
    personas += reserva.guests;
  });

  return personas;
}

// ============ RUTAS PÚBLICAS (clientes) ============

// GET /api/reservations/availability?date=2026-12-20&guests=4
router.get("/availability", async (req, res, next) => {
  try {
    const { date, guests } = req.query;

    if (!date || !guests) {
      return res.status(400).json({ message: "Faltan la fecha o el número de personas" });
    }

    // UNA sola consulta: todas las reservas de ese día (menos las canceladas).
    // Antes hacíamos una consulta por cada hora (10 viajes a la base de datos).
    const reservasDelDia = await Reservation.find({
      date: new Date(date),
      status: { $ne: "cancelada" },
    });

    // Para cada hora, sumamos las personas de las reservas de esa hora
    const disponibilidad = HORAS_DISPONIBLES.map((time) => {
      const personasReservadas = reservasDelDia
        .filter((reserva) => reserva.time === time)
        .reduce((total, reserva) => total + reserva.guests, 0);

      const sitiosLibres = AFORO_POR_TURNO - personasReservadas;

      return {
        time: time,
        available: sitiosLibres >= Number(guests),
        freeSeats: sitiosLibres,
      };
    });

    res.json(disponibilidad);
  } catch (error) {
    next(error);
  }
});

// POST /api/reservations → un cliente crea una reserva
router.post("/", async (req, res, next) => {
  try {
    const { name, email, phone, date, time, guests, notes } = req.body;

    const hoy = new Date(new Date().toISOString().slice(0, 10));
    if (new Date(date) < hoy) {
      return res.status(400).json({ message: "No se puede reservar en una fecha pasada" });
    }

    if (!HORAS_DISPONIBLES.includes(time)) {
      return res.status(400).json({ message: "Esa hora no está disponible" });
    }

    const personasReservadas = await contarPersonas(date, time);
    if (personasReservadas + Number(guests) > AFORO_POR_TURNO) {
      return res.status(409).json({ message: "No queda sitio a esa hora. Prueba con otra." });
    }

    const nuevaReserva = await Reservation.create({
      name, email, phone, date, time, guests, notes,
    });

    // Enviamos el email de "reserva recibida"
    emailReservaRecibida(nuevaReserva);
    res.status(201).json(nuevaReserva);
  } catch (error) {
    next(error);
  }
});

// RUTAS PRIVADAS (panel del bar)

// GET /api/reservations → el bar ve las reservas (todas, o las de un día con ?date=...)
router.get("/", isAuthenticated, async (req, res, next) => {
  try {
    const { date } = req.query;

    // Si llega una fecha, filtramos por ese día. Si no, las traemos todas.
    const filtro = {};
    if (date) {
      filtro.date = new Date(date);
    }

    // Ordenamos por fecha y, dentro del mismo día, por hora
    const reservas = await Reservation.find(filtro).sort({ date: 1, time: 1 });

    res.json(reservas);
  } catch (error) {
    next(error);
  }
});

// PATCH /api/reservations/:id/status → el bar confirma o cancela una reserva
router.patch("/:id/status", isAuthenticated, async (req, res, next) => {
  try {
    const { id } = req.params; // el id llega en la URL
    const { status } = req.body; // el nuevo estado llega en el body

    // Solo aceptamos estos tres estados
    const estadosValidos = ["pendiente", "confirmada", "cancelada"];
    if (!estadosValidos.includes(status)) {
      return res.status(400).json({ message: "Estado no válido" });
    }

    const reservaActualizada = await Reservation.findByIdAndUpdate(
      id,
      { status: status },
      { new: true } // para que nos devuelva la reserva YA actualizada
    );

    if (!reservaActualizada) {
      return res.status(404).json({ message: "Reserva no encontrada" });
    }

    // Enviamos el email de "confirmada" o "cancelada"
    emailCambioEstado(reservaActualizada);
    res.json(reservaActualizada);
  } catch (error) {
    next(error);
  }
});

// DELETE /api/reservations/:id → el bar borra una reserva
router.delete("/:id", isAuthenticated, async (req, res, next) => {
  try {
    const { id } = req.params;

    const reservaBorrada = await Reservation.findByIdAndDelete(id);

    if (!reservaBorrada) {
      return res.status(404).json({ message: "Reserva no encontrada" });
    }

    res.json({ message: "Reserva borrada" });
  } catch (error) {
    next(error);
  }
});

module.exports = router;