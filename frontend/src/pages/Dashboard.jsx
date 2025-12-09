import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "../api";

export function DashboardPage() {
    const navigate = useNavigate();
    const [pets, setPets] = useState([]);

    function handleGoToCreate() {
        navigate("/dashboard/create");
    }

    async function fetchPets() {
        try {
            const response = await api.get("/pets"); // GET PETS
            setPets(response.data || []);
        } catch (error) {
            console.error("Erro ao buscar pets:", error);
        }
    }

    async function handleDelete(id) {
        if (!confirm("Tem certeza que deseja deletar?")) return;

        try {
            await api.delete(`/pets/${id}`);
            fetchPets(); // recarrega a lista depois de deletar
        } catch (error) {
            console.error("Erro ao deletar pet:", error);
        }
    }

    useEffect(() => {
        fetchPets();
    }, []);

    return (
        <div className="dashboard-page">
            <button onClick={handleGoToCreate} className="btn-cadastrar">
                Cadastrar
            </button>

            {pets.length === 0 ? (
                <p>Nenhum cachorro cadastrado ainda.</p>
            ) : (
                <div className="pets-grid">
                    {pets.map((pet) => (
                        <div key={pet.id} className="pet-card">
                            {pet.img_file && (
                                <img
                                    src={pet.img_file}
                                    alt={pet.name}
                                    className="pet-image"
                                />
                            )}

                            <h3 className="pet-name">{pet.name}</h3>
                            <p className="pet-breed">
                                <strong>Raça:</strong> {pet.breed}
                            </p>

                            {pet.bred_for && (
                                <p className="pet-info">
                                    <strong>Criado para:</strong> {pet.bred_for}
                                </p>
                            )}

                            {pet.life_span && (
                                <p className="pet-info">
                                    <strong>Expectativa de vida:</strong> {pet.life_span}
                                </p>
                            )}

                            {pet.temperament && (
                                <p className="pet-info">
                                    <strong>Temperamento:</strong> {pet.temperament}
                                </p>
                            )}

                            {pet.origin && (
                                <p className="pet-info">
                                    <strong>Origem:</strong> {pet.origin}
                                </p>
                            )}

                            <div className="pet-actions">
                                <button
                                    className="btn btn-edit"
                                    onClick={() => navigate(`/dashboard/edit/${pet.id}`)}
                                > Editar
                                </button>

                                <button
                                    className="btn btn-delete"
                                    onClick={() => handleDelete(pet.id)}
                                > Deletar
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}