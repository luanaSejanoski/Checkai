import { useState, useEffect } from "react";
import './Perfil.css';
import { Check, Target, CalendarCheck, ChartNoAxesCombined, UserRound, Mail } from "lucide-react";

function Perfil({ setNomeUsuario }){

    const [editando, setEditando] = useState(false);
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

        const dados = await resposta.json();

        setNome(dados.nome);
        setEmail(dados.email);
        setNomeOriginal(dados.nome);
        setEmailOriginal(dados.email);
        
    }

    async function salvarPerfil(){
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

        const dados = await resposta.json();

        if(resposta.ok){
            setNomeOriginal(dados.nome);
            setEmailOriginal(dados.email);

               localStorage.setItem("nomeUsuario", dados.nome);
               setNomeUsuario(dados.nome);

            setEditando(false);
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
                /><br /><br />
                

                <label>E-mail:</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    readOnly={!editando}
                /><br /><br />

                {editando ? (
                    <>
                        <button onClick={() => salvarPerfil()}
                        className="perfil-salvar">
                            Salvar
                        </button>

                        <button onClick={() => {
                         setNome(nomeOriginal);
                         setEmail(emailOriginal);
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