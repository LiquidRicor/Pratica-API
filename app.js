// Importa o Express
import express from 'express';
// Importa a função inserirPontuacao do arquivo pontuacaoController.js
import { inserirPontuacao } from './controllers/pontuacaoController.js';
// Importa a função conectarDB do arquivo databaseConfig.js
import { conectarDB } from './config/databaseConfig.js';

// Inicializa o Express
const app = express();

// Configura o Express para aceitar JSON
app.use(express.json());

// Rota GET para testar a API
app.get('/', (req, res) => (
    res.send('API funcionando, teste validado.')
));

// Rota POST para inserir jogo e pontuação
app.post('/inserir', inserirPontuacao
);

// Conecta ao banco de dados
conectarDB();

// Inicia o servidor na porta 3000
app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000.')
});