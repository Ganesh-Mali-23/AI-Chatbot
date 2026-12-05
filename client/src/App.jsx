import "./App.css";
import ChatHeader from "./components/ChatHeader";
import ChatMessages from "./components/ChatMessages";
import ChatInput from "./components/ChatInput";
import LoadingIndicator from "./components/LoadingIndicator";
import ErrorMessage from "./components/ErrorMessage";
import { useChat } from "./hooks/useChat";

export default function App() {
  const {
    question,
    messages,
    loading,
    error,
    isWaitingForFirstWord,
    handleInputChange,
    handleSubmit,
  } = useChat();

  return (
    <main className="chat">
      <ChatHeader />

      <ChatMessages
        messages={messages}
        loading={isWaitingForFirstWord}
        error={error}
      >
        {isWaitingForFirstWord && <LoadingIndicator />}
        {error && <ErrorMessage message={error} />}
      </ChatMessages>

      <ChatInput
        value={question}
        onChange={handleInputChange}
        onSubmit={handleSubmit}
        disabled={loading}
      />
    </main>
  );
}
