import React, { useState } from 'react';

/**
 * Form Component
 * 
 * What is "useState"?
 * React components don't automatically remember changes to variables. To remember things
 * and update the screen (re-render) when they change, we use a special React Hook called `useState`.
 * 
 * Beginner Concept - State & Controlled Components:
 * - `const [name, setName] = useState('')` creates a state variable named `name` (initialized as empty string)
 *   and a function `setName` to update it.
 * - When an input's `value` is tied to a state variable (e.g., `value={name}`), and we update that state
 *   using an `onChange` handler, we call it a "controlled component".
 * 
 * Form Submission:
 * - When a form is submitted, the browser's default behavior is to refresh the entire page.
 * - In React, we use `event.preventDefault()` to stop that refresh and handle the submission ourselves.
 */
function Form() {
  // 1. Declare state variables to hold current input values
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  
  // 2. Declare state to hold the finalized data after user clicks submit
  const [submittedData, setSubmittedData] = useState(null);

  // 3. Create a function to handle form submission
  const handleSubmit = (event) => {
    // Prevent the default browser reload action
    event.preventDefault();

    // Check if inputs are empty
    if (!name || !email) {
      alert('Please fill out both Name and Email fields!');
      return;
    }

    // Save the values into our submittedData state object
    setSubmittedData({
      submittedName: name,
      submittedEmail: email,
    });

    // Reset the input fields (optional, but a nice user experience!)
    setName('');
    setEmail('');
  };

  return (
    <div className="form-section">
      <div className="form-card">
        <h2>Interactive Form</h2>
        <p className="form-instruction">Enter your details to see state updates in action.</p>
        
        {/* Form element with onSubmit listener */}
        <form onSubmit={handleSubmit} className="custom-form">
          <div className="form-group">
            <label htmlFor="name-input">Name:</label>
            <input
              id="name-input"
              type="text"
              placeholder="e.g., Jane Doe"
              value={name}
              // Updates the 'name' state whenever the user types
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email-input">Email:</label>
            <input
              id="email-input"
              type="email"
              placeholder="e.g., jane@example.com"
              value={email}
              // Updates the 'email' state whenever the user types
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="submit-btn">
            Submit Details
          </button>
        </form>

        {/* 
          Conditional Rendering:
          If 'submittedData' has a value (is not null), React will render the div below.
          This shows the values that the user submitted!
        */}
        {submittedData && (
          <div className="submitted-info">
            <h3>Submitted Data:</h3>
            <p><strong>Name:</strong> {submittedData.submittedName}</p>
            <p><strong>Email:</strong> {submittedData.submittedEmail}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Form;
