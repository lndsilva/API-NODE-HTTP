const express = require('express');
const app = express();

app.use(express.json()); // permite receber JSON no body

//GET - usado para buscar dados
app.get('/usuarios', (req, res) => {
  res.send('Listando usuários...');
});

//POST - usado para criar dados
app.post('/usuarios', (req, res) => {
  const novoUsuario = req.body;
  res.send(`Usuário criado: ${JSON.stringify(novoUsuario)}`);
});

//PUT - usado para atualizar dados
app.put('/usuarios/:id', (req, res) => {
  const id = req.params.id;
  const dadosAtualizados = req.body;
  res.send(`Usuário ${id} atualizado: ${JSON.stringify(dadosAtualizados)}`);
});

//DELETE - usado para remover dados
app.delete('/usuarios/:id', (req, res) => {
  const id = req.params.id;
  res.send(`Usuário ${id} removido`);
});

//Servidor rodando
app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});