import React from "react";
import { Link, useLocation } from "react-router-dom"; // Verify these imports!

function SideMenu({ isMenuOpen, setIsMenuOpen }) {
  const location = useLocation();

  return (
    <>
      {isMenuOpen && (
        <div
          className="menu-overlay"
          onClick={() => setIsMenuOpen(false)}
        ></div>
      )}
      <nav className={`side-menu ${isMenuOpen ? "active" : ""}`}>
        <div className="side-menu-header">
          <h2>Keeper</h2>
        </div>
        <ul>
          <li className={location.pathname === "/" ? "active-link" : ""}>
            <Link to="/" onClick={() => setIsMenuOpen(false)}>
              Home
            </Link>
          </li>
          <li className={location.pathname === "/history" ? "active-link" : ""}>
            <Link to="/history" onClick={() => setIsMenuOpen(false)}>
              History
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
}

export default SideMenu;
