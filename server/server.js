import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
}));

app.use(express.json());

if (!process.env.GEMINI_API_KEY) {
    throw new Error("Missing GEMINI_API_KEY in server/.env");
}

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

app.get("/", (req, res) => {
    res.json({ message: "AI Chat backend is running" });
});

app.post("/api/chat", async (req, res) => {
    try {
        const { message } = req.body;

        if (typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                error: "Please enter a message.",
            });
        }

        const response = await ai.models.generateContent({
            model: "gemini-3.8-flash",
            contents: message.trim(),
        });

        res.json({ reply: response.text });
    } catch (error) {
        console.error("Gemini request failed:", error.message);

        res.status(500).json({
            error: "Unable to get an AI response. Please try again.",
        });
    }
});

app.listen(process.env.PORT || 5000, () => {
    console.log("Backend is running on port 5000");
});
