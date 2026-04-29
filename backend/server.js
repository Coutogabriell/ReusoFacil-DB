const express = require("express");
const cors    = require("cors");
require("dotenv").config();

const app  = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("."));

app.use("/api/auth",      require("./routes/auth"));
app.use("/api/dicas",     require("./routes/dicas"));
app.use("/api/favoritos", require("./routes/favoritos"));

app.get("/api", (req, res) => {
  res.json({ message: "ReusoFácil API funcionando!" });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});