import React from "react";
import { UtensilsCrossed, Sparkles, Heart } from "lucide-react";
import { IoHome } from "react-icons/io5";
import { Link } from "react-router-dom";
import "./About.css";

const About = () => {
  return (
    <div className="about-page">
      {/* Navbar */}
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
          <Link to="/features">Features</Link>
          <Link to="/support-desk">Support Desk</Link>
          <Link to="/recipes-library">Recipes</Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="about-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h2>
            Where Tradition Meets <span className="highlight">Innovation</span>
          </h2>
          <p>
            Pravidhi blends age-old recipes with a modern twist. A platform for
            food lovers, innovators, and dreamers — redefining what cooking
            means in today’s world.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission">
        <div className="mission-text">
          <h3>Our Mission</h3>
          <p>
            At Pravidhi, our goal is simple — to make cooking an experience of
            passion, creativity, and culture. We strive to empower every cook
            with inspiration, stories, and flavors that transcend generations.
          </p>
        </div>
      </section>

      {/* Values / Features Section */}
      <section className="features">
        <div className="feature-card">
          <Heart className="feature-icon" />
          <h4>Cook with Passion</h4>
          <p>
            Every dish tells a story. We encourage creativity and love in every
            bite you make.
          </p>
        </div>

        <div className="feature-card">
          <Sparkles className="feature-icon" />
          <h4>Inspired by Innovation</h4>
          <p>
            Tradition doesn’t limit us — it fuels us to explore new flavors and
            possibilities.
          </p>
        </div>

        <div className="feature-card">
          <UtensilsCrossed className="feature-icon" />
          <h4>Community & Collaboration</h4>
          <p>
            We celebrate learning together. From home cooks to chefs — everyone
            belongs here.
          </p>
        </div>
      </section>

      {/* Vision Section */}
      <section className="vision">
        <div className="vision-inner">
          <h3>Our Vision for Tomorrow</h3>
          <p>
            To build a global culinary community that celebrates cultural roots
            while inspiring innovation — all while staying true to our essence:
            <span> the art of cooking from the heart. </span>
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>
          &copy; {new Date().getFullYear()} <span>Pravidhi</span> | Crafted with
          ❤️ and flavor.
        </p>
      </footer>
    </div>
  );
};

export default About;
