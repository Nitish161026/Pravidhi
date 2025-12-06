import React, { useState } from "react";
import { UtensilsCrossed } from "lucide-react";
import "./Navbar.css";

const Navbar = ({
  searchTerm,
  setSearchTerm,
  typeFilter,
  setTypeFilter,
  categoryFilter,
  setCategoryFilter,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="secondary-navbar">
      <div className="logo">
        <UtensilsCrossed className="logo-icon" />
        <a href="/" className="logo-text">Pravidhi</a>
      </div>

      {/* Hamburger for mobile */}
      <div
        className={`menu-icon ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Nav content */}
      <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
        <input
          type="text"
          placeholder="Search recipes..."
          className="nav-search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          className="nav-dropdown"
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="">Type</option>
          <option value="Classic">Classic</option>
          <option value="Modern">Modern</option>
          <option value="Street Style">Street Style</option>
          <option value="Traditional">Traditional</option>
        </select>

        <select
          className="nav-dropdown"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="">Category</option>
          <option value="Vegetarian">Vegetarian</option>
          <option value="Non-Vegetarian">Non-Vegetarian</option>
        </select>
      </nav>
    </header>
  );
};

export default Navbar;
