const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

// 🔐 TU API KEY (sin espacios)
const API_KEY = process.env.ANTHROPIC_AUTH_TOKEN;

// Ruta para evitar que se duerma
app.get("/", (req, res) => {
  res.send("Servidor activo 🚀");
});

// Endpoint
app.post("/chat", async (req, res) => {
  const userMessage = req.body.message;

  try {
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openrouter/free",
        messages: [
          { role: "user", content: userMessage }
        ]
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
    res.status(500).json({ error: "Error con la API" });
  }
});

// 🔥 ESTE ES EL CAMBIO IMPORTANTE
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Servidor corriendo en puerto " + PORT);
});
app.get("/", (req, res) => {
  res.send("Servidor activo 🚀");
});