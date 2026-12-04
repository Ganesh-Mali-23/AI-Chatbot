  export function handleInputChange(event ,setState) {
    setState((prevState) => ({
      ...prevState,
      question: event.target.value,
    }));
  }

  export async function handleSubmit(event,state,setState) {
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
      const response = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: questionText,
          history: previousHistory,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Request failed");
      }

      if (!response.body) {
        throw new Error("Streaming is not supported by the browser.");
      }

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
      setState((prevState) => ({
        ...prevState,
        error: err.message || "Unable to contact the server.",
      }));
    } finally {
      setState((prevState) => ({
        ...prevState,
        loading: false,
      }));
    }
  }