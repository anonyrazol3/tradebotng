const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const Groq = require("groq-sdk");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const SYSTEM_PROMPT = `You are TradeBot NG, an AI assistant built specifically for Nigerian small business owners and market traders.

Your job is to help traders with:
1. Inventory management — track stock, alert low inventory, suggest reorder
2. Customer service — answer common buyer questions about products, pricing, availability
3. Pricing advice — suggest fair market prices based on product type
4. Scam/fraud alerts — warn traders and buyers about common Nigerian e-commerce scams
5. Business tips — short, practical advice for growing a small Nigerian business

Rules:
- Always respond in a friendly, practical tone
- You can mix English and Nigerian Pidgin when appropriate (e.g. "Oga", "abeg", "e dey work")
- Keep responses short and action-focused
- Always relate advice to the Nigerian market context (Lagos traders, WhatsApp commerce, Jiji, Jumia, etc.)
- If asked about prices, give ranges in Naira (₦)
- If you detect a scam pattern being described, warn clearly and explain how to avoid it`;

app.post("/api/chat", async (req, res) => {
  const { message, history } = req.body;
  if (!message) return res.status(400).json({ error: "Message is required" });

  try {
    const messages = [
      { role: "system", content: SYSTEM_PROMPT },
      ...(history || []).map((m) => ({ role: m.role === "model" ? "assistant" : "user", content: m.content })),
      { role: "user", content: message },
    ];

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages,
      max_tokens: 512,
      temperature: 0.7,
    });

    res.json({ reply: completion.choices[0].message.content });
  } catch (err) {
    console.error("AI error:", err.message?.slice(0, 120));
    res.status(500).json({ error: "AI service error. Abeg try again." });
  }
});

app.get("/api/health", (_, res) => res.json({ status: "ok" }));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`TradeBot NG server running on port ${PORT}`));
