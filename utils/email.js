const nodemailer = require("nodemailer");

// Nombre provisional del bar (lo cambiaremos cuando lo decidas)
const NOMBRE_BAR = "The Midnight Lounge";

// 1. El "cartero": la conexión con Gmail usando los datos del .env
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Función auxiliar: convierte la fecha en texto bonito, por ejemplo "sábado, 20 de diciembre"
function formatearFecha(fecha) {
  return new Date(fecha).toLocaleDateString("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC", // las fechas se guardan a las 00:00 UTC; así no se nos cambia el día
  });
}

// Función auxiliar: envía un email y, si falla, solo lo apunta en la terminal.
// Así un fallo del email NUNCA impide que la reserva se guarde.
async function enviar(para, asunto, html) {
  try {
    await transporter.sendMail({
      from: `"${NOMBRE_BAR}" <${process.env.EMAIL_USER}>`,
      to: para,
      subject: asunto,
      html: html,
    });
    console.log(`Email enviado a ${para}`);
  } catch (error) {
    console.error("No se pudo enviar el email:", error.message);
  }
}

// 2. Email cuando el cliente hace la reserva (queda pendiente)
async function emailReservaRecibida(reserva) {
  const html = `
    <h2>Hola, ${reserva.name}</h2>
    <p>Hemos recibido tu reserva en <strong>${NOMBRE_BAR}</strong>:</p>
    <ul>
      <li><strong>Día:</strong> ${formatearFecha(reserva.date)}</li>
      <li><strong>Hora:</strong> ${reserva.time}</li>
      <li><strong>Personas:</strong> ${reserva.guests}</li>
    </ul>
    <p>Te escribiremos de nuevo en cuanto la confirmemos.</p>
  `;
  await enviar(reserva.email, "Hemos recibido tu reserva", html);
}

// 3. Email cuando el bar confirma o cancela la reserva
async function emailCambioEstado(reserva) {
  let asunto;
  let mensaje;

  if (reserva.status === "confirmada") {
    asunto = "Tu reserva está confirmada";
    mensaje = "¡Tu mesa te espera! Nos vemos pronto.";
  } else if (reserva.status === "cancelada") {
    asunto = "Tu reserva ha sido cancelada";
    mensaje = "Sentimos no poder recibirte esta vez. Esperamos verte en otra ocasión.";
  } else {
    return; // si vuelve a "pendiente", no enviamos nada
  }

  const html = `
    <h2>Hola, ${reserva.name}</h2>
    <p>${mensaje}</p>
    <ul>
      <li><strong>Día:</strong> ${formatearFecha(reserva.date)}</li>
      <li><strong>Hora:</strong> ${reserva.time}</li>
      <li><strong>Personas:</strong> ${reserva.guests}</li>
    </ul>
    <p>${NOMBRE_BAR}</p>
  `;
  await enviar(reserva.email, asunto, html);
}

module.exports = { emailReservaRecibida, emailCambioEstado };