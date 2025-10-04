import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();

// Middlewares
app.use(express.json()); // para receber JSON no body
app.use(cors()); // para permitir requisições de outros domínios

// ----------------------
// Rotas
// ----------------------

// rota de teste
app.get("/", (req, res) => {
  res.send("API funcionando 🚀");
});

// exemplo de rota futura para jardins
// app.use("/jardins", require("./routes/jardins"));

// ----------------------
// Conexão com MongoDB
// ----------------------
const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB conectado com sucesso ✅");

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT} 🚀`));
  } catch (err) {
    console.error("Erro ao conectar ao MongoDB:", err);
    process.exit(1); // encerra o servidor se não conseguir conectar
  }
};

startServer();
 