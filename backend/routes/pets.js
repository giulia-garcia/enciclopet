const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

const PETS_FILE = path.join(__dirname, "..", "data", "pets.json");

// consulta cachorros do arquivo pets.json
function getPetsFromFile() {
  if (!fs.existsSync(PETS_FILE)) {
    return [];
  }

  const data = fs.readFileSync(PETS_FILE, "utf-8");
  if (!data.trim()) return [];
  return JSON.parse(data);
}

// grava pets no arquivo
function savePetsToFile(pets) {
  fs.writeFileSync(PETS_FILE, JSON.stringify(pets, null, 2), "utf-8");
}

/*
 POST /pets - cadastra cachorro
 */
router.post("/", (req, res) => {
  const {
    name,
    breed,
    img_file,
    bred_for,
    life_span,
    temperament,
    origin,
  } = req.body;

  // validações simples
  if (!name || !breed) {
    return res
      .status(400)
      .json({ error: "Nome e raça são obrigatórios." });
  }

  const pets = getPetsFromFile();

  const id = Date.now().toString();

  const novoPet = {
    id,
    name,
    breed,
    img_file,
    bred_for: bred_for || "",
    life_span: life_span || "",
    temperament: temperament || "",
    origin: origin || "",
  };

  pets.push(novoPet);
  savePetsToFile(pets);

  return res.status(201).json({
    message: "Cachorro cadastrado com sucesso.",
    pet: novoPet,
  });
});

/*
 GET /pets - consulta todos os cachorros
 */
router.get("/", (req, res) => {
  const pets = getPetsFromFile();
  return res.status(200).json(pets);
});

/*
 GET /pets/:id - consulta cachorro por id
 */
router.get("/:id", (req, res) => {
  const { id } = req.params;
  const pets = getPetsFromFile();

  const pet = pets.find((p) => p.id === id);
  if (!pet) {
    return res.status(404).json({ error: "Pet não encontrado." });
  }

  return res.status(200).json(pet);
});

/*
 PUT /pets/:id - atualiza cachorro por id
 */
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ error: "Nome é obrigatório." });
  }

  const pets = getPetsFromFile();
  const index = pets.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Pet não encontrado." });
  }

  pets[index].name = name; // atualizamos o nome
  savePetsToFile(pets);

  return res.status(200).json({
    message: "Nome do cachorro atualizado com sucesso.",
    pet: pets[index],
  });
});

/*
 DELETE /pets/:id - remove um cachorro do arquivo pelo id
 */
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  let pets = getPetsFromFile();
  const petExists = pets.some(p => p.id === id);

  if (!petExists) {
    return res.status(404).json({ error: "Pet não encontrado." });
  }

  pets = pets.filter(p => p.id !== id);
  savePetsToFile(pets);

  return res.status(200).json({ message: "Pet deletado com sucesso." });
});

module.exports = router;