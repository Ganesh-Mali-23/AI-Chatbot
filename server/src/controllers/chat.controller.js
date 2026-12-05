import { HEALTH_MESSAGE, STREAM_HEADERS } from "../constants/chat.constants.js";
import { createChatStream, summarizeOlderMessages } from "../services/gemini.service.js";
import {
    formatMessagesForGemini,
    splitConversationHistory,
} from "../utils/messages.js";
import { logTokenUsageAndCost } from "../utils/usage.js";

export function getHealth(req, res) {
    res.json({ message: HEALTH_MESSAGE });
}

export async function postChat(req, res, next) {
    try {
        const { message, history = [] } = req.body;

        const { olderMessages, recentMessages } = splitConversationHistory(
            history,
            message
        );
        const conversationSummary = await summarizeOlderMessages(olderMessages);
        const contents = formatMessagesForGemini(recentMessages);
        const stream = await createChatStream(contents, conversationSummary);

        Object.entries(STREAM_HEADERS).forEach(([key, value]) => {
            res.setHeader(key, value);
        });
        res.flushHeaders();

        let usageMetadata = null;

        for await (const chunk of stream) {
            if (chunk.usageMetadata) {
                usageMetadata = chunk.usageMetadata;
            }
            if (chunk.text) {
                res.write(chunk.text);
            }
        }

        res.end();
        logTokenUsageAndCost(usageMetadata, "Chat");
    } catch (error) {
        next(error);
    }
}
