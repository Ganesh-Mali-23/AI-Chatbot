import { CHAT_API_URL, ERROR_MESSAGES } from "../constants/chat.constants";

export async function sendChatMessage({ message, history }) {
  const response = await fetch(CHAT_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message,
      history,
    }),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.error || ERROR_MESSAGES.REQUEST_FAILED);
  }

  if (!response.body) {
    throw new Error(ERROR_MESSAGES.STREAMING_UNSUPPORTED);
  }

  return response;
}
