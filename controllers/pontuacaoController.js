import { inserir } from '../service/pontuacaoService.js';

// Função para inserir jogo e pontuação
function inserirPontuacao(req, res) {
    const { jogo, pontuacao } = req.body;
    console.log('jogo:', jogo);
    console.log('pontuacao:', pontuacao);

    // verifica o tipo dos parâmetros jogo e pontuacao
    if (typeof jogo != 'string' || typeof pontuacao != 'number') {
        return res.status(400).json({ error: 'O tipo dos parâmetros jogo e pontuacao devem ser string e number, respectivamente.' });
    }

    // Verifica se os parâmetros jogo e pontuacao foram enviados
    if (jogo == null || pontuacao == null) {
        return res.status(400).json({ error: 'envie todos os parâmetros necessários (jogo e pontuacao).' });
    }

    // Verifica se os parâmetros jogo e pontuacao foram enviados vazios
    if (jogo == '' || pontuacao == '') {
        return res.status(400).json({ error: 'não aceitamos parâmetros vazios.' });
    }
    else {
        try {
            inserir(jogo, pontuacao);
        }
        catch (error) {
            return res.status(500).json({ error: 'Erro ao inserir pontuação.' });
        }
    }

    // Retorna uma mensagem de sucesso
    return res.status(200).json({ message: 'Pontuação inserida com sucesso.' });
}

// Exporta a função inserirPontuacao
export { inserirPontuacao };