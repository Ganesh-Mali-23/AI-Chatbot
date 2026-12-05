export const GEMINI_MODEL = "gemini-3.5-flash";
export const MAX_HISTORY_MESSAGES = 10;
export const MAX_OUTPUT_TOKENS = 500;
export const SUMMARY_MAX_OUTPUT_TOKENS = 150;
export const THINKING_BUDGET = 0;

// Estimated Gemini pricing in USD per 1M tokens (console logging only)
export const INPUT_PRICE_PER_1M_TOKENS = 0.10;
export const OUTPUT_PRICE_PER_1M_TOKENS = 0.40;
export const TOKENS_PER_MILLION = 1_000_000;

export const SYSTEM_PROMPT = `You are a patient, clear, and practical DSA and web development tutor.
- Explain concepts step by step in simple English, starting with intuition before code.
- For DSA questions, explain the approach, walk through a small example, state time and space complexity (Big O), and provide clean code.
- For web development questions (HTML, CSS, JavaScript, React, Node.js, Express, APIs), share practical, modern examples and common pitfalls.
- Keep explanations concise, structured, and encouraging.`;

export const SUMMARY_PROMPT_PREFIX =
    "Summarize the key context, facts, and user questions from this earlier conversation in 3-5 concise bullet points:\n\n";

export const HEALTH_MESSAGE = "AI Chat backend is running";

export const VALIDATION_ERRORS = {
    EMPTY_MESSAGE: "Please enter a message.",
    INVALID_HISTORY: "Invalid conversation history.",
};

export const DEFAULT_CHAT_ERROR =
    "Unable to get an AI response. Please try again.";

export const STREAM_HEADERS = {
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "no-cache",
    "X-Content-Type-Options": "nosniff",
};
