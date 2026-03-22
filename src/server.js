const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');
const articleRoutes = require('./routes/articles');

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Documentation Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
app.use('/api/articles', articleRoutes);

// Connexion MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connecté');
    app.listen(process.env.PORT, () => {
     console.log(`Serveur sur http://localhost:${process.env.PORT}`);
console.log(`Swagger sur http://localhost:${process.env.PORT}/api-docs`);
    });
  })
  .catch(err => console.error(' Erreur MongoDB:', err));
