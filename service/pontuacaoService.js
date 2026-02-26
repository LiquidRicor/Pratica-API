import { conectarDB } from "../config/databaseConfig.js";

// Função que insere jogo e pontuação
async function inserir(jogo, pontuacao) {

    // Variável que recebe a conexão com o banco de dados
    const client = await conectarDB();

    // Tenta inserir jogo e pontuação no banco de dados
    try {
        const db = client.db('jogos_brasileirao');
        const collection = db.collection('jogos');

        const resultado = await collection.insertOne({ jogo, pontuacao });
        console.log('Resultado:', resultado);
    } catch (error) {
        console.error('Erro ao inserir dados:', error);
    }
}

export { inserir };