const express = require('express');
const app = express();
const port = 3000;
const db = require('./config/db');
const heroRoute = require('./routes/heroRoute');
const projectRoute = require('./routes/projectRoute');
const massageRoute = require('./routes/massageRoute');

app.use(express.json());
app.use('/heroes', heroRoute);
app.use('/projects', projectRoute);
app.use('/massages', massageRoute);

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.get('/about', (req, res) => {
  res.send('This is the about page.');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});