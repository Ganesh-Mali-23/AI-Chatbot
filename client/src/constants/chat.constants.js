const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const CHAT_API_URL = `${API_BASE_URL}/api/chat`;

export const INITIAL_CHAT_STATE = {
  question: "",
  messages: [],
  loading: false,
  error: "",
};

export const ERROR_MESSAGES = {
  REQUEST_FAILED:
    "Something went wrong while getting a response. Please try again.",
  STREAMING_UNSUPPORTED: "Streaming is not supported by the browser.",
  NETWORK_ERROR:
    "Unable to connect to the AI server. Please make sure the backend is running and try again.",
  GENERIC: "Something went wrong. Please try again.",
};
