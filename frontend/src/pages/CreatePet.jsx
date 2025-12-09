import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";
import axios from "axios";

// KEY API
const DOG_API_KEY = "live_OvSbDmiNkPN957wvf440kIM0K5mnkSQc6GlYCd3QEndFSsZOdIWLJxfboehP35VJ";

export function CreatePetPage() {
    const [name, setName] = useState("");
    const [breedInput, setBreedInput] = useState(""); // o que o usuário digita
    const [breedOptions, setBreedOptions] = useState([]); // opções da API
    const [selectedBreed, setSelectedBreed] = useState(null); // raça selecionada
    const [mensagem, setMensagem] = useState("");
    const navigate = useNavigate();

    async function handleBreedChange(e) {
        const value = e.target.value;
        setBreedInput(value);
        setSelectedBreed(null); // limpamos a seleção se ele voltar a digitar

        if (value.length < 2) {
            setBreedOptions([]);
            return;
        }

        try {
            const res = await axios.get(
                "https://api.thedogapi.com/v1/breeds/search",
                {
                    params: { q: value },
                    headers: { "x-api-key": DOG_API_KEY },
                }
            );

            setBreedOptions(res.data);
        } catch (err) {
            console.error("Erro ao buscar raças:", err);
            setBreedOptions([]);
        }
    }

    function handleSelectBreed(e) {
        const id = Number(e.target.value);
        const breed = breedOptions.find((b) => b.id === id) || null;
        setSelectedBreed(breed);
    }

    async function handleSubmit(e) {
        e.preventDefault();

        if (!name.trim()) {
            setMensagem("Informe o nome do cachorro.");
            return;
        }

        if (!selectedBreed) {
            setMensagem("Selecione uma raça válida da lista.");
            return;
        }

        try {
            const imgUrl = selectedBreed?.image?.url;

            const response = await api.post("/pets", { // POST - rota criar pet
                name,
                breed: selectedBreed.name,
                img_file: imgUrl,
                bred_for: selectedBreed.bred_for || "",
                life_span: selectedBreed.life_span || "",
                temperament: selectedBreed.temperament || "",
                origin: selectedBreed.origin || "",
            });
            setMensagem(response.data.message || "Cachorro cadastrado com sucesso!");

            setTimeout(() => {
                navigate("/dashboard");
            }, 1200);
        } catch (error) {
            console.error("ERRO AO CADASTRAR PET ->", error);
            const erroApi =
                error.response?.data?.error || "Erro ao cadastrar cachorro.";
            setMensagem(erroApi);
        }
    }

    return (
        <div className="page">
            <h1>Cadastrar cachorro</h1>

            <form onSubmit={handleSubmit} className="form">
                <div className="field">
                    <label htmlFor="name">Nome</label>
                    <input
                        id="name"
                        type="text"
                        placeholder="Nome do cachorro"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>

                <div className="field">
                    <label htmlFor="breed">Raça</label>
                    <input
                        id="breed"
                        type="text"
                        placeholder="Digite para buscar raça"
                        value={breedInput}
                        onChange={handleBreedChange}
                    />
                </div>

                {breedOptions.length > 0 && (
                    <div className="field">
                        <label>Selecione a raça</label>
                        <select
                            value={selectedBreed?.id || ""}
                            onChange={handleSelectBreed}
                        >
                            <option value="">-- escolha uma opção --</option>
                            {breedOptions.map((breed) => (
                                <option key={breed.id} value={breed.id}>
                                    {breed.name}
                                </option>
                            ))}
                        </select>
                    </div>
                )}

                {selectedBreed && (
                    <div style={{ marginTop: "16px", textAlign: "center" }}>
                        <p>Pré-visualização da raça: {selectedBreed.name}</p>
                        <img
                            src={
                                selectedBreed.image?.url
                            }
                            alt={selectedBreed.name}
                            style={{ maxWidth: "250px", borderRadius: "8px" }}
                        />
                    </div>
                )}


                <button type="submit">Confirmar</button>
            </form>

            {mensagem && <p>{mensagem}</p>}
        </div>
    );
}