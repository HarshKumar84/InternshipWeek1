import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

/**
 * Entry point of the React Application
 * 
 * Beginner Concept:
 * - We import React, the mounting root, global CSS styles, and our main App component.
 * - `document.getElementById('root')` finds the <div> in index.html where our React App should render.
 * - We use React.createElement to initialize the app, ensuring compatibility inside plain `.js` files.
 */
createRoot(document.getElementById('root')).render(
  React.createElement(
    StrictMode,
    null,
    React.createElement(App, null)
  )
);
