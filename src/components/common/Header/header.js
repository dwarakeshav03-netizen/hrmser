import React from "react";
import "./header.css";

const Header = () => {
  return (
    <header className="topbar">
      
      {/* LOGO */}
      <div className="logo-text">
        Crest <span className="highlight">Climbers</span>
      </div>

      {/* SEARCH */}
      <div className="search-box">
        <i className="fa fa-search search-icon"></i>
        <input
          type="text"
          className="search-input"
          placeholder="Search"
        />
      </div>

      {/* RIGHT */}
      <div className="right-section">
        <div className="notification">
          <i className="fa fa-bell"></i>
          <span className="badge">3</span>
        </div>

        <div className="profile">
          <img
            src="https://i.pravatar.cc/40"
            alt="profile"
            className="profile-logo"
          />
          <span className="profile-name">Sakthi</span>
        </div>
      </div>

    </header>
  );
};

export default Header;
