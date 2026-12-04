import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();

app.use(cors({
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
}));

app.use(express.json());

if (!process.env.GEMINI_API_KEY) {
    throw new Error("Missing GEMINI_API_KEY in server/.env");
}

const GEMINI_MODEL = "gemini-3.5-flash";
const MAX_HISTORY_MESSAGES = 10;
const MAX_OUTPUT_TOKENS = 500;
const SUMMARY_MAX_OUTPUT_TOKENS = 150;

// Estimated Gemini pricing in USD per 1M tokens (console logging only)
const INPUT_PRICE_PER_1M_TOKENS = 0.10;
const OUTPUT_PRICE_PER_1M_TOKENS = 0.40;

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

function normalizeMessages(messages) {
    return messages
        .filter((msg) => msg && typeof msg.text === "string" && msg.text.trim())
        .map((msg) => ({
            role: msg.role === "assistant" ? "assistant" : "user",
            text: msg.text.trim(),
        }));
}

function formatMessagesForGemini(messages) {
    return messages.map((msg) => ({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: msg.text }],
    }));
}

function splitConversationHistory(history, currentMessage) {
    const allMessages = [
        ...normalizeMessages(history),
        { role: "user", text: currentMessage.trim() },
    ];

    return {
        olderMessages: allMessages.slice(0, -MAX_HISTORY_MESSAGES),
        recentMessages: allMessages.slice(-MAX_HISTORY_MESSAGES),
    };
}

function logTokenUsageAndCost(usageMetadata, label = "Chat") {
    if (!usageMetadata) return;

    const inputTokens = usageMetadata.promptTokenCount ?? 0;
    const outputTokens = usageMetadata.candidatesTokenCount ?? 0;
    const totalTokens = usageMetadata.totalTokenCount ?? inputTokens + outputTokens;

    const inputCost = (inputTokens / 1_000_000) * INPUT_PRICE_PER_1M_TOKENS;
    const outputCost = (outputTokens / 1_000_000) * OUTPUT_PRICE_PER_1M_TOKENS;
    const totalCost = inputCost + outputCost;

    console.log(`[${label} Usage]`, {
        inputTokens,
        outputTokens,
        totalTokens,
        estimatedCostUSD: `$${totalCost.toFixed(6)}`,
    });
}

async function summarizeOlderMessages(olderMessages) {
    if (olderMessages.length === 0) return "";

    const transcript = olderMessages
        .map((msg) => `${msg.role === "assistant" ? "Assistant" : "User"}: ${msg.text}`)
        .join("\n");

    if (!transcript) return "";

    try {
        const summaryResponse = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: `Summarize the key context, facts, and user questions from this earlier conversation in 3-5 concise bullet points:\n\n${transcript}`,
            config: {
                maxOutputTokens: SUMMARY_MAX_OUTPUT_TOKENS,
                thinkingConfig: { thinkingBudget: 0 },
            },
        });

        logTokenUsageAndCost(summaryResponse.usageMetadata, "Summary");
        return summaryResponse.text?.trim() || "";
    } catch (error) {
        console.error("Failed to summarize older messages:", error.message);
        return "";
    }
}

app.get("/", (req, res) => {
    res.json({ message: "AI Chat backend is running" });
});

app.post("/api/chat", async (req, res) => {
    try {
        const { message, history = [] } = req.body;

        if (typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                error: "Please enter a message.",
            });
        }
        if (!Array.isArray(history)) {
            return res.status(400).json({
                error: "Invalid conversation history.",
            });
        }

        const { olderMessages, recentMessages } = splitConversationHistory(history, message);
        const conversationSummary = await summarizeOlderMessages(olderMessages);
        const contents = formatMessagesForGemini(recentMessages);

        const config = {
            maxOutputTokens: MAX_OUTPUT_TOKENS,
            thinkingConfig: { thinkingBudget: 0 },
            ...(conversationSummary && {
                systemInstruction: `Earlier conversation summary:\n${conversationSummary}`,
            }),
        };

        const stream = await ai.models.generateContentStream({
            model: GEMINI_MODEL,
            contents,
            config,
        });

        res.setHeader("Content-Type", "text/plain; charset=utf-8");
        res.setHeader("Cache-Control", "no-cache");
        res.setHeader("X-Content-Type-Options", "nosniff");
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
        console.error("Gemini request failed:", error.message);

        if (res.headersSent) {
            res.end();
            return;
        }

        res.status(500).json({
            error: "Unable to get an AI response. Please try again.",
        });
    }
});

app.listen(process.env.PORT || 5000, () => {
    console.log("Backend is running on port 5000");
});
