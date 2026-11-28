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

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Request failed");
      }

      setState((prevState) => ({
        ...prevState,
        messages: [
          ...prevState.messages,
          { role: "assistant", text: data.reply },
        ],
      }));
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