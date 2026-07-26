import React from 'react';

/**
 * SearchBar Component
 * 
 * Beginners:
 * - This component uses "Props" (properties). Props are inputs passed from a parent 
 *   component (App.jsx) to a child component (SearchBar).
 * - Instead of using `props` as a parameter and accessing `props.searchQuery`, we use 
 *   "destructuring" (`{ searchQuery, onSearchChange }`) to directly extract these variables.
 * 
 * Props explained:
 * - `searchQuery`: The current text entered by the user (stored in the parent's state).
 * - `onSearchChange`: A function in the parent component that updates the state when the user types.
 */
const SearchBar = ({ searchQuery, onSearchChange }) => {
  return (
    <div className="search-bar-container">
      <span className="search-icon">🔍</span>
      <input
        type="text"
        className="search-input"
        placeholder="Search posts by title..."
        value={searchQuery}
        // onChange fires every time the user presses a key or modifies the input.
        // We pass the event object 'e' to onSearchChange, which updates the state in App.jsx.
        onChange={(e) => onSearchChange(e.target.value)}
      />
      {searchQuery && (
        <button 
          className="clear-button" 
          onClick={() => onSearchChange("")}
          title="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default SearchBar;
