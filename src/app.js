const express = require('express');

const app = express();

app.get('/', (_request, response) => {
  const bootstrapEntry = app.locals.bootstrapEntry;
  response.json({
    entry: bootstrapEntry ?? 'src/app.js',
    bootstrapRan: bootstrapEntry !== undefined,
  });
});

module.exports = app;
