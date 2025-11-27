const express = require('express');
const path = require('path');
const app = express();

// Servir archivos estáticos desde la carpeta consultoria
app.use(express.static(path.join(__dirname, 'consultoria')));

// Ruta principal
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'consultoria', 'index.html'));
});

// Manejar todas las rutas para SPA
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'consultoria', 'index.html'));
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Servidor de consultoría corriendo en http://localhost:${PORT}`);
  console.log(`Accede a: http://localhost:${PORT}/consultoria`);
}); 