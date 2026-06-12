export default function ChatWindow({ messages, loading, bottomRef }) {
  return (
    <div className="chat-window">
      {messages.map((msg, i) => (
        <div key={i} className={`message ${msg.role === "user" ? "user" : "bot"}`}>
          {msg.role === "model" && <span className="bot-avatar">🤖</span>}
          <div className="message-bubble">
            {msg.content.split("\n").map((line, j) => (
              <span key={j}>
                {line}
                {j < msg.content.split("\n").length - 1 && <br />}
              </span>
            ))}
          </div>
          {msg.role === "user" && <span className="user-avatar">👤</span>}
        </div>
      ))}
      {loading && (
        <div className="message bot">
          <span className="bot-avatar">🤖</span>
          <div className="message-bubble typing">
            <span />
            <span />
            <span />
          </div>
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  );
}
