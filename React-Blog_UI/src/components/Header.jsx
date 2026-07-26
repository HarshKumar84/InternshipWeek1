import React from 'react';

/**
 * Header Component
 * 
 * In React, a component is a reusable piece of the user interface (UI).
 * This is a "Functional Component", which is simply a JavaScript function 
 * that returns HTML-like code called JSX (JavaScript XML).
 * 
 * Beginners:
 * - We capitalize component names (Header) so React knows it's a component, not an HTML tag.
 * - This component takes no props (parameters), it just renders static content.
 */
const Header = () => {
  return (
    <header className="blog-header">
      <div className="header-overlay"></div>
      <div className="header-content">
        <div className="logo-area">
          <span className="logo-icon">✍️</span>
          <h1 className="header-title">React Blog UI</h1>
        </div>
        <p className="header-subtitle">
          Explore articles on Technology, Education, Sports, and Health
        </p>
      </div>
    </header>
  );
};

// Exporting the component allows us to import and use it in other files (like App.jsx).
export default Header;
