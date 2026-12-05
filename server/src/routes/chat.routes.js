import { Router } from "express";
import { getHealth, postChat } from "../controllers/chat.controller.js";
import { validateChat } from "../middleware/validateChat.js";

const router = Router();

router.get("/", getHealth);
router.post("/api/chat", validateChat, postChat);

export default router;
