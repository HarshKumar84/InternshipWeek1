import React from 'react';

/**
 * Header Component
 * 
 * What is a Functional Component?
 * In React, a component is a JavaScript function that returns HTML-like code (called JSX).
 * Components allow us to split the UI into independent, reusable pieces.
 * 
 * Beginner Concept:
 * - This function is named `Header` (always capitalize component names in React!).
 * - It returns a `<header>` element with a title.
 * - We export it at the bottom so it can be imported and used in other files like App.jsx.
 */
function Header() {
  return (
    <header className="app-header">
      <div className="header-container">
        <h1>Learn React Basics</h1>
        <p className="header-tagline">Your first steps into React component design</p>
      </div>
    </header>
  );
}

// We export the component so we can use it in App.jsx
export default Header;
