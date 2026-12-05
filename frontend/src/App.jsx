
import './App.css'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import MeusHabitos from './components/MeusHabitos'
import Historico from './components/Historico'
import Perfil from './components/Perfil'
import Login from './components/Login'
import { useState } from 'react'

function App() {

    const [logado, setLogado] = useState(
        Boolean(localStorage.getItem("token"))
    );

    const [pagina, setPagina] = useState("dashboard");

    const [nomeUsuario, setNomeUsuario] = useState(
        localStorage.getItem("nomeUsuario") || ""
    );

    function encerrarSessao() {
        localStorage.removeItem("token");
        localStorage.removeItem("nomeUsuario");

        setNomeUsuario("");
        setLogado(false);
    }

    function sair() {
        if (window.confirm("Deseja realmente sair?")) {
            encerrarSessao();
        }
    }

    if (!logado) {
        return (
            <Login
                onLogin={setLogado}
                setNomeUsuario={setNomeUsuario}
            />
        );
    }

    return (
        <div className="app">
            <Sidebar setPagina={setPagina} sair={sair} />

            <main className="conteudo">
                {pagina === "dashboard" && (
                    <Dashboard
                        nomeUsuario={nomeUsuario}
                        encerrarSessao={encerrarSessao}
                    />
                )}

                {pagina === "perfil" && (
                    <Perfil
                        setNomeUsuario={setNomeUsuario}
                        encerrarSessao={encerrarSessao}
                    />
                )}

                {pagina === "habitos" && (
                    <MeusHabitos encerrarSessao={encerrarSessao} />
                )}

                {pagina === "historico" && (
                    <Historico encerrarSessao={encerrarSessao} />
                )}
            </main>
        </div>
    );
}

export default App;
