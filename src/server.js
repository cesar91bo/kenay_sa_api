const { createApp } = require('./app');
const { port } = require('./config/env');
const { info } = require('./libs/logger');

const app = createApp();

app.listen(port, () => {
  info(`Servidor corriendo en http://localhost:${port}`);
});
