// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(express.json({ limit: "1mb" }));
app.use(cors({ origin: "http://localhost:5173" }));

app.get("/", (req, res) => res.send("Server is up"));

app.post("/api/chat", async (req, res) => {
  try {
    const message = req.body?.message;
    if (!message) return res.status(400).json({ error: "Missing 'message' in request body" });

    const model = process.env.HF_MODEL || "openai/gpt-oss-120b:fastest";

    const hfRes = await fetch("https://router.huggingface.co/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.HF_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model,
        stream: false,
        messages: [{ role: "user", content: message }]
      })
    });

    const raw = await hfRes.text();
    if (!hfRes.ok) {
      console.error("HF error:", hfRes.status, raw);
      return res.status(hfRes.status).send(raw);
    }

    const data = JSON.parse(raw);
    const reply = data.choices?.[0]?.message?.content;
    if (!reply) return res.status(502).json({ error: "Unexpected response", raw: data });

    return res.json({ reply });
  } catch (err) {
    console.error("Server error:", err);
    return res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`API server listening on http://localhost:${PORT}`));
