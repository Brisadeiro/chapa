const express = require('express');
const app = express();

app.set('view engine', 'ejs');

app.get('/', (req, res) => {
  res.render('index', { titulo: 'Página Inicial' });
});

app.get('/sobre', (req, res) => {
  res.render('sobre', { titulo: 'Sobre Nós' });
});

app.get('/contato', (req, res) => {
  res.render('contato', { titulo: 'Contato' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});