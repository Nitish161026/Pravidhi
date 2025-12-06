import React, { useState } from "react";
import { Sparkles, UtensilsCrossed, Users, Lightbulb } from "lucide-react";
import "./Features.css";
import SuggestionForm from "../../components/SuggestionForm/SuggestionForm";
import { IoHome } from "react-icons/io5";
import { Link } from "react-router-dom";


const Features = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  // When form submits successfully (optional callback)
  const handleFormSubmit = (data) => {
    console.log("Suggestion submitted:", data);
    setIsFormOpen(false);
  };

  return (
    <div className="features-page">
      <header className="navbar">
        <h1 className="logo">
          <UtensilsCrossed className="logo-icon" />
          <Link to="/" className="logo-text">
            Pravidhi
          </Link>
        </h1>
        <nav>
          <Link to="/">
            <IoHome />
          </Link>
          <Link to="/about">About</Link>
          <Link to="/support-desk">Support Desk</Link>
          <Link to="/recipes-library">Recipes</Link>
        </nav>
      </header>
      {/* Hero Section */}
      <section className="features-hero">
        <div className="overlay"></div>
        <div className="hero-content">
          <h1>
            Discover What Makes <span className="highlight">Pravidhi</span> Special
          </h1>
          <p>
            Experience next-gen cooking with AI-enhanced suggestions, curated
            recipes, and community passion.
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="features-grid">
        <div className="feature-card">
          <Sparkles className="feature-icon" />
          <h3>Smart Recipe Discovery</h3>
          <p>
            Get recipes tailored to your taste, diet, and ingredients available
            — all powered by intelligent recommendations.
          </p>
        </div>

        <div className="feature-card">
          <UtensilsCrossed className="feature-icon" />
          <h3>Interactive Cooking Steps</h3>
          <p>
            Step-by-step cooking guides with visuals and timers make your
            kitchen experience seamless and fun.
          </p>
        </div>

        <div className="feature-card">
          <Users className="feature-icon" />
          <h3>Community Creations</h3>
          <p>
            Share your recipes and explore dishes made by food lovers from
            around the globe.
          </p>
        </div>

        <div className="feature-card">
          <Lightbulb className="feature-icon" />
          <h3>AI-Powered Suggestions</h3>
          <p>
            Unsure what to cook? Let Pravidhi suggest ideas based on your
            ingredients and preferences.
          </p>
        </div>
      </section>

      {/* Suggestion Section */}
      <section className="suggestion-section">
        <h2>Got a Recipe Idea? 🍳</h2>
        <p>We’d love to hear your suggestions — let’s make Pravidhi even tastier!</p>

        {/* Open Form Button */}
        <button
          className="open-suggestion-button"
          onClick={() => setIsFormOpen(true)}
        >
          Submit a Suggestion
        </button>

        {/* Suggestion Form Modal */}
        <SuggestionForm
          isOpen={isFormOpen}
          onClose={() => setIsFormOpen(false)}
          onSubmit={handleFormSubmit}
        />
      </section>

      {/* Footer */}
      <footer className="features-footer">
        <p>
          © {new Date().getFullYear()} Pravidhi | Crafted with ❤️ and innovation
        </p>
      </footer>
    </div>
  );
};

export default Features;
