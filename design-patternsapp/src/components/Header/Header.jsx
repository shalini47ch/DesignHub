import React, { useEffect, useState } from "react";
import { Menu, Moon, Sun, X, Layers3 } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";

const links = [
  { to: "/patterns", label: "Patterns" },
  { to: "/casestudy", label: "Case studies" },
  { to: "/quiz", label: "Knowledge check" },
];

export default function Header({ mode, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setMenuOpen(false), [location.pathname]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <NavLink className="brand" to="/" aria-label="DesignHub home">
          <span className="brand-mark"><Layers3 size={21} strokeWidth={2.2} /></span>
          <span className="brand-name">design<span>hub</span><small>THE PATTERN LIBRARY</small></span>
        </NavLink>

        <button
          className="mobile-menu-toggle icon-button"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav id="primary-navigation" className={`primary-navigation${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          <NavLink end to="/" className={({ isActive }) => `nav-link${isActive ? " is-active" : ""}`}>Overview</NavLink>
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} className={({ isActive }) => `nav-link${isActive ? " is-active" : ""}`}>
              {label}
            </NavLink>
          ))}
          <button
            className="theme-toggle"
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}
          >
            {mode === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            <span>{mode === "dark" ? "Light" : "Dark"} mode</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
