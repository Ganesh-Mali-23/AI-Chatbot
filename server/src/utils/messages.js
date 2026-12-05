import { MAX_HISTORY_MESSAGES } from "../constants/chat.constants.js";

export function normalizeMessages(messages) {
    return messages
        .filter((msg) => msg && typeof msg.text === "string" && msg.text.trim())
        .map((msg) => ({
            role: msg.role === "assistant" ? "assistant" : "user",
            text: msg.text.trim(),
        }));
}

export function formatMessagesForGemini(messages) {
    return messages.map((msg) => ({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: msg.text }],
    }));
}

export function splitConversationHistory(history, currentMessage) {
    const allMessages = [
        ...normalizeMessages(history),
        { role: "user", text: currentMessage.trim() },
    ];

    return {
        olderMessages: allMessages.slice(0, -MAX_HISTORY_MESSAGES),
        recentMessages: allMessages.slice(-MAX_HISTORY_MESSAGES),
    };
}
