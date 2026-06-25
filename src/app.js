const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.json({ status: 'ok', env: process.env.NODE_ENV || 'local' });
});

app.get('/health', (req, res) => {
  res.json({ healthy: true });
});

module.exports = app;