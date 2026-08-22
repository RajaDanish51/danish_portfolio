import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Header.css";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Contacts", href: "/contacts" },
];

/**
 * Shared site header/navigation.
 * @param {string} active - one of "Home" | "About" | "Projects" | "Contacts"
 */
export default function Header({ active = "Home" }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="container header__inner">
        <span className="logo">Raja Danish</span>

        <button
          className={`nav__toggle ${menuOpen ? "nav__toggle--open" : ""}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`nav ${menuOpen ? "nav--open" : ""}`}>
          {LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              onClick={() => setMenuOpen(false)}
              className={
                link.label === active
                  ? "nav__link nav__link--active"
                  : "nav__link"
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}