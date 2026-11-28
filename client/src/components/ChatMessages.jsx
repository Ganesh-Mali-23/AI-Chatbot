import LoadingIndicator from "./LoadingIndicator";
import ErrorMessage from "./ErrorMessage";

export default function ChatMessages({
  messages = [],
  loading = false,
  error = "",
  children,
}) {
  return (
    <section className="messages">
      {messages.map((item, index) => (
        <div key={index} className={item.role}>
          <strong>{item.role === "user" ? "You" : "AI"}</strong>
          <p>{item.text}</p>
        </div>
      ))}

      {loading && !children && <LoadingIndicator />}
      {error && !children && <ErrorMessage message={error} error={error} />}
      {children}
    </section>
  );
}

