const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../database/db');
const router = express.Router();
const SECRET = "super_secret_key";

router.post('/register', (req, res) => {
  const { username, email, password, role } = req.body;
  const hash = bcrypt.hashSync(password, 10);
  db.run(
    `INSERT INTO users (username, email, password, role) VALUES (?,?,?,?)`,
    [username, email, hash, role || "user"],
    function (err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ id: this.lastID, username, email, role: role || "user" });
    }
  );
});


router.post('/login', (req, res) => {
  const { email, password } = req.body;
  db.get(`SELECT * FROM users WHERE email=?`, [email], (err, user) => {
    if (err || !user) return res.status(400).json({ error: "Utilisateur non trouvé" });
    if (!bcrypt.compareSync(password, user.password))
      return res.status(401).json({ error: "Mot de passe incorrect" });

    const token = jwt.sign({ id: user.id, role: user.role }, SECRET, { expiresIn: "2h" });
    res.json({ token, user: { id: user.id, username: user.username, role: user.role } });
  });
});

module.exports = router;
