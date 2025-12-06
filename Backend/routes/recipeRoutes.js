
import express from "express";
import  upload  from "../middleware/uploadMiddlewareRecipes.js";

import {
  addRecipe,
  getRecipes,
  getRecipeById,
  updateRecipe,
  deleteRecipe
} from "../controllers/recipeController.js";

const router = express.Router();

// Use upload.any() to handle multiple files with dynamic field names
router.post("/", upload.any(), addRecipe); 
router.get("/", getRecipes);
router.get("/:id", getRecipeById);
router.put("/:id", upload.any(), updateRecipe);
router.delete("/:id", deleteRecipe);

export default router;

