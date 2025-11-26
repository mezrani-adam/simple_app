const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({ message: 'Hello from app-simple!' });
});

app.listen(PORT, () => {
  console.log(`app-simple listening on port ${PORT}`);
});

module.exports = app;
