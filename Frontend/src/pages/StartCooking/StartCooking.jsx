import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import "./StartCooking.css";
import { UtensilsCrossed, Youtube } from "lucide-react";

const StartCooking = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/recipes/${id}`);
        setRecipe(res.data.recipe);
      } catch (err) {
        console.error("Error fetching recipe:", err);
      }
    };
    fetchRecipe();
  }, [id]);

  if (!recipe) {
    return (
      <div className="loading">
        <UtensilsCrossed className="loading-icon" />
        <p>Whipping up your recipe details...</p>
      </div>
    );
  }

  return (
    <div className="app-body">
      {/* Navbar */}
      <header className="navbar">
        <h1 className="logo">
          <UtensilsCrossed className="logo-icon" />
          Pravidhi
        </h1>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/recipes-library">Recipes</Link>
          <Link to="/about">About</Link>
        </nav>
      </header>

      <main className="container">
        {/* Hero Slogan */}
        <section className="slogan-section">
          <h2>Let’s Start Cooking, Chef 👨‍🍳</h2>
          <p>Follow the golden steps to craft the perfect <span>{recipe.title}</span>.</p>
        </section>

        {/* Ingredients */}
        <section className="ingredients-section">
          <h3>🥗 Ingredients You’ll Need</h3>
          <div className="ingredients-grid">
            {recipe.ingredients && recipe.ingredients.map((item, index) => (
              <div key={index} className="ingredient-card">
                <img src={`http://localhost:5000${item.image}`} alt={item.name} />
                <h4>{item.name}</h4>
                <p>{item.quantity}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Steps */}
        <section className="steps-section">
          <h3>👩‍🍳 Step-by-Step Instructions</h3>
          <div className="steps-list">
            {recipe.steps && recipe.steps.map((step, i) => (
              <div key={i} className="step-card">
                <span className="step-number">Step {i + 1}</span>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </section>

        {/* YouTube Help */}
        {recipe.video && (
          <section className="help-section"
            style={{
              backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(http://localhost:5000${recipe.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}>
            <h3>🎥 Need Some Visual Help?</h3>
            <p>Watch this recipe in action on YouTube!</p>
            <a
              href={recipe.video}
              target="_blank"
              rel="noopener noreferrer"
              className="youtube-btn"
            >
              <Youtube className="youtube-icon" />
              Watch on YouTube
            </a>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>
          &copy; 2023 Pravidhi. All rights reserved. |{" "}
          <Link to="/privacy">Privacy Policy</Link>
        </p>
      </footer>
    </div>
  );
};

export default StartCooking;
