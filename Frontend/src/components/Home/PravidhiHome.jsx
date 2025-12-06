import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './PravidhiHome.css';
import { UtensilsCrossed } from "lucide-react";
import axios from 'axios';

const PravidhiHome = () => {
  const [recipes, setRecipes] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // ✅ Fetch recipes
  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/recipes");
        setRecipes(res.data.recipes || []);
      } catch (err) {
        console.error("Error fetching recipes:", err);
        setRecipes([]);
      }
    };
    fetchRecipes();
  }, []);

  // ✅ Check user login status on mount
  useEffect(() => {
    const loggedUser = localStorage.getItem("user");
    if (loggedUser) setUser(JSON.parse(loggedUser));
  }, []);

  // ✅ Logout handler
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    navigate("/");
  };

  // ✅ Explore click (check auth)
  const handleExploreClick = () => {
    if (!user) {
      setIsModalOpen(true);
    } else {
      navigate("/recipes-library");
    }
  };

  const handleStartCooking = (id) => {
    navigate(`/start-cooking/${id}`);
  };

  return (
    <div className="app-body">
      {/* ===== Navbar ===== */}
      <header className="navbar">
        <h1 className="logo">
          <UtensilsCrossed className="logo-icon" />
          <a href="/" className="logo-text">Pravidhi</a>
        </h1>
        <nav>
          <Link to="/features">Features</Link>
          <Link to="/about">About</Link>
          <Link to="/support-desk">Support Desk</Link>
          <Link to="/recipes-library">Recipes</Link>

          {/* ✅ Conditional Links */}
          {!user ? (
            <>
              <Link to="/register">Register</Link>
              <Link to="/login">Login</Link>
            </>
          ) : (
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          )}
        </nav>
      </header>

      {/* ===== Main Section ===== */}
      <main className="container">
        <section className="motive-section">
          <h2>The Excellent Method. The Perfect Dish.</h2>
          <p>Master the art of organized cooking with precise, step-by-step guidance, elevating every meal you create.</p>
        </section>

        {/* Recipe Grid */}
        <section className="recipe-grid">
          {recipes.slice(0, 8).map(recipe => (
            <div key={recipe._id} className="recipe-card">
              <img src={`http://localhost:5000${recipe.image}`} alt={recipe.title} />
              <h3>{recipe.title}</h3>
              <p>{recipe.type} / {recipe.category} / {recipe.time}</p>
              <button className="btn-start" onClick={() => handleStartCooking(recipe._id)}>Start Cooking</button>
            </div>
          ))}

          {/* Show More Card */}
          <div className="recipe-card show-more-card" onClick={handleExploreClick}>
            <div className="show-more-content">
              <h3>Explore More</h3>
              <p>Discover more delicious recipes that are perfectly categorized.</p>
              <span className="arrow">→</span>
            </div>
          </div>
        </section>
      </main>

      {/* ===== Footer ===== */}
      <footer className="footer">
        <p>
          &copy; 2025 Pravidhi. All rights reserved. | <Link to="/privacy">Privacy Policy</Link>
        </p>
      </footer>

      {/* ===== Auth Modal ===== */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Login Required</h2>
            <p>You need to log in or register to explore more recipes.</p>
            <div className="modal-buttons">
              <button onClick={() => navigate("/login")} className="modal-btn login">Login</button>
              <button onClick={() => navigate("/register")} className="modal-btn register">Register</button>
            </div>
            <button className="modal-close" onClick={() => setIsModalOpen(false)}>✕</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PravidhiHome;
