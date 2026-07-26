import React from 'react';

/**
 * Button Component
 * 
 * Beginner Concept - Interactive Props & Events:
 * - This component accepts two props:
 *   1. `label`: The text to display on the button.
 *   2. `alertText`: The custom message that will pop up in an alert box.
 * 
 * Event Handling:
 * - In React, we handle user interactions (like clicks) using camelCase event listeners.
 * - Here, we use `onClick`. We pass it an anonymous arrow function `() => alert(alertText)`
 *   so that the alert is only shown when the user actually clicks the button, not when the page loads.
 */
function Button({ label, alertText }) {
  // Simple function to handle the click event
  const handleClick = () => {
    // Show a standard browser alert box with the text from props
    alert(alertText || `You clicked: ${label}`);
  };

  return (
    <button className="custom-btn" onClick={handleClick}>
      {label}
    </button>
  );
}

export default Button;
