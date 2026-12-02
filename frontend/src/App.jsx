import './App.css'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import MeusHabitos from './components/MeusHabitos'
import Historico from './components/Historico'
import Perfil from './components/Perfil'
import Login from './components/Login'
import { useState } from 'react'

function App({nome, email}) {
const [logado, setLogado] = useState(false)
const [pagina, setPagina] = useState("dashboard")
const [historico, setHistorico] = useState("historico")
const [perfil, setPerfil] = useState("perfil")

function sair(){
  if(window.confirm("Deseja realmente sair?")){
    localStorage.removeItem("token");
    setLogado(false);
  }
}

    if(!logado){
      return <Login onLogin={setLogado}/>

    }
      return <div className="app">
  <Sidebar setPagina={setPagina} sair={sair} />

  <main className="conteudo">
    {pagina === "dashboard" && <Dashboard />}
    {pagina === "habitos" && <MeusHabitos />}
    {pagina === "historico" && <Historico/>}
    {pagina === "perfil" && <Perfil/>}
  </main>
</div>
  
}
export default App