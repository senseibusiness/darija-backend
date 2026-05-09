require("dotenv").config();

const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// 🔥 ROUTE TRADUCTION
app.post("/translate", async (req, res) => {
  try {
    const { text, source, target } = req.body;

    if (!text) {
      return res.status(400).json({ error: "Text required" });
    }

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.2,
      messages: [
        {
          role: "user",
          content: `Tu es un moteur de traduction automatique.

MISSION UNIQUE :
Traduire le texte de ${source} vers ${target}.

RÈGLES ABSOLUES (IMPORTANT) :
- Tu ne dois JAMAIS expliquer
- Tu ne dois JAMAIS ajouter de phrase
- Tu ne dois JAMAIS dire "se traduit par"
- Tu ne dois donner QUE la traduction finale

FORMAT DE SORTIE OBLIGATOIRE :
une seule ligne = traduction uniquement

RÈGLES SELON LA LANGUE :

SI target = darija :
- darija marocaine
- alphabet latin
- naturel
- pas de français
- pas d'arabe classique

SI target = français :
- français correct
- naturel
- pas de darija
- pas d'arabe

EXEMPLES :
Bonjour → Salam
Comment ça va → kif dayr
kif dayr → Comment ça va
ghadi l piscine → je vais à la piscine




Texte : ${text}`,
        },
      ],
    });

    const result = completion.choices[0].message.content;

    res.json({ translatedText: result });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 🚀 LANCER SERVEUR
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
});