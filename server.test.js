const test = require('node:test');
const assert = require('node:assert/strict');
const app = require('./server');

test('catalogo-api endpoints', async () => {
  const server = app.listen(0);
  const { port } = server.address();

  try {
    const resProd = await fetch(`http://127.0.0.1:${port}/api/productos`);
    assert.equal(resProd.status, 200);
    const productos = await resProd.json();
    assert.equal(productos.length, 2);

    const resHealth = await fetch(`http://127.0.0.1:${port}/health`);
    assert.equal(resHealth.status, 200);
    const health = await resHealth.json();
    assert.equal(health.status, 'OK');
  } finally {
    server.close();
  }
});
