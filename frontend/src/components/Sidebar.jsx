import './Sidebar.css';

function Sidebar({ setPagina, sair }) {
  return (
    <aside>
      <h2>Checkaí</h2>

      <nav>
        <ul>
            <li onClick={() => setPagina("dashboard")}>🏠 Dashboard</li>            
            <li onClick={() => setPagina("habitos")}>📝 Meus hábitos</li>
            <li onClick={() => setPagina("historico")}>📅 Histórico</li>
            <li onClick={() => setPagina("perfil")}>👤 Perfil</li>
            <li onClick={sair}>🚪 Sair</li>
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar