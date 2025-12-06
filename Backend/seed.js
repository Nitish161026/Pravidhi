import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Recipe from './models/recipeModel.js';
import sampleRecipes from './data/sampleRecipes.js';
import { seedSuggestions } from './data/sampleSuggestions.js';
import { connectDB } from './config/db.js';

dotenv.config();
await connectDB();

try {
  // Seed recipes
  await Recipe.deleteMany();
  const inserted = await Recipe.insertMany(sampleRecipes);
  console.log("✅ Sample recipes inserted!");
  
  // Seed suggestions
  await seedSuggestions();
  
  process.exit();
} catch (err) {
  console.error(err);
  process.exit(1);
}
