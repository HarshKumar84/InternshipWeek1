import React from 'react';

/**
 * CategoryFilter Component
 * 
 * Beginners:
 * - This component lets users filter blog posts by their category.
 * - It uses standard select-option tags styled cleanly with custom CSS.
 * - In React, we call this a "Controlled Component" because its value is driven 
 *   by React state (`selectedCategory` prop) rather than the browser's internal DOM state.
 * 
 * Props:
 * - `selectedCategory`: The currently selected filter string (e.g. "All", "Technology", etc.)
 * - `onCategoryChange`: Callback function to update the category state in the parent (App.jsx)
 */
const CategoryFilter = ({ selectedCategory, onCategoryChange }) => {
  // We define our categories list here. This makes it easy to add or edit categories.
  const categories = ['All', 'Technology', 'Education', 'Sports', 'Health'];

  return (
    <div className="filter-container">
      <label htmlFor="category-select" className="filter-label">
        Filter by Category:
      </label>
      <div className="select-wrapper">
        <select
          id="category-select"
          className="category-select"
          value={selectedCategory}
          // When a user selects an option, e.target.value contains the option string
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          {/* 
            We use the JavaScript map() method to loop over our categories array 
            and generate an <option> element for each one.
            
            Why is "key" needed? 
            React requires a unique "key" prop for list items to help it identify 
            which items have changed, been added, or been removed.
          */}
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        <span className="select-arrow">▼</span>
      </div>
    </div>
  );
};

export default CategoryFilter;
