
import { useState } from "react";
import {
    House,
    ClipboardList,
    CalendarDays,
    UserRound,
    LogOut,
} from "lucide-react";

import iconCheckai from "../img/icon_checkai.png";
import "./Sidebar.css";

function Sidebar({ setPagina, sair }) {

    const [paginaAtiva, setPaginaAtiva] = useState("dashboard");

    function navegar(pagina) {
        setPagina(pagina);
        setPaginaAtiva(pagina);
    }

    return (
        <aside className="sidebar">

            <div className="sidebar-logo">
                <img src={iconCheckai} alt="Logo Checkaí" />
                <h2>Checkaí</h2>
            </div>

            <nav>
                <ul>
                    <li
                        className={paginaAtiva === "dashboard" ? "ativo" : ""}
                        onClick={() => navegar("dashboard")}
                    >
                        <House />
                        <span>Dashboard</span>
                    </li>

                    <li
                        className={paginaAtiva === "habitos" ? "ativo" : ""}
                        onClick={() => navegar("habitos")}
                    >
                        <ClipboardList />
                        <span>Meus hábitos</span>
                    </li>

                    <li
                        className={paginaAtiva === "historico" ? "ativo" : ""}
                        onClick={() => navegar("historico")}
                    >
                        <CalendarDays />
                        <span>Histórico</span>
                    </li>

                    <li
                        className={paginaAtiva === "perfil" ? "ativo" : ""}
                        onClick={() => navegar("perfil")}
                    >
                        <UserRound />
                        <span>Perfil</span>
                    </li>

                    <li onClick={sair}>
                        <LogOut />
                        <span>Sair</span>
                    </li>
                </ul>
            </nav>

            <div className="sidebar-decoracao">
        
            </div>

        </aside>
    );
}

export default Sidebar;
