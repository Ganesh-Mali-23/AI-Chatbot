import {
    INPUT_PRICE_PER_1M_TOKENS,
    OUTPUT_PRICE_PER_1M_TOKENS,
    TOKENS_PER_MILLION,
} from "../constants/chat.constants.js";

export function logTokenUsageAndCost(usageMetadata, label = "Chat") {
    if (!usageMetadata) return;

    const inputTokens = usageMetadata.promptTokenCount ?? 0;
    const outputTokens = usageMetadata.candidatesTokenCount ?? 0;
    const totalTokens = usageMetadata.totalTokenCount ?? inputTokens + outputTokens;

    const inputCost = (inputTokens / TOKENS_PER_MILLION) * INPUT_PRICE_PER_1M_TOKENS;
    const outputCost = (outputTokens / TOKENS_PER_MILLION) * OUTPUT_PRICE_PER_1M_TOKENS;
    const totalCost = inputCost + outputCost;

    console.log(`[${label} Usage]`, {
        inputTokens,
        outputTokens,
        totalTokens,
        estimatedCostUSD: `$${totalCost.toFixed(6)}`,
    });
}
