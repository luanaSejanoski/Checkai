import { useState, useEffect } from "react"
import './Historico.css';
import { verificarResposta } from '../utils/verificarResposta';

function Historico({ encerrarSessao }){

    const [habitos, setHabitos] = useState([]);
    const [habSelecionado, setHabSelecionado] = useState("");
    const [historico, setHistorico] = useState([]);
    const [pesquisa, setPesquisa] = useState("");

    useEffect(() => {
    buscarHabitos();
}, [])

useEffect(() => {
    if(habSelecionado){
        buscarHistorico(habSelecionado);
    }
}, [habSelecionado])

    async function buscarHabitos() {
        const token = localStorage.getItem("token");

        const resposta = await fetch("http://localhost:5259/api/Habitos/todos", {

         method: "GET",

         headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
         }

        });

        if (!verificarResposta(resposta, encerrarSessao)) return;
        
        const dados = await resposta.json();

        console.log("dados dos hábitos:", dados);
        setHabitos(dados);
            if (dados.length > 0) {
                setHabSelecionado(dados[0].id);
            } else {
                setHabSelecionado("");
                setHistorico([]);
            }
    }
    
    async function buscarHistorico(id){
        
        const token = localStorage.getItem("token");

        const resposta = await fetch(`http://localhost:5259/api/HabitosLog/historico/${id}`, {

            method: "GET",

            headers:{
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
        });

        if (!verificarResposta(resposta, encerrarSessao)) return;

        const dados = await resposta.json();

        setHistorico(dados);
        console.log(dados);
    }

    return (
    <div>

        <div className="historico-cabecalho">

    <div className="lista-habitos">

    <input
        type="text"
        placeholder="Pesquisar hábito..."
        value={pesquisa}
        onChange={(e) => {
            setPesquisa(e.target.value);
        }}
    />

    <div className="opcoes-habitos">
        {habitos
            .filter(habito =>
                habito.nome.toLowerCase().includes(pesquisa.toLowerCase())
            )
            .map((habito) => (
                <div
                    className="item-habito"
                    key={habito.id}
                    onClick={() => {
                        setHabSelecionado(habito.id);
                        setPesquisa("");
                    }}
                >
                    {habito.nome}
                </div>
            ))}

        {habitos.filter(habito =>
            habito.nome.toLowerCase().includes(pesquisa.toLowerCase())
        ).length === 0 && (
            <p className="nenhum-habito"> Nenhum hábito encontrado.</p>
        )}
    </div>
    </div>

        </div>

         <div className="historico-grid">
            {historico.map((dia) =>(
            <div className={dia.concluido ? "dia-historico concluido" : "dia-historico nao-concluido"} 
                 key={dia.data}>
              <p>{new Date(dia.data).toLocaleDateString("pt-BR")}</p>
              <p>{dia.concluido ? "✓" : "✗"}</p>
                 {dia.mensagem &&(
              <p>{dia.mensagem}</p> 
              )}
            </div>
        ))}
        </div>
        </div>
    )
}

export default Historico
