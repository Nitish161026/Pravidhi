import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AdminRecipes.css";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const AdminRecipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");

  const [showAddPopup, setShowAddPopup] = useState(false);
  const [showEditPopup, setShowEditPopup] = useState(false);
  const [showDeletePopup, setShowDeletePopup] = useState(false);

  const [currentRecipe, setCurrentRecipe] = useState(null);

  // UPDATED formData (NOW includes ingredients, steps, video)
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    type: "",
    time: "",
    image: null,
    ingredients: [{ name: "", quantity: "", image: null, existingImage: null }],
    steps: [""],
    video: "",
  });

  const fetchRecipes = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/recipes");
      setRecipes(res.data.recipes || []);
    } catch (err) {
      toast.error("Failed to load recipes");
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  const filteredRecipes = recipes.filter((recipe) => {
    const s = recipe.title.toLowerCase().includes(searchTerm.toLowerCase());
    const f = filterCategory === "All" || recipe.category === filterCategory;
    return s && f;
  });

  // ADD popup
  const openAddPopup = () => {
    setFormData({
      title: "",
      category: "",
      type: "",
      time: "",
      image: null,
      ingredients: [{ name: "", quantity: "", image: null, existingImage: null }],
      steps: [""],
      video: "",
    });
    setShowAddPopup(true);
  };

  // EDIT popup
  const openEditPopup = (recipe) => {
    setCurrentRecipe(recipe);

    setFormData({
      title: recipe.title || "",
      category: recipe.category || "",
      type: recipe.type || "",
      time: recipe.time || "",
      image: null, // For new image upload
      ingredients: recipe.ingredients && recipe.ingredients.length > 0 
        ? recipe.ingredients.map(ing => ({ 
            name: ing.name || "", 
            quantity: ing.quantity || "", 
            image: null, // For new image upload
            existingImage: ing.image || null // Keep track of existing image
          })) 
        : [{ name: "", quantity: "", image: null, existingImage: null }],
      steps: recipe.steps && recipe.steps.length > 0 ? recipe.steps : [""],
      video: recipe.video || "",
    });

    setShowEditPopup(true);
  };

  // DELETE popup
  const openDeletePopup = (recipe) => {
    setCurrentRecipe(recipe);
    setShowDeletePopup(true);
  };

  // ADD SUBMIT
  const handleAddSubmit = async () => {
    try {
      const fd = new FormData();
      
      // Add basic fields
      fd.append("title", formData.title);
      fd.append("category", formData.category);
      fd.append("type", formData.type);
      fd.append("time", formData.time);
      fd.append("video", formData.video);
      
      // Add image if selected
      if (formData.image) {
        fd.append("image", formData.image);
      }
      
      // Handle ingredient images
      formData.ingredients.forEach((ingredient, index) => {
        if (ingredient.image) {
          fd.append(`ingredientImage_${index}`, ingredient.image);
        }
      });
      
      // Convert ingredients and steps to JSON strings (without file objects)
      const ingredientsData = formData.ingredients.map((ing, index) => ({
        name: ing.name,
        quantity: ing.quantity,
        imageIndex: ing.image ? index : null,
        existingImage: ing.existingImage || null
      }));
      fd.append("ingredients", JSON.stringify(ingredientsData));
      fd.append("steps", JSON.stringify(formData.steps));

      await axios.post("http://localhost:5000/api/recipes", fd);

      toast.success("Recipe added!");
      setShowAddPopup(false);
      fetchRecipes();
    } catch (err) {
      toast.error("Failed to add recipe");
    }
  };

  // EDIT SUBMIT
  const handleEditSubmit = async () => {
    try {
      const fd = new FormData();
      
      // Add basic fields
      fd.append("title", formData.title);
      fd.append("category", formData.category);
      fd.append("type", formData.type);
      fd.append("time", formData.time);
      fd.append("video", formData.video);
      
      // Add image if selected
      if (formData.image) {
        fd.append("image", formData.image);
      }
      
      // Handle ingredient images
      formData.ingredients.forEach((ingredient, index) => {
        if (ingredient.image) {
          fd.append(`ingredientImage_${index}`, ingredient.image);
        }
      });
      
      // Convert ingredients and steps to JSON strings (without file objects)
      const ingredientsData = formData.ingredients.map((ing, index) => ({
        name: ing.name,
        quantity: ing.quantity,
        imageIndex: ing.image ? index : null
      }));
      fd.append("ingredients", JSON.stringify(ingredientsData));
      fd.append("steps", JSON.stringify(formData.steps));

      await axios.put(
        `http://localhost:5000/api/recipes/${currentRecipe._id}`,
        fd
      );

      toast.success("Recipe updated!");
      setShowEditPopup(false);
      fetchRecipes();
    } catch (err) {
      toast.error("Failed to update recipe");
    }
  };

  // DELETE SUBMIT
  const handleDelete = async () => {
    try {
      await axios.delete(
        `http://localhost:5000/api/recipes/${currentRecipe._id}`
      );
      toast.success("Recipe deleted!");
      setShowDeletePopup(false);
      fetchRecipes();
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  // Helper functions for managing ingredients
  const addIngredient = () => {
    setFormData({
      ...formData,
      ingredients: [...formData.ingredients, { name: "", quantity: "", image: null, existingImage: null }]
    });
  };

  const removeIngredient = (index) => {
    const newIngredients = formData.ingredients.filter((_, i) => i !== index);
    setFormData({
      ...formData,
      ingredients: newIngredients.length > 0 ? newIngredients : [{ name: "", quantity: "", image: null, existingImage: null }]
    });
  };

  const updateIngredient = (index, field, value) => {
    const newIngredients = [...formData.ingredients];
    newIngredients[index][field] = value;
    setFormData({
      ...formData,
      ingredients: newIngredients
    });
  };

  // Helper functions for managing steps
  const addStep = () => {
    setFormData({
      ...formData,
      steps: [...formData.steps, ""]
    });
  };

  const removeStep = (index) => {
    const newSteps = formData.steps.filter((_, i) => i !== index);
    setFormData({
      ...formData,
      steps: newSteps.length > 0 ? newSteps : [""]
    });
  };

  const updateStep = (index, value) => {
    const newSteps = [...formData.steps];
    newSteps[index] = value;
    setFormData({
      ...formData,
      steps: newSteps
    });
  };

  const categories = ["All", ...new Set(recipes.map((r) => r.category))];

  return (
    <div className="admin-body">
      <header className="admin-header">
        <h2>All Recipes</h2>
        <button className="btn-add" onClick={openAddPopup}>
          + Add Recipe
        </button>
      </header>

      {/* Search + Filter */}
      <div className="filter-bar">
        <input
          type="text"
          placeholder="Search recipe..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />

        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="filter-select"
        >
          {categories.map((cat, i) => (
            <option key={i}>{cat}</option>
          ))}
        </select>
      </div>

      <p className="count-line">Showing {filteredRecipes.length} recipes</p>

      {/* Recipes Grid */}
      <section className="admin-grid">
        {filteredRecipes.map((recipe) => (
          <div key={recipe._id} className="admin-card">
            <img
              src={`http://localhost:5000${recipe.image}`}
              alt={recipe.title}
            />
            <h3>{recipe.title}</h3>
            <p>
              {recipe.type} / {recipe.category} / {recipe.time}
            </p>

            <div className="admin-buttons">
              <button
                className="btn-edit"
                onClick={() => openEditPopup(recipe)}
              >
                Edit
              </button>

              <button
                className="btn-delete"
                onClick={() => openDeletePopup(recipe)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* ADD / EDIT POPUP */}
      {(showAddPopup || showEditPopup) && (
        <div className="popup-overlay">
          <div className="popup-box">
            <div className="popup-header">
              <h2>{showAddPopup ? "Add New Recipe" : `Edit Recipe: ${formData.title}`}</h2>
              <button 
                className="close-btn" 
                onClick={() => {
                  setShowAddPopup(false);
                  setShowEditPopup(false);
                }}
              >
                ×
              </button>
            </div>

            {/* BASIC INFORMATION SECTION */}
            <div className="form-section">
              <h4>📝 Basic Information</h4>
              <div className="form-grid">
                <input
                  type="text"
                  placeholder="Recipe Title *"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  required
                />

                <input
                  type="text"
                  placeholder="Category (e.g., Vegetarian, Non-Vegetarian) *"
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  required
                />

                <input
                  type="text"
                  placeholder="Type (e.g., Classic, Modern, Traditional) *"
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({ ...formData, type: e.target.value })
                  }
                  required
                />

                <input
                  type="text"
                  placeholder="Cooking Time (e.g., 30 mins, 1 hour) *"
                  value={formData.time}
                  onChange={(e) =>
                    setFormData({ ...formData, time: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            {/* INGREDIENTS SECTION */}
            <div className="form-section">
              <h4>🥕 Ingredients ({formData.ingredients.length})</h4>
              <div className="ingredients-container">
                {formData.ingredients.map((ingredient, index) => (
                  <div key={index} className="ingredient-card">
                    <div className="ingredient-header">
                      <span className="ingredient-number">#{index + 1}</span>
                      <button 
                        type="button" 
                        onClick={() => removeIngredient(index)} 
                        className="remove-btn-small"
                        title="Remove ingredient"
                      >
                        ×
                      </button>
                    </div>
                    
                    <div className="ingredient-inputs">
                      <input
                        type="text"
                        placeholder="Ingredient name *"
                        value={ingredient.name}
                        onChange={(e) => updateIngredient(index, "name", e.target.value)}
                        className="ingredient-name"
                        required
                      />
                      <input
                        type="text"
                        placeholder="Quantity (e.g., 2 cups, 500g)"
                        value={ingredient.quantity}
                        onChange={(e) => updateIngredient(index, "quantity", e.target.value)}
                        className="ingredient-quantity"
                      />
                    </div>
                    
                    <div className="ingredient-image-section">
                      {ingredient.existingImage && (
                        <div className="current-image">
                          <img 
                            src={`http://localhost:5000${ingredient.existingImage}`} 
                            alt={ingredient.name}
                            className="ingredient-preview"
                          />
                          <span className="image-label">Current</span>
                        </div>
                      )}
                      <div className="image-upload">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => updateIngredient(index, "image", e.target.files[0])}
                          id={`ingredient-image-${index}`}
                          className="file-input"
                        />
                        <label htmlFor={`ingredient-image-${index}`} className="file-label">
                          📷 {ingredient.existingImage ? "Change Image" : "Add Image"}
                        </label>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button type="button" onClick={addIngredient} className="add-btn">
                + Add Ingredient
              </button>
            </div>

            {/* STEPS SECTION */}
            <div className="form-section">
              <h4>👩‍🍳 Cooking Steps ({formData.steps.length})</h4>
              <div className="steps-container">
                {formData.steps.map((step, index) => (
                  <div key={index} className="step-card">
                    <div className="step-header">
                      <span className="step-number">Step {index + 1}</span>
                      <button 
                        type="button" 
                        onClick={() => removeStep(index)} 
                        className="remove-btn-small"
                        title="Remove step"
                      >
                        ×
                      </button>
                    </div>
                    <textarea
                      placeholder={`Describe step ${index + 1} in detail...`}
                      value={step}
                      onChange={(e) => updateStep(index, e.target.value)}
                      className="step-textarea"
                      rows="3"
                    />
                  </div>
                ))}
              </div>
              <button type="button" onClick={addStep} className="add-btn">
                + Add Step
              </button>
            </div>

            {/* MAIN RECIPE IMAGE SECTION */}
            <div className="form-section">
              <h4>🖼️ Recipe Cover Image</h4>
              <div className="image-upload-section">
                {showEditPopup && currentRecipe?.image && (
                  <div className="current-main-image">
                    <img 
                      src={`http://localhost:5000${currentRecipe.image}`} 
                      alt={formData.title}
                      className="main-image-preview"
                    />
                    <span className="image-label">Current Cover Image</span>
                  </div>
                )}
                <div className="file-upload-wrapper">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      setFormData({ ...formData, image: e.target.files[0] })
                    }
                    id="main-recipe-image"
                    className="file-input"
                  />
                  <label htmlFor="main-recipe-image" className="file-label main-file-label">
                    📷 {showEditPopup ? "Change Cover Image" : "Upload Cover Image"} {!showEditPopup && "*"}
                  </label>
                </div>
              </div>
            </div>

            {/* VIDEO SECTION */}
            <div className="form-section">
              <h4>🎥 Video Tutorial (Optional)</h4>
              <input
                type="url"
                placeholder="https://youtube.com/watch?v=... or https://youtu.be/..."
                value={formData.video}
                onChange={(e) =>
                  setFormData({ ...formData, video: e.target.value })
                }
                className="video-input"
              />
              {formData.video && (
                <div className="video-preview">
                  <span>✓ Video link added</span>
                </div>
              )}
            </div>

            <div className="popup-actions">
              <div className="required-note">
                <span>* Required fields</span>
              </div>
              <div className="popup-buttons">
                <button
                  className="btn-save"
                  onClick={showAddPopup ? handleAddSubmit : handleEditSubmit}
                  disabled={!formData.title || !formData.category || !formData.type || !formData.time}
                >
                  {showAddPopup ? "Create Recipe" : "Save Changes"}
                </button>

                <button
                  className="btn-cancel"
                  onClick={() => {
                    setShowAddPopup(false);
                    setShowEditPopup(false);
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DELETE POPUP */}
      {showDeletePopup && (
        <div className="popup-overlay">
          <div className="popup-box small">
            <h3>Delete this recipe?</h3>
            <p style={{ color: "#ccc" }}>{currentRecipe?.title}</p>

            <div className="popup-buttons">
              <button className="btn-delete" onClick={handleDelete}>
                Yes, Delete
              </button>

              <button
                className="btn-edit"
                onClick={() => setShowDeletePopup(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminRecipes;
