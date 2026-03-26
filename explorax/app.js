const express = require('express');
const app = express();
const path = require('path');

const destinos = require('./data/destinos.json');

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.render('inicio');
});

app.get('/destinos', (req, res) => {
  res.render('destinos', { destinos });
});

app.get('/contacto', (req, res) => {
  res.render('contacto', { destinos });
});

app.post('/reservar', (req, res) => {
  const { nombre, email, destino, mensaje } = req.body;

  console.log("Nueva reserva:");
  console.log(nombre, email, destino, mensaje);

  res.render('gracias', { nombre });
});

app.listen(3000);