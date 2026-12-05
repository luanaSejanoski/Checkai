import CardResumo from './CardResumo'
import HabitoCard from './HabitoCard'
import { useEffect, useState } from 'react'
import './Dashboard.css';
import { ClipboardList, CircleCheck, Flame } from "lucide-react";
import { verificarResposta } from '../utils/verificarResposta';

function Dashboard({ nomeUsuario, encerrarSessao}) {
  useEffect(() => {

    async function buscarHabitos() {
      const token = localStorage.getItem("token")

      const resposta = await fetch("http://localhost:5259/api/Habitos/hoje", {
        
        method: "GET",

        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        }
      })

      if (!verificarResposta(resposta, encerrarSessao)) return;

      console.log("Habitos:", resposta.status)

      const dados = await resposta.json()
      setHabitos(dados)
      console.log("Hábitos recebidos no Dashboard:", dados)
    }

    async function buscarLogs() {
      const token = localStorage.getItem("token")

      const resposta = await fetch("http://localhost:5259/api/HabitosLog", {

        method: "GET",

        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        }
      })

      if (!verificarResposta(resposta, encerrarSessao)) return;

      console.log(resposta.status)

      const dados = await resposta.json()
      console.log(dados)

      setLogs(dados)
    }

    buscarHabitos()
    buscarLogs()
    buscarMaiorSequencia()

  }, [])

  async function buscarMaiorSequencia() {
      const token =localStorage.getItem("token");

      const resposta = await fetch("http://localhost:5259/api/Habitos/maior-sequencia",{

      method: "GET",

      headers:{
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      }

      });

      if (!verificarResposta(resposta, encerrarSessao)) return;

      const dados = await resposta.json()
      setMaiorSequencia(dados);
}

  const [habitos, setHabitos] = useState([])
  const [logs, setLogs] = useState([])
  const [maiorSequencia, setMaiorSequencia] = useState(0);


  function atualizarLogs(habitoId, concluido) {
    if(concluido){

      setLogs([...logs, 
        {
          habitoId: habitoId,
          concluido: concluido
        }])

      }else{
        setLogs(
          logs.filter(log => log.habitoId != habitoId)
        )
      }
  }

  function removerHabDashboard(id){
    setHabitos(habitos.filter(habito => habito.id !== id));
  }

return (
    <main className="dashboard">

        <div className="dashboard-cabecalho">
            <h1>Olá, {nomeUsuario}👋</h1>
            <p>Aqui está o resumo dos seus hábitos.</p>
        </div>

        <div className="cards">
            <CardResumo
                titulo="Hábitos ativos"
                valor={habitos.length}
                 icone={<ClipboardList />}
            />

            <CardResumo
                titulo="Concluídos hoje"
                valor={logs.filter(log => log.concluido).length}
                icone={<CircleCheck />} 
            />

            <CardResumo
                titulo="Maior sequência"
                valor={maiorSequencia}
                icone={<Flame />}
            />
        </div>

        <h2 className="titulo-habitos">Hábitos de hoje</h2>

        <div className="lista-habitos-dashboard">
            {habitos.map((habito) => {
                const concluidoHoje = logs.some(
                    log => log.habitoId == habito.id
                );

                return (
                    <HabitoCard
                        key={habito.id}
                        id={habito.id}
                        nome={habito.nome}
                        descricao={habito.descricao}
                        metaDias={habito.metaDias}
                        concluido={concluidoHoje}
                        atualizarLogs={atualizarLogs}
                        buscarMaiorSequencia={buscarMaiorSequencia}
                        removerHabito={removerHabDashboard}
                        encerrarSessao={encerrarSessao}
                        modo="dashboard"
                    />
                );
            })}
        </div>

    </main>
)

}

export default Dashboard