import express from "express";
import { saveVoiceToText } from "../controllers/voiceToTextController.js";

const router = express.Router();

router.post("/save", saveVoiceToText);

export default router;
