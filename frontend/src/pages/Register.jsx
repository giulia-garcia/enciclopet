import { useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api"; // helper

export function RegisterPage() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmacaoSenha, setConfirmacaoSenha] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [tipoMensagem, setTipoMensagem] = useState(null); 

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const response = await api.post("/auth/register", {
        email,
        password: senha,
        confirmPassword: confirmacaoSenha,
      });

      setMensagem(response.data.message || "Usuário cadastrado com sucesso.");
      setTipoMensagem("success");
      console.log("REGISTER OK ->", response.data);

      // limpa os campos:
      setEmail("");
      setSenha("");
      setConfirmacaoSenha("");
    } catch (error) {
      console.error("REGISTER ERRO ->", error);

      const erroApi =
        error.response?.data?.error || "Erro ao cadastrar usuário.";
      setMensagem(erroApi);
      setTipoMensagem("error");
    }
  }

  return (
    <div className="page">
      <h1>Criar conta</h1>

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
            placeholder="mínimo 4 caracteres"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="confirmacaoSenha">Confirmar senha</label>
          <input
            id="confirmacaoSenha"
            type="password"
            placeholder="repita a senha"
            value={confirmacaoSenha}
            onChange={(e) => setConfirmacaoSenha(e.target.value)}
          />
        </div>

        <button type="submit">Cadastrar</button>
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
        Já tem conta? <Link to="/login">Fazer login</Link>
      </p>
    </div>
  );
}