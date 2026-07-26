import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Card from './components/Card';
import Button from './components/Button';
import Form from './components/Form';
import './App.css';

/**
 * App Component
 * 
 * Beginner Concept - Dynamic Rendering with State and Props:
 * - We store the `cardsData` array in memory.
 * - We introduce a `searchTerm` state using `useState`.
 * - As the user types in the search bar, the `searchTerm` state updates, causing App to re-render.
 * - We filter the cards array dynamically: `cardsData.filter(...)`.
 * - We then map over the filtered array to render the `<Card />` components.
 * - This showcases both parent-level dynamic filtering (State -> Props) and child-level interactive toggling (local Card State).
 */
function App() {
  // 1. Array of data to render Card components dynamically
  const cardsData = [
    {
      id: 1,
      title: '1. React Components',
      description: 'The core building blocks of React applications. They let you split the UI into independent, reusable pieces, making your codebase much cleaner.',
    },
    {
      id: 2,
      title: '2. Props (Properties)',
      description: 'Short for properties, props allow you to pass custom data from a parent component down to child components, making them reusable.',
    },
    {
      id: 3,
      title: '3. State (useState)',
      description: 'A React hook that lets components remember information (like form input values) and update dynamically when that information changes.',
    },
  ];

  // 2. Search state to dynamically filter cards
  const [searchTerm, setSearchTerm] = useState('');

  // 3. Filter cards dynamically based on searchTerm state
  const filteredCards = cardsData.filter((card) =>
    card.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    card.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-wrapper">
      {/* Renders our website header */}
      <Header />

      <main className="app-main">
        {/* Section 1: Dynamic Card Grid with Search Filter */}
        <section className="section">
          <h2 className="section-title">Dynamic Card Grid (using map, state, and props)</h2>
          <p className="section-desc">
            These cards are filtered dynamically as you type. Try clicking "Mark as Favorite" to see local component state in action!
          </p>

          {/* Search bar input linked to searchTerm state */}
          <div className="search-bar-container">
            <input
              type="text"
              className="search-input"
              placeholder="🔍 Search cards by title or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="card-grid">
            {filteredCards.length > 0 ? (
              filteredCards.map((card) => (
                <Card 
                  key={card.id} 
                  title={card.title} 
                  description={card.description} 
                />
              ))
            ) : (
              <div className="no-results">
                <p>No cards found matching "{searchTerm}"</p>
              </div>
            )}
          </div>
        </section>

        {/* Section 2: Reusable Buttons */}
        <section className="section">
          <h2 className="section-title">Reusable Buttons (using props)</h2>
          <p className="section-desc">
            These buttons reuse the same component code but look different and trigger different alerts based on their props.
          </p>
          <div className="button-group">
            <Button label="Click Me First" alertText="🎉 Awesome! You clicked the first button!" />
            <Button label="Show React Secret" alertText="💡 Tip: React only updates parts of the screen that changed!" />
            <Button label="Developer Greeting" alertText="👋 Hello there! Welcome to the React coding world." />
          </div>
        </section>

        {/* Section 3: Interactive Form */}
        <section className="section">
          <h2 className="section-title">State Management Form (using useState)</h2>
          <p className="section-desc">
            Type inside the inputs to update the component's state, and submit the form to see your details display live.
          </p>
          <Form />
        </section>
      </main>

      {/* Renders our website footer */}
      <Footer />
    </div>
  );
}

export default App;
