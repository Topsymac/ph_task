import { useState } from "react";
import "./Navbar.css";
import { LuShoppingCart, LuUserRound, LuMenu, LuX } from "react-icons/lu";
import Button from "../Button/Button";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function toggleMenu() {
    setMenuOpen((prev) => !prev);
  }

  return (
    <header className="header">
      <section className="nav">
        {/* Hamburger — mobile only */}
        <button
          className="hamburger"
          onClick={toggleMenu}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <LuX size={24} color="#d50369" />
          ) : (
            <LuMenu size={24} color="#d50369" />
          )}
        </button>

        {/* Nav links — desktop only */}
        <nav>
          <a href="#">Log In</a>
          <a href="#">Our Menus</a>
          <a href="#">How to Heat</a>
          <a href="#">About Us</a>
        </nav>

        {/* Right side */}
        <div className="orderNav">
          <Button title="Order" />
          <LuShoppingCart size={18} color="#d50369" />
          <LuUserRound size={18} color="#d50369" className="userIcon" />
        </div>
      </section>

      {/* Mobile dropdown */}
      <div className={` mobileMenu ${menuOpen ? "mobileMenuOpen" : ""}`}>
        <nav className="mobileNav">
          <a href="#" onClick={toggleMenu}>
            Log In
          </a>
          <a href="#" onClick={toggleMenu}>
            Our Menus
          </a>
          <a href="#" onClick={toggleMenu}>
            How to Heat
          </a>
          <a href="#" onClick={toggleMenu}>
            About Us
          </a>
        </nav>
      </div>
    </header>
  );
}
