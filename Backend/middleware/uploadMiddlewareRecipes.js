import multer from "multer";
import fs from "fs";
import path from "path";

// Ensure directories exist
const recipeDir = "uploads/recipes";
const ingredientDir = "uploads/ingredients";

if (!fs.existsSync(recipeDir)) {
  fs.mkdirSync(recipeDir, { recursive: true });
}

if (!fs.existsSync(ingredientDir)) {
  fs.mkdirSync(ingredientDir, { recursive: true });
}

// Configure multer for multiple file types
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Route files to appropriate directories based on field name
    if (file.fieldname === "image") {
      cb(null, recipeDir);
    } else if (file.fieldname.startsWith("ingredientImage_")) {
      cb(null, ingredientDir);
    } else {
      cb(null, recipeDir); // Default fallback
    }
  },
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname.replace(/\s+/g, "_")),
});

const upload = multer({ storage });

export default upload;
