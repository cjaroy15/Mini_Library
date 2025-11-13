import React, { useState } from 'react';
import Register from './components/Register';
import Login from './components/Login';
import BooksList from './components/BooksList';
import AddBook from './components/AddBook';

const API_BASE = process.env.REACT_APP_API || 'http://localhost:5000/api';

function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState('');
  const [showLogin, setShowLogin] = useState(true);

  const onLogin = (userData, tokenValue) => {
    setUser(userData);
    setToken(tokenValue);
  };

  const logout = () => {
    setUser(null);
    setToken('');
  };

  if (!user) {
    return (
      <div style={{ maxWidth: 400, margin: '40px auto', textAlign: 'center' }}>
        <h1>Mini Library</h1>
        {showLogin ? (
          <>
            <h3>Login</h3>
            <Login apiBase={API_BASE} onLogin={onLogin} />
            <p>
              Don’t have an account?{' '}
              <button onClick={() => setShowLogin(false)} style={{ border: 'none', background: 'none', color: 'blue', cursor: 'pointer' }}>
                Register here
              </button>
            </p>
          </>
        ) : (
          <>
            <h3>Register</h3>
            <Register apiBase={API_BASE} />
            <p>
              Already have an account?{' '}
              <button onClick={() => setShowLogin(true)} style={{ border: 'none', background: 'none', color: 'blue', cursor: 'pointer' }}>
                Login here
              </button>
            </p>
          </>
        )}
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 900, margin: '20px auto', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Welcome, {user.name} ({user.role})</h2>
        <button onClick={logout}>Logout</button>
      </div>

      {user.role === 'admin' && (
        <div style={{ marginTop: 20 }}>
          <h3>Add Book (Admin)</h3>
          <AddBook apiBase={API_BASE} token={token} />
        </div>
      )}

      <div style={{ marginTop: 20 }}>
        <h3>Book List</h3>
        <BooksList apiBase={API_BASE} />
      </div>
    </div>
  );
}

export default App;
