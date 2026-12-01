const express = require('express');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const productos = [
  { id: 1, nombre: 'Servidor Cloud', precio: 150 },
  { id: 2, nombre: 'Licencia Docker', precio: 50 }
];

app.get('/api/productos', (req, res) => {
  res.json(productos);
});

app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

app.listen(port, () => {
  console.log(`Catalogo API corriendo en puerto ${port}`);
});
