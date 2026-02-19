import express from "express";
import { saveTextToSign } from "../controllers/textToSignController.js";

const router = express.Router();

/**
 * POST /api/text-to-sign
 */
router.post("/", saveTextToSign);

export default router;
