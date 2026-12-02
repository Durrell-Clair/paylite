const express = require('express');
const app = express();

// Pour la reception et la lecture des requêtes JSON
app.use(express.json({ limit: '10kb'}));

//vérification de la disponibilité du service
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'ok',
        service: 'auth-service'
    });
});

module.exports = app