import { VALIDATION_ERRORS } from "../constants/chat.constants.js";

export function validateChat(req, res, next) {
    const { message, history = [] } = req.body ?? {};

    if (typeof message !== "string" || !message.trim()) {
        return res.status(400).json({
            error: VALIDATION_ERRORS.EMPTY_MESSAGE,
        });
    }

    if (!Array.isArray(history)) {
        return res.status(400).json({
            error: VALIDATION_ERRORS.INVALID_HISTORY,
        });
    }

    next();
}
