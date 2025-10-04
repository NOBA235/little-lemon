import React from "react";
import logo from "../assets/logo.png"; 

const Header = () => {
  return (
    <header className="header">
      <div className="logo-container">
        <img src={logo} alt="Little Lemon Logo" className="logo" />
        <h1 className="title">LITTLE LEMON</h1>
      </div>
      <nav>
        <ul className="nav">
          <li>Home</li>
          <li>Menu</li>
          <li>Book</li>
          <li>About</li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
