import './App.css'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import MeusHabitos from './components/MeusHabitos'
import Historico from './components/Historico'
import Perfil from './components/Perfil'
import Login from './components/Login'
import { useState } from 'react'

function App({nome, email}) {

const [logado, setLogado] = useState(
    Boolean(localStorage.getItem("token")))

const [pagina, setPagina] = useState("dashboard")
const [historico, setHistorico] = useState("historico")
const [perfil, setPerfil] = useState("perfil")

const [nomeUsuario, setNomeUsuario] = useState(
    localStorage.getItem("nomeUsuario") || ""
);

  function sair(){
     if (window.confirm("Deseja realmente sair?")) {
        localStorage.removeItem("token");
        localStorage.removeItem("nomeUsuario");

        setNomeUsuario("");
        setLogado(false);
    }
}

    if(!logado){
      return <Login onLogin={setLogado}
              setNomeUsuario={setNomeUsuario}/>

    }
      return <div className="app">
  <Sidebar setPagina={setPagina} sair={sair} />

  <main className="conteudo">
    {pagina === "dashboard" && (
      <Dashboard nomeUsuario={nomeUsuario} />
    )}

    {pagina === "perfil" && (
      <Perfil setNomeUsuario={setNomeUsuario} />
    )}
    {pagina === "habitos" && <MeusHabitos />}
    {pagina === "historico" && <Historico/>}
  </main>
</div>
  
}
export default App