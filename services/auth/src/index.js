const app = require("./app");

const config = require('./config');

app.listen(config.port, () => {
    console.log(`Auth Service démaré sur le port ${config.port}`);
});