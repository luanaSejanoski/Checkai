import { useState, useEffect } from "react";
import { CalendarCheck } from "lucide-react";
import { verificarResposta } from '../utils/verificarResposta';

function HabitoCard({ id, nome, descricao, concluido, atualizarLogs, buscarMaiorSequencia, metaDias, modo, excluir, buscarHabitos, removerHabito, encerrarSessao }) {

    const [concluidoHoje, setConcluidoHoje] = useState(concluido);
    const [sequenciaAtual, setSequenciaAtual] = useState(0);
    const [editando, setEditando] = useState(false);
    const [nomeEditado, setNomeEditado] = useState(nome);
    const [descEditada, setDescEditada] = useState(descricao);
    const [metaDiasEditado, setMetaDiasEditado] = useState(metaDias);
    const [msgMeta, setMsgMeta] = useState("");
    const [diasRestantes, setDiasRestantes] = useState(0);
    const [errosEdicao, setErrosEdicao] = useState({});

    useEffect(() => {
        buscarSequencia();
        buscarProgresso();
    }, [id]);

    function abrirEdicao() {
    setNomeEditado(nome);
    setDescEditada(descricao);
    setMetaDiasEditado(metaDias);
    setErrosEdicao({});
    setEditando(true);
}

    function mensagemErro(campo, mensagem) {
    if (campo === "Nome") {
        if (mensagem.includes("required")) {
            return "Nome é obrigatório!";
        }
        if (mensagem.includes("minimum length")) {
            return "O nome deve ter no mínimo 3 caracteres!";
        }
        if (mensagem.includes("maximum length")) {
            return "O nome deve ter no máximo 100 caracteres!";
        }
    }

    if (campo === "Descricao") {
        if (mensagem.includes("required")) {
            return "A descrição é obrigatória!";
        }
        if (mensagem.includes("minimum length")) {
            return "A descrição deve ter no mínimo 5 caracteres!";
        }
        if (mensagem.includes("maximum length")) {
            return "A descrição deve ter no máximo 300 caracteres!";
        }
    }

    if (campo === "MetaDias") {
        if (mensagem.includes("between")) {
            return "A meta deve ser entre 1 e 365 dias!";
        }
    }

    return mensagem;
}

    async function buscarSequencia() {
        const token = localStorage.getItem("token");

        const resposta = await fetch(`http://localhost:5259/api/HabitosLog/sequencia/${id}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
        });

        if (!verificarResposta(resposta, encerrarSessao)) return;

        const dados = await resposta.json();
        setSequenciaAtual(dados);
        console.log(dados);
    }

    useEffect(() => {
        setConcluidoHoje(concluido);
    }, [concluido]);

    async function marcarConcluido(novoEstado) {

        const token = localStorage.getItem("token");

        const resposta = await fetch("http://localhost:5259/api/HabitosLog", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                habitoId: id,
                concluido: novoEstado
            })
        });

        if (!verificarResposta(resposta, encerrarSessao)) return;

        setConcluidoHoje(novoEstado);
        atualizarLogs(id, novoEstado);

        const dados = await resposta.json();
        console.log(dados);

        if (resposta.ok) {
            buscarMaiorSequencia();
            buscarSequencia();
        }

        const progresso = await buscarProgresso();

        if (progresso?.concluido) {
            setTimeout(() => {
                removerHabito(id);
            }, 3000);
        }
    }

   async function salvarEdicao(id) {
    const token = localStorage.getItem("token");

    const resposta = await fetch(`http://localhost:5259/api/Habitos/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
            nome: nomeEditado,
            descricao: descEditada,
            metaDias: Number(metaDiasEditado)
        })
    });

    if (!verificarResposta(resposta, encerrarSessao)) return;

    const dados = await resposta.json();

    if (!resposta.ok) {
        setErrosEdicao(dados.errors || dados);
        return;
    }

    setErrosEdicao({});
    buscarHabitos();
    setEditando(false);
}

    async function buscarProgresso() {

        const token = localStorage.getItem("token");

        const resposta = await fetch(`http://localhost:5259/api/HabitosLog/progresso/${id}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
        });

        if (!verificarResposta(resposta, encerrarSessao)) return null;

        const dados = await resposta.json();

        setMsgMeta(dados.mensagem);
        setDiasRestantes(dados.diasRestantes);

        return dados;
    }

    return (
        <div className={
            modo === "gerenciamento"
                ? "habito-card gerenciamento"
                : "habito-card dashboard-habito-card"
        }>

            <div className="dashboard-habito-conteudo">

                {modo === "dashboard" && (
                    <CalendarCheck className="habito-icone" />
                )}

                <div className="dashboard-habito-textos">
                    <h3>{nome}</h3>
                    <p>{descricao}</p>

                    {modo === "dashboard" && (
                        <p>Sequência atual: 🔥{sequenciaAtual}</p>
                    )}

                    <p>Meta: {metaDias} dias</p>

                    {msgMeta && <p>{msgMeta}</p>}

                    {modo === "dashboard" && (
                        diasRestantes > 0 && (
                            <p>
                                {diasRestantes === 1
                                    ? "Falta 1 dia"
                                    : `Faltam ${diasRestantes} dias`}
                            </p>
                        )
                    )}
                </div>

                {modo === "gerenciamento" && (
                    <>
                    {editando && (
                        <div className="form-edicao">

                        <input
                            className="campo-edicao-habito"
                            value={nomeEditado}
                            onChange={(e) => setNomeEditado(e.target.value)}
                    />
                        {errosEdicao.Nome && (
                            <p className="erro-edicao">
                                {mensagemErro("Nome", errosEdicao.Nome[0])}
                            </p>
                        )}

                        <input
                            className="campo-edicao-habito"
                            value={descEditada}
                            onChange={(e) => setDescEditada(e.target.value)}
                        />

                        {errosEdicao.Descricao && (
                            <p className="erro-edicao">
                                {mensagemErro("Descricao", errosEdicao.Descricao[0])}
                            </p>
                        
)}

                        <input
                            className="campo-edicao-habito"
                            type="number"
                            min="1"
                            max="365"
                            value={metaDiasEditado}
                            onChange={(e) => setMetaDiasEditado(e.target.value)}
                        />

                        {errosEdicao.MetaDias && (
                            <p className="erro-edicao">
                                {mensagemErro("MetaDias", errosEdicao.MetaDias[0])}
                            </p>
)}

                            

                    <div className="botoes">
                        <button onClick={() => salvarEdicao(id)}>
                            Salvar
                        </button>

                        <button onClick={() => {
                            setEditando(false);
                            setErrosEdicao({});
                        }}>
                            Cancelar
                        </button>
                    </div>
                </div>
            )}
                        {!editando && (
                            <div className="botoes">
                                <button onClick={() => {
                                    setNomeEditado(nome);
                                    setDescEditada(descricao);
                                    setMetaDiasEditado(metaDias);
                                    setErrosEdicao({});
                                    setEditando(true);
                                }}>
                                    Editar
                                </button>

                                <button onClick={() => excluir(id)}>
                                    Excluir
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>

            {modo === "dashboard" && (
                <input
                    className="habito-checkbox"
                    type="checkbox"
                    checked={concluidoHoje}
                    onChange={() => marcarConcluido(!concluidoHoje)}
                />
            )}
        </div>
    );
}

export default HabitoCard;
