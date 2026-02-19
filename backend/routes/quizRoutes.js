import express from "express";
import { saveQuizActivity } from "../controllers/quizController.js";

const router = express.Router();

router.post("/", saveQuizActivity);

export default router;
