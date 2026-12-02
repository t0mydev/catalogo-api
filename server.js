const express = require('express');

const app = express();
app.disable('x-powered-by');
app.use(express.json());

const port = process.env.PORT || 4000;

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

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Catalogo API corriendo en puerto ${port}`);
  });
}

module.exports = app;
