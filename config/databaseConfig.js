// Importa bilbioteca mongo
import { MongoClient } from 'mongodb';

// Importa bilbioteca dotenv
import dotenv from 'dotenv';

// Configura dotenv
dotenv.config();

let client = null;

// Função que conecta ao banco de dados
async function conectarDB() {
    if (client) {
        return client;
    }

    // Variável que recebe a conexão com o banco de dados
    client = new MongoClient(process.env.MONGO_URL)

    // Tenta conectar ao banco de dados
    try {
        await client.connect();
        console.log('Conectado ao banco de dados.')
    } catch (error) {
        console.error('Erro ao conectar ao banco de dados:', error);
    }
    return client;
}

export { conectarDB };