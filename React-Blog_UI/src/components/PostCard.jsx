import React from 'react';

/**
 * PostCard Component
 * 
 * Beginners:
 * - This is a reusable card representing a single blog post.
 * - It receives a `post` object as a prop.
 * - We use object destructuring inside the function body to unpack:
 *   `title, author, category, description, date` from the `post` prop.
 */
const PostCard = ({ post }) => {
  const { title, author, category, description, date } = post;

  // We can write helper logic to decide the color badge based on the category name.
  // This is a great example of dynamic styling using CSS classes in React!
  const getCategoryClass = (catName) => {
    switch (catName.toLowerCase()) {
      case 'technology':
        return 'badge-tech';
      case 'education':
        return 'badge-edu';
      case 'sports':
        return 'badge-sports';
      case 'health':
        return 'badge-health';
      default:
        return 'badge-default';
    }
  };

  return (
    <article className="post-card">
      <div className="card-header">
        {/* Dynamic badge class assignment */}
        <span className={`category-badge ${getCategoryClass(category)}`}>
          {category}
        </span>
        <span className="post-date">{date}</span>
      </div>
      
      <div className="card-body">
        <h3 className="post-title">{title}</h3>
        <p className="post-description">{description}</p>
      </div>

      <div className="card-footer">
        <div className="author-info">
          {/* A cute initial placeholder for the author's avatar */}
          <span className="author-avatar">
            {author ? author.charAt(0) : 'U'}
          </span>
          <span className="author-name">By {author}</span>
        </div>
        <button 
          className="read-more-btn" 
          onClick={() => alert(`Reading article: "${title}"`)}
        >
          Read More →
        </button>
      </div>
    </article>
  );
};

export default PostCard;
