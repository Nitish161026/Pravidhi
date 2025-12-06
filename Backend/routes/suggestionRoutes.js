import express from "express";
import {
  addSuggestion,
  getSuggestions,
  getSuggestionById,
  deleteSuggestion,
} from "../controllers/suggestionController.js";
import upload from "../middleware/uploadMiddlewareSuggestions.js"; // ✅ import the middleware

const router = express.Router();

// Routes
router.post("/", upload.array("attachments"), addSuggestion);
router.get("/", getSuggestions);
router.get("/:id", getSuggestionById);
router.delete("/:id", deleteSuggestion);

export default router;
