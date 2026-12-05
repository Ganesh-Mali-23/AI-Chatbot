import { ai } from "../config/gemini.js";
import {
    GEMINI_MODEL,
    MAX_OUTPUT_TOKENS,
    SUMMARY_MAX_OUTPUT_TOKENS,
    SUMMARY_PROMPT_PREFIX,
    SYSTEM_PROMPT,
    THINKING_BUDGET,
} from "../constants/chat.constants.js";
import { logTokenUsageAndCost } from "../utils/usage.js";

export async function summarizeOlderMessages(olderMessages) {
    if (olderMessages.length === 0) return "";

    const transcript = olderMessages
        .map((msg) => `${msg.role === "assistant" ? "Assistant" : "User"}: ${msg.text}`)
        .join("\n");

    if (!transcript) return "";

    try {
        const summaryResponse = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: `${SUMMARY_PROMPT_PREFIX}${transcript}`,
            config: {
                maxOutputTokens: SUMMARY_MAX_OUTPUT_TOKENS,
                thinkingConfig: { thinkingBudget: THINKING_BUDGET },
            },
        });

        logTokenUsageAndCost(summaryResponse.usageMetadata, "Summary");
        return summaryResponse.text?.trim() || "";
    } catch (error) {
        console.error("Failed to summarize older messages:", error.message);
        return "";
    }
}

export async function createChatStream(contents, conversationSummary) {
    const systemInstruction = conversationSummary
        ? `${SYSTEM_PROMPT}\n\nEarlier conversation summary:\n${conversationSummary}`
        : SYSTEM_PROMPT;

    return ai.models.generateContentStream({
        model: GEMINI_MODEL,
        contents,
        config: {
            maxOutputTokens: MAX_OUTPUT_TOKENS,
            thinkingConfig: { thinkingBudget: THINKING_BUDGET },
            systemInstruction,
        },
    });
}
