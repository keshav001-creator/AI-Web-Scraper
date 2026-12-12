import express from "express";
import { handleSummarize } from "../controller/summarize.controller.js";

const router = express.Router();

router.post("/summarize", handleSummarize);

export default router;