const app = require('./app');

app.locals.bootstrapEntry = 'src/index.js';

const port = Number(process.env.PORT ?? 3000);
const server = app.listen(port, () => {
  console.log(`Listening on port ${server.address().port}`);
});
