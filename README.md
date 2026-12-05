# AI Chatbot (DSA & Web Development Tutor)

A full-stack AI chatbot built with React and Express, powered by the Google Gemini API. It streams responses word-by-word in real time and acts as a structured, beginner-friendly Data Structures & Algorithms (DSA) and web development tutor.

## Features

- **Live Streaming Responses:** Uses Gemini's `generateContentStream` on the backend and `ReadableStream` (`response.body.getReader()`) on the frontend to display replies chunk-by-chunk as they are generated.
- **DSA & Web Development Tutor Persona:** Configured with a dedicated system prompt to explain concepts step by step with examples and Big O complexity where relevant.
- **Smart History Management:** Sends only the last 10 messages directly to Gemini and summarizes older messages automatically so long conversations keep context without high token usage.
- **Reply Length Control:** Caps responses at `500` output tokens (`maxOutputTokens: 500`).
- **Server-Side Token & Cost Logging:** Logs input, output, total tokens, and estimated USD cost in the backend console for every request.
- **Polished Chat UX:** Shows a loading indicator while waiting for the first word, disables input/send while replying, auto-scrolls to the latest message, and displays friendly error messages if a request fails.

## Tech Stack

- **Frontend:** React 19, Vite, CSS
- **Backend:** Node.js, Express 5, CORS, dotenv
- **AI SDK:** `@google/genai` (`gemini-3.5-flash`)

## Project Structure

```text
AI_Chatbot/
├── client/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/     # ChatHeader, ChatMessages, ChatInput, LoadingIndicator, ErrorMessage
│   │   ├── App.jsx         # Main app state & component coordination
│   │   ├── Helper.js       # Input change & streaming submit handlers
│   │   └── App.css         # Chat layout & styles
│   └── package.json
├── server/                 # Express backend
│   ├── server.js           # API routes, Gemini streaming, summarization, token logging
│   ├── .gitignore          # Ignores node_modules and .env
│   └── package.json
└── README.md
```

## Setup Steps

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd AI_Chatbot
   ```

2. **Install backend dependencies:**
   ```bash
   cd server
   npm install
   ```

3. **Configure backend environment variables:**
   Create a `.env` file inside the `server/` directory (see **Environment Variables** below).

4. **Start the backend server:**
   ```bash
   npm run dev
   ```
   The backend runs on `http://localhost:5000` by default.

5. **Install frontend dependencies (in a new terminal):**
   ```bash
   cd client
   npm install
   ```

6. **Start the frontend dev server:**
   ```bash
   npm run dev
   ```
   Open the Vite URL shown in the terminal (usually `http://localhost:5173`).

## Environment Variables

Create `server/.env` with the following variables:

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `GEMINI_API_KEY` | Yes | — | Your Google Gemini API key from Google AI Studio |
| `PORT` | No | `5000` | Port for the Express backend server |

Example `server/.env`:
```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000
```

> **Note:** `server/.env` is listed in `server/.gitignore` so your API key is never committed to GitHub.

## Screenshots

<!-- Replace the placeholder below with actual screenshots of your running chatbot -->
![AI Chatbot Screenshot](./screenshots/chat-preview.png)
