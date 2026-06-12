const actions = [
  "Check if a buyer is trying to scam me",
  "What price should I sell my Ankara fabric?",
  "I have 10 bags of rice, help me track my stock",
  "How do I grow my WhatsApp business?",
];

export default function QuickActions({ onAction }) {
  return (
    <div className="quick-actions">
      {actions.map((a) => (
        <button key={a} className="quick-btn" onClick={() => onAction(a)}>
          {a}
        </button>
      ))}
    </div>
  );
}
