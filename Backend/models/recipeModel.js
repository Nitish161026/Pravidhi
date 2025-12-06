import mongoose from "mongoose";

const recipeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  type: String, // e.g., Classic, Modern or Traditional
  category: String, // e.g., Vegetarian, Non-Vegetarian
  time: String,
  image: String, // URL or local path
  ingredients: [
    {
      name: String,
      quantity: String,
      image: String, // optional image for each ingredient
    },
  ],
  steps: [String],
  video: String, // YouTube embed link
});

const Recipe = mongoose.model("Recipe", recipeSchema);
export default Recipe;
