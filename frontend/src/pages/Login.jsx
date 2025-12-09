import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { api } from "../api";

export function LoginPage() {
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [mensagem, setMensagem] = useState("");
    const [tipoMensagem, setTipoMensagem] = useState(null);
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            const response = await api.post("/auth/login", {
                email,
                password: senha,
            });

            console.log("LOGIN OK ->", response.data);

            // salva o token pra usar nas rotas privadas
            localStorage.setItem("token", response.data.token);
            localStorage.setItem("userEmail", email);

            setMensagem("Login com sucesso!");
            setTipoMensagem("success");
            navigate("/dashboard");

        } catch (error) {
            console.error("LOGIN ERRO ->", error);
            const erroApi = error.response?.data?.error;
            setMensagem(erroApi);
        }
    }

    return (
        <div className="page">
            <h1>Login</h1>

            <form onSubmit={handleSubmit} className="form">
                <div className="field">
                    <label htmlFor="email">E-mail</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="seu@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div className="field">
                    <label htmlFor="senha">Senha</label>
                    <input
                        id="senha"
                        type="password"
                        placeholder="sua senha"
                        value={senha}
                        onChange={(e) => setSenha(e.target.value)}
                    />
                </div>

                <button type="submit">Entrar</button>
            </form>

            {mensagem && (
                <div
                    className={
                        tipoMensagem === "success"
                            ? "feedback feedback-success"
                            : "feedback feedback-error"
                    }
                >
                    {mensagem}
                </div>
            )}

            <p className="link-extra">
                Não tem conta? <Link to="/register">Cadastrar</Link>
            </p>
        </div>
    );
}
