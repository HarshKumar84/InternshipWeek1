import React from 'react';

/**
 * Footer Component
 * 
 * Beginners:
 * - This is another static functional component.
 * - It displays the current year and the copyright info at the bottom of the page.
 */
const Footer = () => {
  // Using dynamic JavaScript to get the current year automatically!
  const currentYear = new Date().getFullYear();

  return (
    <footer className="blog-footer">
      <div className="footer-content">
        <p>&copy; {currentYear} React Blog UI. All rights reserved.</p>
        <p className="footer-credits">
          Made with ❤️ by a React Developer
        </p>
      </div>
    </footer>
  );
};

export default Footer;
