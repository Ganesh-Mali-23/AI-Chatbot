import { DEFAULT_CHAT_ERROR } from "../constants/chat.constants.js";

export function errorHandler(error, req, res, next) {
    void next;
    console.error("Gemini request failed:", error.message);

    if (res.headersSent) {
        res.end();
        return;
    }

    res.status(error.statusCode || 500).json({
        error: error.publicMessage || DEFAULT_CHAT_ERROR,
    });
}
