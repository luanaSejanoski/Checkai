import { useState, useEffect } from "react";
import './Perfil.css';
import { Check, Target, CalendarCheck, ChartNoAxesCombined, UserRound, Mail } from "lucide-react";
import { verificarResposta } from '../utils/verificarResposta';

function Perfil({ setNomeUsuario, encerrarSessao }){

    const [editando, setEditando] = useState(false);
    const [erros, setErros] = useState({});
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [nomeOriginal, setNomeOriginal] = useState("");
    const [emailOriginal, setEmailOriginal] = useState("");
    const [estatisticas, setEstatisticas] = useState({
        habitosCriados: 0,
        metasConcluidas: 0,
        diasRegistrados: 0
    });

    useEffect(() =>{
        buscarPerfil();
        buscarEstatisticas();
    },[])

    async function buscarPerfil(){
        const token = localStorage.getItem("token");

        const resposta = await fetch("http://localhost:5259/api/Usuario/perfil", {
            
        method: "GET",

        headers:{
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
        });

        if (!verificarResposta(resposta, encerrarSessao)) return;

        const dados = await resposta.json();

        setNome(dados.nome);
        setEmail(dados.email);
        setNomeOriginal(dados.nome);
        setEmailOriginal(dados.email);
        
    }

    async function salvarPerfil(){

        const novosErros = {};

        if (!nome.trim()) {
            novosErros.nome = "O nome é obrigatório!";
        }

        if (!email.trim()) {
            novosErros.email = "O e-mail é obrigatório!";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            novosErros.email = "Digite um e-mail válido!";
        }

        if (Object.keys(novosErros).length > 0) {
            setErros(novosErros);
            return;
        }

        setErros({});

        const token = localStorage.getItem("token");

        const resposta = await fetch("http://localhost:5259/api/Usuario/perfil", {
            
        method: "PUT",

        headers:{
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },

        body: JSON.stringify({
            nome,
            email
        })
    });

        if (!verificarResposta(resposta, encerrarSessao)) return;

        const dados = await resposta.json();

        if(resposta.ok){
            setNomeOriginal(dados.nome);
            setEmailOriginal(dados.email);

            localStorage.setItem("nomeUsuario", dados.nome);
            setNomeUsuario(dados.nome);

            setErros({});
            setEditando(false);
        }
        else {
            setErros({ geral: dados.mensagem || "Não foi possível atualizar o perfil." });
        }
    }

    async function buscarEstatisticas(){
        const token = localStorage.getItem("token");
        
        const resposta = await fetch("http://localhost:5259/api/Habitos/estatisticas", {

        method: "GET",

        headers:{
            "Content-Type": "Application/json",
            "Authorization": `Bearer ${token}`
        },
    });

    if (!verificarResposta(resposta, encerrarSessao)) return;

    if(resposta.ok){
        const dados = await resposta.json();
        setEstatisticas(dados);
    }
    }


    return(
        <div className="perfil-container">

               <div className="perfil-card">

                <div className="foto-perfil">
                    <span>{nome ? nome.charAt(0).toLocaleUpperCase() : "?"}</span>
                </div>
                

                <label>Nome:</label>
                <input
                    type="text"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    readOnly={!editando}
                
                />{erros.nome && <p className="erro-perfil">{erros.nome}</p>}
                <br/>

                <label>E-mail:</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    readOnly={!editando}
                    />
                    {erros.email && <p className="erro-perfil">{erros.email}</p>}
                    {erros.geral && <p className="erro-perfil">{erros.geral}</p>}
                <br/>


                {editando ? (
                    <>
                        <button onClick={() => salvarPerfil()}
                        className="perfil-salvar">
                            Salvar
                        </button>

                        <button onClick={() => {
                         setNome(nomeOriginal);
                         setEmail(emailOriginal);
                         setErros({});
                         setEditando(false);
                        }}
                         className="perfil-cancelar"
                         >
                            Cancelar
                        </button>
                    </>
                ) : (
                    <button
                        onClick={() => setEditando(true)}
                        className="editar-perfil"
                    >
                        Editar Perfil
                    </button>
                )}

            </div>

            <div className="jornada-card">

                <div className="cards-jornada">
                <h2 className="titulo-jornada"> <ChartNoAxesCombined />  
                       Minha jornada
                </h2>

                <div className="estatisticas">

                    <div className="estatistica">
                        <span className="icone-estatistica">
                            <Check/>
                        </span><br /><br />
                        <strong>{estatisticas.habitosCriados}</strong><br />
                        <p>Hábitos criados</p>
                    </div>

                    <div className="estatistica">
                        <span className="icone-estatistica">
                            <Target/>
                        </span><br /><br />
                        <strong>{estatisticas.metasConcluidas}</strong><br />
                        <p>Metas concluídas</p>
                    </div>

                    <div className="estatistica">
                        <span className="icone-estatistica">
                            <CalendarCheck/>
                        </span><br /><br />
                        <strong>{estatisticas.diasRegistrados}</strong><br />
                        <p>Dias registrados</p>
                    </div>
                </div>
                </div>

            </div>

        </div>
    );
}

export default Perfil;