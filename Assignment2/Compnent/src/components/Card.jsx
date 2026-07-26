import React, { useState } from 'react';

/**
 * Card Component
 * 
 * Beginner Concept - Props & State Together:
 * - This component accepts `title` and `description` via **props**.
 * - It also manages its own internal **state** using `useState` to track whether the card is "favorited" by the user.
 * 
 * Dynamic Rendering:
 * - The component's appearance changes dynamically when the user clicks the button.
 * - If `isFavorite` is true, we add a special class name `favorite-card` to style it differently,
 *   and dynamically render a heart emoji `❤️` next to the title.
 */
function Card({ title, description }) {
  // Declare a state variable 'isFavorite' (starts as false)
  const [isFavorite, setIsFavorite] = useState(false);

  // A helper function to toggle the state between true and false
  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  return (
    // Dynamic Class Name: if isFavorite is true, the card gets the 'favorite-card' class
    <div className={`card ${isFavorite ? 'favorite-card' : ''}`}>
      <div className="card-body">
        <h3 className="card-title">
          {title} 
          {/* Dynamic Emoji: Only renders the heart if isFavorite is true */}
          {isFavorite && <span className="heart-icon"> ❤️</span>}
        </h3>
        <p className="card-description">{description}</p>
        
        {/* Button that updates the state when clicked */}
        <button 
          onClick={toggleFavorite} 
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
        >
          {isFavorite ? 'Remove Favorite' : 'Mark as Favorite'}
        </button>
      </div>
    </div>
  );
}

export default Card;
