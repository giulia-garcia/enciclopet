require("dotenv").config();
const express = require("express");
const cors = require("cors");

// importando rotas
const authRoutes = require("./routes/auth"); 
const petsRoutes = require("./routes/pets");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// rotas de autenticação (/auth/register, /auth/login)
app.use("/auth", authRoutes);

// rotas de crud pets (post, get, get:id, put:id, delete:id)
app.use("/pets", petsRoutes);

app.listen(PORT, () => {
  console.log(`servidor rodando na porta ${PORT}`);
});
