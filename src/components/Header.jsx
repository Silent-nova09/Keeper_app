import React, { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";
import SideMenu from "./SideMenu";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header>
      <div className="header-container">
        {/* Left Section: Icon + Title */}
        <div className="header-left">
          <div
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <IoClose size={25} /> : <GiHamburgerMenu size={25} />}
          </div>
          <h1>Keeper</h1>
        </div>

        {/* Sidebar Menu (Slides from Left) */}
        <SideMenu isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      </div>
    </header>
  );
}

export default Header;
