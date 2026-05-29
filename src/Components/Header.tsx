import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Design_Sheet.css";

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Sidebar */}
      <div data-testid="sidebar" className={isOpen ? "sidebar open" : "sidebar"}>
        <span className="closebtn" onClick={closeMenu}>
          &times;
        </span>

        <Link to="/" onClick={closeMenu}>Home</Link>
        <Link to="/Projects" onClick={closeMenu}>Projects</Link>
        <Link to="/About" onClick={closeMenu}>About Us</Link>
        <Link to="/Contact" onClick={closeMenu}>Contact Us</Link>
        <Link to="/Login" onClick={closeMenu}>Admin Log-In</Link>
      </div>

      {/* Navbar */}
      <nav className="navbar">
        <div className="menu-icon" onClick={() => setIsOpen(true)}>
          ☰
        </div>

        <div className="logo">HULM</div>

        <Link to="/Contact" className="contact-button">
          Contact US
        </Link>
      </nav>
    </>
  );
};

export default Header;