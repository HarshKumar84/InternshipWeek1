import React from 'react';

/**
 * Footer Component
 * 
 * Beginner Concept:
 * - This component renders static footer information, such as the copyright notice.
 * - In JSX, we can write JavaScript expressions directly inside curly braces `{ }`.
 * - Here, we use `new Date().getFullYear()` to dynamically display the current year,
 *   so we never have to manually update it!
 */
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="app-footer">
      <div className="footer-container">
        <p>&copy; Harsh Kumar</p>
        <p className="footer-subtext">Built with 💙 for learning.</p>
      </div>
    </footer>
  );
}

export default Footer;
