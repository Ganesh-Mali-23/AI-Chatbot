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

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

app.get("/", (req, res) => {
    res.json({ message: "AI Chat backend is running" });
});

app.post("/api/chat", async (req, res) => {
    try {
        const { message , history = []} = req.body;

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
        
        const previousMessages = history.map((msg) => ({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: msg.text }],
        }));

        const content = [
          ...previousMessages,
          {
            role: "user",
            parts: [{ text: message.trim() }],
          },
        ];
        const stream = await ai.models.generateContentStream({
            model: "gemini-3.5-flash",
            contents: content,
        });

        res.setHeader("Content-Type", "text/plain; charset=utf-8");
        res.setHeader("Cache-Control", "no-cache");
        res.setHeader("X-Content-Type-Options", "nosniff");
        res.flushHeaders();

        for await (const chunk of stream) {
            if (chunk.text) {
                res.write(chunk.text);
            }
        }

        res.end();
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
