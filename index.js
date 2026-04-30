const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello MCKV');
});

app.get('/courses', (req, res) => {
  res.send('Print all courses');
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
