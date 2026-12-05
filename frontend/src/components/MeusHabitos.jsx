import { useState, useEffect } from "react"
import HabitoCard from './HabitoCard'
import './MeusHabitos.css';
import { UserRound, ClipboardList, CalendarDays } from "lucide-react";
import { verificarResposta } from '../utils/verificarResposta';

function MeusHabitos({ encerrarSessao }) {
    const [habitos, setHabitos] = useState([]);
    const [mostrarForm, setMostrarForm] = useState(false);
    const [nome, setNome] = useState("");
    const [descricao, setDescricao] = useState("");
    const [metaDias, setMetaDias] = useState("");
    const [erros, setErros] = useState({});

    function mensagemErro(campo, mensagem){
        if(campo == "Nome"){
            if(mensagem.includes("required")){
                return "Nome é obrigatório!";
            }
            if(mensagem.includes("minimum length")){
                return "O nome deve ter no mínimo 3 caracteres!";
            }
            if(mensagem.includes("maximum length")){
                return "O nome deve ter no máximo 100 caracteres!";
            }
        }

        if(campo == "Descricao"){
            if(mensagem.includes("required")){
                return "A descrição é obrigatória!";
            }
            if(mensagem.includes("minimum length")){
                return "A descrição deve ter no mínimo 5 caracteres!";
            }
            if(mensagem.includes("maximum length")){
                return "A descrição deve ter no máximo 300 caracteres!";
            }
        }

        if(campo == "MetaDias"){
            if(mensagem.includes("between")){
                return "A meta deve ser entre 1 e 365 dias!"
            }
        }
    }

    async function buscarHabitos() {
        
     const token = localStorage.getItem("token");

     const resposta = await fetch("http://localhost:5259/api/Habitos",{

        method: "GET",

        headers:{
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
     });

     if (!verificarResposta(resposta, encerrarSessao)) return;

        const dados = await resposta.json();
        setHabitos(dados);
    }
    useEffect(() => {
      buscarHabitos();

}, [])

    async function CriarHabito() {
     const token = localStorage.getItem("token");
     const resposta = await fetch("http://localhost:5259/api/Habitos", {

        method: "POST",

        headers:{
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },

        body: JSON.stringify({
            nome: nome,
            descricao: descricao,
            metaDias: Number(metaDias)
        })
     });

     if (!verificarResposta(resposta, encerrarSessao)) return;

     const dados = await resposta.json();

    if (!resposta.ok) {
          console.log("Resposta da API:", dados);
        setErros(dados.errors || dados);
        return;
    }

    setErros({});
    buscarHabitos();

    setNome("");
    setDescricao("");
    setMetaDias("");
}

    async function ExcluirHabito(id){
    const token = localStorage.getItem("token");
    const resposta = await fetch(`http://localhost:5259/api/Habitos/${id}`,{

        method: "DELETE",

        headers:{
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    });

    if (!verificarResposta(resposta, encerrarSessao)) return;

    if(resposta.ok){
        buscarHabitos();
    }
}

 
return (
    <main className="pagina-habitos">

        <div className="cabecalho-habitos">
            <h1 className="meus-habitos-titulo">
                Meus hábitos
                <img
                    src="/src/img/icon_checkai.png"
                    alt="Logo Checkaí"
                    className="icone-titulo-habitos"
                />
            </h1>

            <button
                className="adicionar-habito"
                onClick={() => setMostrarForm(!mostrarForm)}
            >
                + Adicionar hábito
            </button>
        </div>

        <div className="conteudo-habitos">

            <div className="habitos-grid">
                {habitos.map((habito) => (
                    <HabitoCard
                        key={habito.id}
                        id={habito.id}
                        nome={habito.nome}
                        descricao={habito.descricao}
                        metaDias={habito.metaDias}
                        excluir={ExcluirHabito}
                        buscarHabitos={buscarHabitos}
                        encerrarSessao={encerrarSessao}
                        modo="gerenciamento"
                    />
                ))}
            </div>

            {mostrarForm && (
                <div className="form-habitos">

                    <div className="campo-formulario">
                        <label htmlFor="nome">Nome:</label>

                        <div className="campo-input-habito">
                            <UserRound />
                            <input
                                id="nome"
                                value={nome}
                                onChange={(e) => setNome(e.target.value)}
                            />
                        </div>

                        {erros.Nome && (
                           <p className="mensagem-erro">
                                {mensagemErro("Nome", erros.Nome[0])}
                            </p>
                        )}
                    </div>

                    <div className="campo-formulario">
                        <label htmlFor="descricao">Descrição:</label>

                        <div className="campo-input-habito">
                            <ClipboardList />
                            <input
                                id="descricao"
                                value={descricao}
                                onChange={(e) => setDescricao(e.target.value)}
                            />
                        </div>

                        {erros.Descricao && (
                            <p className="mensagem-erro">
                                {mensagemErro("Descricao", erros.Descricao[0])}
                            </p>
                        )}
                    </div>

                    <div className="campo-formulario">
                        <label htmlFor="metaDias">Meta de dias:</label>

                        <div className="campo-input-habito">
                            <CalendarDays />
                            <input
                                id="metaDias"
                                type="number"
                                min="1"
                                max="365"
                                value={metaDias}
                                onChange={(e) => setMetaDias(e.target.value)}
                            />
                        </div>

                        {erros.MetaDias && (
                            <p className="mensagem-erro">
                                {mensagemErro("MetaDias", erros.MetaDias[0])}
                            </p>
                        )}
                    </div>

                    <div className="botoes-form-habito">
                        <button onClick={CriarHabito}>
                            Salvar
                        </button>

                        <button onClick={() => {
                            setMostrarForm(false);
                            setErros({});
                        }}>
                            Cancelar
                        </button>
                    </div>

                </div>
            )}

        </div>

    </main>
);

}

export default MeusHabitos;