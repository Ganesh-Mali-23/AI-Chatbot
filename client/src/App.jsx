import { useState } from "react";
import "./App.css";

export default function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    const question = message.trim();
    if (!question || loading) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", text: question },
    ]);

    setMessage("");
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: question,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Request failed");
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: data.reply },
      ]);
    } catch (err) {
      setError(err.message || "Unable to contact the server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="chat">
      <h1>AI Chat</h1>

      <section className="messages">
        {messages.map((item, index) => (
          <div key={index} className={item.role}>
            <strong>
              {item.role === "user" ? "You" : "AI"}
            </strong>
            <p>{item.text}</p>
          </div>
        ))}

        {loading && <p>AI is thinking...</p>}
        {error && <p className="error">{error}</p>}
      </section>

      <form onSubmit={handleSubmit}>
        <input
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Ask something..."
          disabled={loading}
        />

        <button disabled={loading || !message.trim()}>
          Send
        </button>
      </form>
    </main>
  );
}
