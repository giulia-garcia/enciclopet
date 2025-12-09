import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api";

export function EditPetPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [mensagem, setMensagem] = useState("");

  useEffect(() => {
    async function fetchPet() {
      try {
        const res = await api.get(`/pets/${id}`);
        setName(res.data.name || "");
      } catch (error) {
        console.error("Erro ao buscar pet:", error);
        setMensagem("Erro ao carregar dados do cachorro.");
      }
    }

    fetchPet();
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const res = await api.put(`/pets/${id}`, { name });
      setMensagem(res.data.message || "Nome atualizado com sucesso.");

      setTimeout(() => {
        navigate("/dashboard");
      }, 1200);
    } catch (error) {
      console.error("Erro ao atualizar pet:", error);
      const erroApi =
        error.response?.data?.error || "Erro ao atualizar nome do cachorro.";
      setMensagem(erroApi);
    }
  }

  return (
    <div className="page">
      <h1>Editar cachorro</h1>

      <form onSubmit={handleSubmit} className="form">
        <div className="field">
          <label htmlFor="name">Nome</label>
          <input
            id="name"
            type="text"
            placeholder="Novo nome do cachorro"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <button type="submit">Confirmar</button>
      </form>

      {mensagem && <p>{mensagem}</p>}
    </div>
  );
}
