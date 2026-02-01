const express = require('express');
const db = require('../database/db');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();

// Lister les outils
router.get('/', (req, res) => {
  db.all('SELECT * FROM outils', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Ajouter un outil (admin)
router.post('/', authMiddleware, (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Accès refusé' });
  const { name, description, logo, link } = req.body;
  db.run(
    `INSERT INTO tools (name, description, logo, link) VALUES (?,?,?,?)`,
    [name, description, logo, link],
    function (err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ id: this.lastID, name, description, logo, link });
    }
  );
});

// Modifier un outil (admin)
router.put('/:id', authMiddleware, (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Accès refusé' });
  const { name, description, logo, link } = req.body;
  db.run(
    `UPDATE tools SET name=?, description=?, logo=?, link=? WHERE id=?`,
    [name, description, logo, link, req.params.id],
    function (err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ updated: this.changes });
    }
  );
});

// Supprimer un outil (admin)
router.delete('/:id', authMiddleware, (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Accès refusé' });
  db.run(`DELETE FROM tools WHERE id=?`, [req.params.id], function (err) {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
});

module.exports = router;
