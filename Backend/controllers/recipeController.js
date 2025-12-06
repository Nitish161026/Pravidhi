import Recipe from "../models/recipeModel.js";

// Add a new recipe
export const addRecipe = async (req, res) => {
  try {
    const { title, type, category, time, video } = req.body;

    if (!title) {
      return res.status(400).json({ success: false, message: "Title is required" });
    }

    // Handle multiple files
    let mainImage = "";
    const ingredientImages = {};

    if (req.files && req.files.length > 0) {
      req.files.forEach(file => {
        if (file.fieldname === "image") {
          mainImage = "/uploads/recipes/" + file.filename;
        } else if (file.fieldname.startsWith("ingredientImage_")) {
          const index = file.fieldname.split("_")[1];
          ingredientImages[index] = "/uploads/ingredients/" + file.filename;
        }
      });
    }

    // Parse JSON strings
    let ingredients = req.body.ingredients ? JSON.parse(req.body.ingredients) : [];
    const steps = req.body.steps ? JSON.parse(req.body.steps) : [];

    // Update ingredients with their corresponding images
    ingredients = ingredients.map((ingredient, index) => {
      return {
        name: ingredient.name,
        quantity: ingredient.quantity,
        image: ingredientImages[index] || ingredient.existingImage || ""
      };
    });

    const newRecipe = new Recipe({
      title,
      type,
      category,
      time,
      image: mainImage,
      ingredients,
      steps,
      video,
    });

    await newRecipe.save();

    res.status(201).json({
      success: true,
      message: "Recipe added!",
      recipe: newRecipe,
    });
  } catch (err) {
    console.log("Add error:", err);
    res.status(500).json({ success: false, message: "Failed to add recipe." });
  }
};


// Get all recipes (for home page - summary only)
export const getRecipes = async (req, res) => {
  try {
    // Only sending summary fields for home page
    const recipes = await Recipe.find({}, "title type category time image");
    res.status(200).json({ success: true, recipes });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to fetch recipes." });
  }
};

// Get one recipe by ID (for detailed page)
export const getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe)
      return res.status(404).json({ success: false, message: "Recipe not found" });
    res.status(200).json({ success: true, recipe });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to fetch recipe." });
  }
};
// Update a recipe
export const updateRecipe = async (req, res) => {
  try {
    const updates = { ...req.body };

    // Handle multiple files for update
    let mainImageUpdate = null;
    const ingredientImages = {};

    if (req.files && req.files.length > 0) {
      req.files.forEach(file => {
        if (file.fieldname === "image") {
          mainImageUpdate = "/uploads/recipes/" + file.filename;
        } else if (file.fieldname.startsWith("ingredientImage_")) {
          const index = file.fieldname.split("_")[1];
          ingredientImages[index] = "/uploads/ingredients/" + file.filename;
        }
      });
    }

    // If ingredients sent as JSON string, parse it
    if (updates.ingredients) {
      try {
        let ingredients = JSON.parse(updates.ingredients);
        // Update ingredients with their corresponding images
        ingredients = ingredients.map((ingredient, index) => {
          return {
            name: ingredient.name,
            quantity: ingredient.quantity,
            image: ingredientImages[index] || ingredient.existingImage || ""
          };
        });
        updates.ingredients = ingredients;
      } catch {
        delete updates.ingredients; // don't break if user didn't send valid JSON
      }
    }

    // If steps sent as JSON string, parse it
    if (updates.steps) {
      try {
        updates.steps = JSON.parse(updates.steps);
      } catch {
        delete updates.steps;
      }
    }

    // If NEW main image uploaded → update
    if (mainImageUpdate) {
      updates.image = mainImageUpdate;
    } else {
      // If NO new image uploaded → remove 'image' from update so it doesn't overwrite old image
      delete updates.image;
    }

    // Update only provided fields
    const updatedRecipe = await Recipe.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!updatedRecipe) {
      return res.status(404).json({
        success: false,
        message: "Recipe not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Recipe updated!",
      updatedRecipe,
    });

  } catch (err) {
    console.log("Update error:", err);
    res.status(500).json({ success: false, message: "Update failed" });
  }
};


// Delete a recipe
export const deleteRecipe = async (req, res) => {
  try {
    const deleted = await Recipe.findByIdAndDelete(req.params.id);

    if (!deleted)
      return res.status(404).json({ success: false, message: "Recipe not found" });

    res.status(200).json({ success: true, message: "Recipe deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to delete recipe." });
  }
};
