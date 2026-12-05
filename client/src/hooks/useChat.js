import { useState } from "react";
import {
  ERROR_MESSAGES,
  INITIAL_CHAT_STATE,
} from "../constants/chat.constants";
import { sendChatMessage } from "../services/chatApi";

export function useChat() {
  const [state, setState] = useState(INITIAL_CHAT_STATE);
  const { question, messages, loading, error } = state;

  const isWaitingForFirstWord =
    loading && messages[messages.length - 1]?.role !== "assistant";

  function handleInputChange(event) {
    setState((prevState) => ({
      ...prevState,
      question: event.target.value,
    }));
  }

  async function handleSubmit(event) {
    if (event?.preventDefault) {
      event.preventDefault();
    }

    const questionText = state.question.trim();
    if (!questionText || state.loading) return;

    const previousHistory = state.messages;

    setState((prevState) => ({
      ...prevState,
      messages: [
        ...prevState.messages,
        { role: "user", text: questionText },
      ],
      question: "",
      loading: true,
      error: "",
    }));

    try {
      const response = await sendChatMessage({
        message: questionText,
        history: previousHistory,
      });

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let fullReply = "";
      let assistantMessageAdded = false;

      const updateLastAssistantMessage = (text) => {
        if (!assistantMessageAdded) {
          assistantMessageAdded = true;
          setState((prevState) => ({
            ...prevState,
            messages: [
              ...prevState.messages,
              { role: "assistant", text },
            ],
          }));
          return;
        }

        setState((prevState) => {
          const updatedMessages = [...prevState.messages];
          updatedMessages[updatedMessages.length - 1] = {
            role: "assistant",
            text,
          };

          return {
            ...prevState,
            messages: updatedMessages,
          };
        });
      };

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunkText = decoder.decode(value, { stream: true });
        if (!chunkText) continue;

        fullReply += chunkText;
        updateLastAssistantMessage(fullReply);
      }

      const remainingText = decoder.decode();
      if (remainingText) {
        fullReply += remainingText;
        updateLastAssistantMessage(fullReply);
      }
    } catch (err) {
      const isNetworkError =
        err instanceof TypeError || err.message === "Failed to fetch";
      const friendlyError = isNetworkError
        ? ERROR_MESSAGES.NETWORK_ERROR
        : err.message || ERROR_MESSAGES.GENERIC;

      setState((prevState) => ({
        ...prevState,
        error: friendlyError,
      }));
    } finally {
      setState((prevState) => ({
        ...prevState,
        loading: false,
      }));
    }
  }

  return {
    question,
    messages,
    loading,
    error,
    isWaitingForFirstWord,
    handleInputChange,
    handleSubmit,
  };
}
