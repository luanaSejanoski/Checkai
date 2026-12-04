
import { useState } from "react";
import './Login.css';
import { UserRound, Mail, LockKeyhole } from "lucide-react";
import iconCheckai from "../img/icon_checkai.png";

function Login({ onLogin, setNomeUsuario }) {

    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [nome, setNome] = useState('');
    const [mensagem, setMensagem] = useState("");
    const [modo, setModo] = useState("login");
    const [confirmarSenha, setConfirmarSenha] = useState("");

    const alternarModo = () => {
        setModo(modo === "login" ? "cadastro" : "login");

        setNome("");
        setEmail("");
        setSenha("");
        setConfirmarSenha("");
        setMensagem("");
    };

    const autenticar = async () => {

    setMensagem("");

    if (!nome.trim()) {
        setMensagem("Nome é obrigatório.");
        return;
    }

    if (!email.trim()) {
        setMensagem("E-mail é obrigatório.");
        return;
    }

    if (modo === "cadastro" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setMensagem("Digite um e-mail válido.");
        return;
    }

    if (!senha.trim()) {
        setMensagem("Senha é obrigatória.");
        return;
    }

    if (modo === "cadastro" && senha !== confirmarSenha) {
        setMensagem("As senhas não coincidem.");
        return;
    }

        try {

            const url = modo === "login"
    ? "http://localhost:5259/api/Usuario/login"
    : "http://localhost:5259/api/Usuario";

    const resposta = await fetch(url, {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        nome,
        email,
        senha
    })
});

            const texto = await resposta.text();

            let dados;

            try {
                dados = JSON.parse(texto);
            } catch {
                dados = { mensagem: texto };
            }

            if (resposta.ok) {

                if (modo === "login") {
                localStorage.setItem("token", dados.token);
                localStorage.setItem("nomeUsuario", nome);

                setNomeUsuario(nome);
                onLogin(true);

                }else {
                    setMensagem(
                        dados.mensagem || "Cadastro realizado com sucesso!"
                    );

                    setModo("login");
                    setSenha("");
                    setConfirmarSenha("");
                }

            } else {
                setMensagem(
                    dados.mensagem ||
                    dados.title ||
                    "Não foi possível realizar a operação."
                );
            }

        } catch (erro) {
            console.error(erro);
            setMensagem("Não foi possível conectar ao servidor.");
        }
    };

    return (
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

                    {modo === "login" ? "Login" : "Cadastro"}
                </h1>

                <div className="campo">

                    <div className="campo-input">
                        <UserRound />

                        <input
                            type="text"
                            name="nome"
                            placeholder="Nome"
                            value={nome}
                            onChange={(event) => setNome(event.target.value)}
                        />
                    </div>

                    <div className="campo-input">
                        <Mail />

                        <input
                            type="email"
                            name="email"
                            placeholder="E-mail"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                        />
                    </div>

                    <div className="campo-input">
                        <LockKeyhole />

                        <input
                            type="password"
                            name="senha"
                            placeholder="Senha"
                            value={senha}
                            onChange={(event) => setSenha(event.target.value)}
                        />
                    </div>

                    {modo === "cadastro" && (
                        <div className="campo-input">
                            <LockKeyhole />

                            <input
                                type="password"
                                name="confirmarSenha"
                                placeholder="Confirmar senha"
                                value={confirmarSenha}
                                onChange={(event) =>
                                    setConfirmarSenha(event.target.value)
                                }
                            />
                        </div>
                    )}

                </div>

                {mensagem && (
                    <p className="mensagem-login">
                        {mensagem}
                    </p>
                )}

                <button
                    className="botao-login"
                    onClick={autenticar}
                >
                    {modo === "login" ? "Entrar" : "Cadastrar"}
                </button>

                <p className="alternar-modo">
                    {modo === "login"
                        ? "Não tem uma conta? "
                        : "Já possui uma conta? "}

                    <span onClick={alternarModo}>
                        {modo === "login"
                            ? "Cadastre-se"
                            : "Faça login"}
                    </span>
                </p>

            </div>

        </div>
    );
}

export default Login;
