import { useState } from "react";
import "./App.css";
import ChatHeader from "./components/ChatHeader";
import ChatMessages from "./components/ChatMessages";
import ChatInput from "./components/ChatInput";
import LoadingIndicator from "./components/LoadingIndicator";
import ErrorMessage from "./components/ErrorMessage";
import { handleInputChange, handleSubmit } from "./Helper";

export default function App() {
  const [state, setState] = useState({
    question: "",
    messages: [],
    loading: false,
    error: "",
  });

  const { question, messages, loading, error } = state;

  function onInputChange(event) {
  handleInputChange(event, setState);
}

function onSubmit(event) {
  return handleSubmit(event, state, setState);
}
  
  return (
    <main className="chat">
      <ChatHeader />

      <ChatMessages
        messages={messages}
        loading={loading}
        error={error}
      >
        {loading && <LoadingIndicator />}
        {error && <ErrorMessage message={error} />}
      </ChatMessages>

      <ChatInput
         value={question}
         onChange={onInputChange}
         onSubmit={onSubmit}
         disabled={loading}
      />
    </main>
  );
}
