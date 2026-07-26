import React, { useState } from 'react';
// Importing our custom CSS for page-specific styles
import './App.css';

// Importing child components
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import PostCard from './components/PostCard';
import Footer from './components/Footer';

// Importing the JSON data directly. 
// Vite allows us to import a local JSON file directly, and it automatically parses 
// it into a JavaScript array of objects.
import postsData from './data/posts.json';

/**
 * App Component (The Parent Component)
 * 
 * This is the root component of our application. It holds the "State" 
 * and distributes data and functions to the child components using "Props".
 */
function App() {
  /**
   * React State (useState Hook):
   * 
   * State represents data that can change over time. When state changes, 
   * React automatically updates (re-renders) the UI to display the new data.
   * 
   * - `searchQuery`: Stores the text the user types into the SearchBar.
   * - `selectedCategory`: Stores the category selected in the CategoryFilter dropdown.
   * 
   * `useState` returns two things:
   * 1. The current value of that state.
   * 2. A setter function used to update that value.
   */
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  /**
   * Filter Logic (Computed Data):
   * 
   * Best Practice Tip for Beginners:
   * Instead of creating a third state variable for `filteredPosts` and updating it 
   * with `useEffect`, we calculate it directly during rendering. Since App.jsx re-runs 
   * every time `searchQuery` or `selectedCategory` changes, this list will always be 
   * calculated correctly using the latest state values.
   */
  const filteredPosts = postsData.filter((post) => {
    // 1. Check if the post's title matches the search query.
    // We convert both to lowercase to make the search case-insensitive.
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase());

    // 2. Check if the post matches the selected category.
    // If the selected category is "All", we match everything. Otherwise, it must be exact.
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;

    // Both conditions must be met for a post to be displayed
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app-container">
      {/* 1. Header (Static component displaying title and subtitle) */}
      <Header />

      {/* Main content wrapper */}
      <main className="main-content">
        
        {/* Controls container for search and filter */}
        <section className="controls-section">
          {/* 
            2. SearchBar Component:
            We pass the `searchQuery` state value and the `setSearchQuery` setter 
            function down as props, so the SearchBar can read the value and trigger updates.
          */}
          <SearchBar 
            searchQuery={searchQuery} 
            onSearchChange={setSearchQuery} 
          />

          {/* 
            3. CategoryFilter Component:
            We pass `selectedCategory` and `setSelectedCategory` so the dropdown select 
            element is controlled and can report changes back to App.jsx.
          */}
          <CategoryFilter 
            selectedCategory={selectedCategory} 
            onCategoryChange={setSelectedCategory} 
          />
        </section>

        {/* 
          Results Summary:
          Shows how many articles match the current filter. This is helpful context 
          for a premium user experience.
        */}
        <div className="results-info">
          <p>
            Showing <strong>{filteredPosts.length}</strong> {filteredPosts.length === 1 ? 'article' : 'articles'} 
            {selectedCategory !== 'All' && <> in <span className="highlight-tag">{selectedCategory}</span></>}
            {searchQuery && <> matching "<span className="highlight-text">{searchQuery}</span>"</>}
          </p>
        </div>

        {/* 
          Conditional Rendering:
          If we have matching posts, display them in a grid layout.
          If no posts match, display a friendly "No Results" message.
        */}
        {filteredPosts.length > 0 ? (
          <div className="posts-grid">
            {/* 
              We map over the filtered list to create a PostCard for each item. 
              The unique `id` serves as the `key` prop so React can render efficiently.
            */}
            {filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="no-results-container">
            <div className="no-results-illustration">🔍❌</div>
            <h2>No matching articles found</h2>
            <p>Try searching for different keywords or changing the category filter.</p>
            <button 
              className="clear-filters-btn"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
            >
              Clear All Filters
            </button>
          </div>
        )}
      </main>

      {/* 4. Footer (Static component at the bottom of the page) */}
      <Footer />
    </div>
  );
}

export default App;
