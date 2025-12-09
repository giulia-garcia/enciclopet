const express = require("express");
const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET;

const router = express.Router();

const USERS_FILE = path.join(__dirname, "..", "data", "users.json");

// lê usuários do arquivo
function getUsersFromFile() {
  if (!fs.existsSync(USERS_FILE)) {
    return [];
  }

  const data = fs.readFileSync(USERS_FILE, "utf-8");
  if (!data.trim()) return [];
  return JSON.parse(data);
}

// grava usuários no arquivo
function saveUsersToFile(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), "utf-8");
}

// helper simples pra validar email com regex
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/*
 POST /auth/register - criar conta - body: { email, password, confirmPassword }
 */
router.post("/register", async (req, res) => {
  const { email, password, confirmPassword } = req.body;

  // 1) campos obrigatórios
  if (!email || !password || !confirmPassword) {
    return res.status(400).json({
      error: "Todos os campos são obrigatórios (email, senha, confirmação de senha).",
    });
  }

  // 2) email válido
  if (!isValidEmail(email)) {
    return res.status(400).json({
      error: "E-mail inválido.",
    });
  }

  // 3) senha mínima de 4 caracteres
  if (password.length < 4 || confirmPassword.length < 4) {
    return res.status(400).json({
      error: "Senha deve ter no mínimo 4 caracteres.",
    });
  }

  // 4) senha e confirmação iguais
  if (password !== confirmPassword) {
    return res.status(400).json({
      error: "Senhas não batem.",
    });
  }

  const users = getUsersFromFile();

  // 5) e-mail único
  const emailJaExiste = users.some((user) => user.email === email);
  if (emailJaExiste) {
    return res.status(409).json({
      error: "Já existe um usuário cadastrado com esse e-mail.",
    });
  }

  // 6) gerar id simples (pode trocar por uuid se quiser)
  const id = Date.now().toString();

  // 7) gerar hash da senha
  const passwordHash = await bcrypt.hash(password, 10);

  const novoUsuario = {
    id,
    email,
    password: passwordHash,
  };

  users.push(novoUsuario);
  saveUsersToFile(users);

  return res.status(201).json({
    message: "Usuário cadastrado com sucesso.",
    user: {
      id,
      email,
    },
  });
});

/*
 POST /auth/login - fazer login - body: { email, password }
 */
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  // 1) campos obrigatórios
  if (!email || !password) {
    return res
      .status(400)
      .json({ error: "E-mail e senha são obrigatórios." });
  }

  const users = getUsersFromFile();

  // 2) verifica se usuário existe
  const user = users.find((u) => u.email === email);
  if (!user) {
    return res.status(401).json({ error: "Usuário ou senha inválidos." });
  }

  // 3) compara senha com hash
  const senhaConfere = await bcrypt.compare(password, user.password);
  if (!senhaConfere) {
    return res.status(401).json({ error: "Usuário ou senha inválidos." });
  }

  // 4) gera token JWT
  const token = jwt.sign(
    { id: user.id, email: user.email },
    JWT_SECRET,
    { expiresIn: "1h" }
  );

  return res.status(200).json({
    message: "Login realizado com sucesso.",
    token,
    user: {
      id: user.id,
      email: user.email,
    },
  });
});

module.exports = router;