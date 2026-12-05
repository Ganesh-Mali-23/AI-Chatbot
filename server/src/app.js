import express from "express";
import cors from "cors";
import { CLIENT_ORIGINS } from "./config/env.js";
import chatRoutes from "./routes/chat.routes.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(cors({
    origin: CLIENT_ORIGINS,
}));

app.use(express.json());
app.use(chatRoutes);
app.use(errorHandler);

export default app;