
import { useState, useEffect } from "react";
import { CalendarCheck } from "lucide-react";

function HabitoCard({ id, nome, descricao, concluido, atualizarLogs, buscarMaiorSequencia, metaDias, modo, excluir, buscarHabitos, removerHabito }) {

    const [concluidoHoje, setConcluidoHoje] = useState(concluido);
    const [sequenciaAtual, setSequenciaAtual] = useState(0);
    const [editando, setEditando] = useState(false);
    const [nomeEditado, setNomeEditado] = useState(nome);
    const [descEditada, setDescEditada] = useState(descricao);
    const [metaDiasEditado, setMetaDiasEditado] = useState(metaDias);
    const [msgMeta, setMsgMeta] = useState("");
    const [diasRestantes, setDiasRestantes] = useState(0);

    useEffect(() => {
        buscarSequencia();
        buscarProgresso();
    }, [id]);

    async function buscarSequencia() {
        const token = localStorage.getItem("token");

        const resposta = await fetch(`http://localhost:5259/api/HabitosLog/sequencia/${id}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
        });

        const dados = await resposta.json();
        setSequenciaAtual(dados);
        console.log(dados);
    }

    useEffect(() => {
        setConcluidoHoje(concluido);
    }, [concluido]);

    async function marcarConcluido(novoEstado) {
        console.log("marcarConcluido foi chamada");

        const token = localStorage.getItem("token");

        setConcluidoHoje(novoEstado);
        atualizarLogs(id, novoEstado);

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

        const dados = await resposta.json();
        console.log(dados);

        if (resposta.ok) {
            buscarMaiorSequencia();
            buscarSequencia();
        }

        const progresso = await buscarProgresso();

        if (progresso.concluido) {
            setTimeout(() => {
                removerHabito(id);
            }, 3000);
        }
    }

    async function salvarEdicao(id) {
        console.log("Meta dias enviada:", metaDiasEditado);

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
                metaDias: metaDiasEditado
            })
        });

        if (resposta.ok) {
            buscarHabitos();
            setEditando(false);
        }
    }

    async function buscarProgresso() {
        console.log("buscarProgresso foi chamada");

        const token = localStorage.getItem("token");

        const resposta = await fetch(`http://localhost:5259/api/HabitosLog/progresso/${id}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
        });

        const dados = await resposta.json();

        setMsgMeta(dados.mensagem);
        setDiasRestantes(dados.diasRestantes);

        return dados;
    }

    console.log("META DIAS NO CARD:", metaDias);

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

                        <input
                            className="campo-edicao-habito"
                            value={descEditada}
                            onChange={(e) => setDescEditada(e.target.value)}
                    />

                        <input
                            className="campo-edicao-habito"
                            type="number"
                            min="1"
                            max="365"
                            value={metaDiasEditado}
                            onChange={(e) => setMetaDiasEditado(e.target.value)}
                    />

                    <div className="botoes">
                        <button onClick={() => salvarEdicao(id)}>
                            Salvar
                        </button>

                        <button onClick={() => setEditando(false)}>
                            Cancelar
                        </button>
                    </div>
                </div>
            )}
                        {!editando && (
                            <div className="botoes">
                                <button onClick={() => setEditando(true)}>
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
