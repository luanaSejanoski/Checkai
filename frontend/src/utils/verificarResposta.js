export function verificarResposta(resposta, encerrarSessao) {
    if (resposta.status === 401) {
        encerrarSessao();
        return false;
    }

    return true;
}