import { useEffect, useRef } from "react";
import LoadingIndicator from "./LoadingIndicator";
import ErrorMessage from "./ErrorMessage";

export default function ChatMessages({
  messages = [],
  loading = false,
  error = "",
  children,
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages, loading, error]);

  return (
    <section className="messages" ref={containerRef}>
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

