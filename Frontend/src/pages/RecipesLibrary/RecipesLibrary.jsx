import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './RecipesLibrary.css';
import Navbar from './Navbar/Navbar.jsx';
import axios from 'axios';

const RecipesLibrary = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [recipes, setRecipes] = useState([]);
  const navigate = useNavigate();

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

  const handleStartCooking = (id) => {
    navigate(`/start-cooking/${id}`);
  };

  // Filtered recipes logic (unchanged)
  const filteredRecipes = recipes.filter((recipe) => {
    const title = (recipe.title || '').toString();
    const matchesSearch = title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter ? recipe.type === typeFilter : true;
    const matchesCategory = categoryFilter ? recipe.category === categoryFilter : true;
    return matchesSearch && matchesType && matchesCategory;
  });

  return (
    <div className="app-body">
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        typeFilter={typeFilter}
        setTypeFilter={setTypeFilter}
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter}
      />

      <main className="container">
        <section className="page-title-section">
          <h2>All Recipes</h2>
          <p>Showing {filteredRecipes.length} of {recipes.length} delicious recipes</p>
        </section>

        <section className="recipe-grid">
          {filteredRecipes.length === 0 && <p className="no-results">No recipes found 😔</p>}
          {filteredRecipes.map(recipe => (
            <div key={recipe._id} className="recipe-card">
              <img src={`http://localhost:5000${recipe.image}`} alt={recipe.title} />
              <h3>{recipe.title}</h3>
              <p>{recipe.type} / {recipe.category} / {recipe.time}</p>
              <button className="btn-start" onClick={() => handleStartCooking(recipe._id)}>Start Cooking</button>
            </div>
          ))}
        </section>
      </main>

      <footer className="footer">
        <p>&copy; 2023 Pravidhi. All rights reserved. | <Link to="/privacy">Privacy Policy</Link></p>
      </footer>
    </div>
  );
};

export default RecipesLibrary;
