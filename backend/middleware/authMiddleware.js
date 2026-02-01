const jwt = require('jsonwebtoken');
const SECRET = "super_secret_key";

function authMiddleware(req, res, next) {
  const authHeader = req.headers["authorization"];
  if (!authHeader) return res.status(403).json({ error: "Token manquant" });
  try {
    req.user = jwt.verify(authHeader.split(" ")[1], SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Token invalide" });
  }
}

module.exports = authMiddleware;
