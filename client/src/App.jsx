import { useState, useRef, useEffect } from "react";
import ChatWindow from "./components/ChatWindow";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import QuickActions from "./components/QuickActions";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

export default function App() {
  const [messages, setMessages] = useState([
    {
      role: "model",
      content:
        "Oga welcome to TradeBot NG! 🇳🇬 I'm your AI business assistant. Ask me anything about your inventory, pricing, customer questions, or how to spot scams. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("chat");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text) => {
    const userMessage = text || input.trim();
    if (!userMessage || loading) return;

    setInput("");
    const newMessages = [...messages, { role: "user", content: userMessage }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage,
          history: newMessages.slice(0, -1),
        }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "model", content: data.reply || data.error },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          content: "E get error o! Check your connection and try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="app">
      <Header />
      <div className="main">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <div className="content">
          {activeTab === "chat" && (
            <div className="chat-container">
              <ChatWindow messages={messages} loading={loading} bottomRef={bottomRef} />
              <QuickActions onAction={sendMessage} />
              <div className="input-row">
                <textarea
                  className="chat-input"
                  placeholder="Ask about your inventory, pricing, scam alerts..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKey}
                  rows={2}
                />
                <button
                  className="send-btn"
                  onClick={() => sendMessage()}
                  disabled={loading || !input.trim()}
                >
                  {loading ? "..." : "Send"}
                </button>
              </div>
            </div>
          )}
          {activeTab === "features" && <FeaturesPanel />}
          {activeTab === "about" && <AboutPanel />}
        </div>
      </div>
    </div>
  );
}

function FeaturesPanel() {
  return (
    <div className="info-panel">
      <h2>What TradeBot NG Can Do</h2>
      <div className="feature-grid">
        {[
          { icon: "📦", title: "Inventory Tracking", desc: "Tell me your stock levels and I'll help you track what's running low and when to reorder." },
          { icon: "💰", title: "Price Advisor", desc: "Get fair market price suggestions in Naira for any product in the Nigerian market." },
          { icon: "🤖", title: "Customer Service Bot", desc: "I can answer your customers' common questions — availability, price, delivery, returns." },
          { icon: "🚨", title: "Scam Detector", desc: "Describe a transaction and I'll flag if it looks like a scam — fake alerts, overpayment tricks, and more." },
          { icon: "📈", title: "Business Tips", desc: "Get quick, practical advice tailored to Lagos/Nigerian market traders." },
          { icon: "🗣️", title: "Pidgin Friendly", desc: "Talk to me in English or Pidgin — I understand both and respond how you prefer." },
        ].map((f) => (
          <div key={f.title} className="feature-card">
            <span className="feature-icon">{f.icon}</span>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function AboutPanel() {
  return (
    <div className="info-panel">
      <h2>About TradeBot NG</h2>
      <p className="about-text">
        TradeBot NG is an AI-powered commerce assistant built for Nigerian small business owners
        and market traders. It helps traders manage their business smarter — from tracking inventory
        to spotting online scams — all in plain English or Pidgin.
      </p>
      <div className="stats-row">
        <div className="stat-card"><h3>120+</h3><p>AI Startups in Nigeria 2026</p></div>
        <div className="stat-card"><h3>₦300B+</h3><p>Lost to fraud annually</p></div>
        <div className="stat-card"><h3>50M+</h3><p>WhatsApp commerce users in Nigeria</p></div>
      </div>
      <p className="about-text">
        Built for the 234 AI Hackathon &amp; Commerce Fusion 2026 — empowering Nigerian youth through AI.
      </p>
    </div>
  );
}
