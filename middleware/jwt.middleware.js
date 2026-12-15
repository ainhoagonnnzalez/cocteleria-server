const jwt = require("jsonwebtoken");

// Guardia de las rutas privadas: comprueba que la petición trae un token válido
function isAuthenticated(req, res, next) {
  try {
    // 1. El token llega en la cabecera "Authorization" así: "Bearer eyJhbGci..."
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Necesitas iniciar sesión" });
    }

    // 2. Separamos la palabra "Bearer" del token y nos quedamos con el token
    const token = authHeader.split(" ")[1];

    // 3. Comprobamos que el token sea auténtico y no haya caducado
    //    Si es falso o ha caducado, jwt.verify lanza un error y saltamos al catch
    const payload = jwt.verify(token, process.env.TOKEN_SECRET);

    // 4. Guardamos los datos del usuario para que las rutas puedan usarlos
    req.payload = payload;

    // 5. Todo bien: dejamos pasar a la ruta
    next();
  } catch (error) {
    return res.status(401).json({ message: "Sesión no válida o caducada. Vuelve a iniciar sesión" });
  }
}

module.exports = { isAuthenticated };