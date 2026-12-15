const { Schema, model } = require("mongoose");

// Molde de una reserva: qué datos tiene y de qué tipo son
const reservationSchema = new Schema(
  {
    // Datos de la persona que reserva
    name: {
      type: String,
      required: [true, "El nombre es obligatorio"],
      trim: true, // quita espacios al principio y al final
    },
    email: {
      type: String,
      required: [true, "El email es obligatorio"],
      trim: true,
      lowercase: true, // lo guarda siempre en minúsculas
    },
    phone: {
      type: String,
      trim: true,
    },

    // Datos de la reserva
    date: {
      type: Date, // el día de la reserva
      required: [true, "La fecha es obligatoria"],
    },
    time: {
      type: String, // la hora, por ejemplo "21:30"
      required: [true, "La hora es obligatoria"],
    },
    guests: {
      type: Number, // número de personas
      required: [true, "El número de personas es obligatorio"],
      min: [1, "Mínimo 1 persona"],
      max: [10, "Máximo 10 personas por reserva"],
    },
    notes: {
      type: String, // peticiones especiales: cumpleaños, alergias...
      trim: true,
    },

    // Estado de la reserva (lo cambia el bar desde su panel)
    status: {
      type: String,
      enum: ["pendiente", "confirmada", "cancelada"], // solo puede ser uno de estos
      default: "pendiente", // toda reserva nueva empieza como pendiente
    },
  },
  {
    timestamps: true, // añade solas las fechas createdAt y updatedAt
  }
);

const Reservation = model("Reservation", reservationSchema);

module.exports = Reservation;