import { useState } from "react";
import './Login.css';
import { UserRound, Mail, LockKeyhole, Sparkles } from "lucide-react";
import iconCheckai from "../img/icon_checkai.png";

function Login({onLogin}){
    
    const[email, setEmail] = useState('');
    const[senha, setSenha] = useState('');
    const[nome, setNome] = useState('');
    
    return(
       <div className="login-tela">

        <div className="logo-checkai">
            <img src={iconCheckai} alt="Logo Checkaí" />
            <h1>Checkaí</h1>
        </div>

        <div className="login-container">

            <h1 className="titulo-login">
            <img
            src={iconCheckai}
            className="icone-estrela"
            alt="Ícone Checkaí"
        />
                Login
            </h1>
 
           <div className="campo">

    <div className="campo-input">
        <UserRound />
        <input
            type="text"
            name="nome"
            placeholder="Nome"
            onChange={(event) => setNome(event.target.value)}
        />
    </div>

    <div className="campo-input">
        <Mail />
        <input
            type="email"
            name="email"
            placeholder="E-mail"
            onChange={(event) => setEmail(event.target.value)}
        />
    </div>

    <div className="campo-input">
        <LockKeyhole />
        <input
            type="password"
            name="senha"
            placeholder="Senha"
            onChange={(event) => setSenha(event.target.value)}
        />
    </div>

</div>

            <button 
            className="botao-login"
            
            onClick={async() =>{

             const resposta = await fetch("http://localhost:5259/api/Usuario/login", {
             
                method: "POST",

                headers:{
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    nome,
                    email,
                    senha
                })
            })

            const dados = await resposta.json();

            console.log(dados);

            if(resposta.ok){
                localStorage.setItem("token", dados.token);
                localStorage.setItem("nomeUsuario", nome);
                onLogin(true)
            }
        }}>
            Entrar
            </button>
        
        </div>

        </div>
    )
    
}


export default Login