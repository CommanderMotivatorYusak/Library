import React, { useState, useEffect } from 'react';
import AuthForm from './components/AuthForm';
import BookCard from './components/BookCard';

export default function App() {
  const [user, setUser] = useState(null); // Keeps track of logged-in user
  const [books, setBooks] = useState([]);

  // Fetch your live book records from the running Express backend kitchen
  useEffect(() => {
    if (user) {
    fetch('http:/localhost:5000/api/books')
    .then(response => response.json())
    .then(data => setBooks())
    .catch(error => console.error("Error fetching books:", error));
  }
  }, [user]); 

  // Handle when user signs in via AuthForm
  const handleLoginSuccess = (userData) => {
    setUser(userData);
  };

  // Handle logging out
  const handleLogout = () => {
    setUser(null);
  };
  // IF NO USER IS LOGGED IN: Render the Figma Login/Register Layout
  if (!user) {
    return <AuthForm onLoginSuccess={handleLoginSuccess} />;
  }

  // 2. IF LOGGED IN: Show the main Home Library Interface Layout
  return (
    <div style={{ fontFamily: 'sans-serif', backgroundColor: '#F9FAFB', minHeight: '100vh', padding: '24px' }}>

      {/* Top Navbar Row matching John Doe's profile profile layout in Figma */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
          <span style={{ fontSize: '24px' }}>👍</span>
          <h2 style={{ margin: 0, fontWeight: 'bold' }}>Booky</h2>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '14px', fontWeight: '500', color: '#374151' }}>{user.name}</span>
          <button onClick={handleLogout} style={{
            backgroundColor: '#EF4444',
            color: '#FFF',
            border: 'none',
            borderRadius: '6px',
            padding: '6px 12px',
            cursor: 'pointer',
            fontSize: '12px'
          }}>
            Logout
          </button>
        </div>
      </div>

      {/* Main Gradient Welcome Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #A5C9FF 0%, #C4DFFF 100%)',
        borderRadius: '16px',
        padding: '48px',
        textAlign: 'center',
        color: '#1E3A8A',
        marginBottom: '32px'
      }}>
        <h1 style={{ fontSize: '32px', margin: '0 0 8px 0' }}>Welcome to Booky</h1>
        <p style={{ margin: 0, opacity: 0.8 }}>Discover inspiring stories & timeless knowledge</p>
      </div>

      {/* Recommended Books Grid Layout Area */}
      <h2 style={{ color: '#1F2937', marginBottom: '16px' }}>Recommendation</h2>
      <div style={{ display: 'flex', flexwrap: 'wrap', justifyContent: 'flex-start' }}>
        {books.map(book => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
      </div>
  ); 
}