const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Import des routes
const authRoutes = require('./routes/auth');
const outilsRoutes = require('./routes/outils');

app.use('/auth', authRoutes);
app.use('/outils', outilsRoutes);

app.get('/', (req, res) => {
  res.send('API backend opérationnelle !');
});

app.listen(4000, () => console.log('✅ Backend démarré sur http://localhost:4000'));
