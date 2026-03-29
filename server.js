// server.js
const express = require("express");
const axios = require("axios");
const path = require("path");

const app = express();
app.use(express.json());

// Sirve archivos estáticos (index.html, CSS, JS)
app.use(express.static(path.join(__dirname)));

// Tu API Key desde variable de entorno
const API_KEY = process.env.ANTHROPIC_AUTH_TOKEN;

// Endpoint para recibir mensajes del chat
app.post("/chat", async (req, res) => {
  const userMessage = req.body.message;

  try {
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openrouter/free",
        messages: [{ role: "user", content: userMessage }]
      },
      {
        headers: {
          "Authorization": `Bearer ${API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    res.json({
      reply: response.data.choices[0].message.content
    });

  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: "Error con la API" });
  }
});

// Endpoint ligero para mantener el servidor despierto
app.get("/ping", (req, res) => {
  res.send("Servidor activo 🚀");
});

// Servir la página principal
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Puerto de Render o local
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Servidor corriendo en puerto " + PORT);
});
