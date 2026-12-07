import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import '../auth.css';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const users = [
      { email: 'admin@clubpilot.com', password: 'admin123', role: 'admin', name: 'Admin User' },
      { email: 'leader@clubpilot.com', password: 'leader123', role: 'leader', name: 'Club Leader' },
      { email: 'user@clubpilot.com', password: 'user123', role: 'user', name: 'Regular User' }
    ];

    const foundUser = users.find(u => u.email === email && u.password === password);

    if (foundUser) {
      login(foundUser);
      window.location.href = '/';
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h2>Welcome <span>Back</span></h2>
        <p>Login to your ClubPilot account</p>
        
        {error && <div className="auth-error">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="auth-btn">Login</button>
        </form>
        
        <div className="auth-footer">
          <p>Don't have an account? <a href="/signup">Sign Up</a></p>
        </div>
        
        <div className="demo-credentials">
          <p><strong>Demo Credentials:</strong></p>
          <small>Admin: admin@clubpilot.com / admin123</small>
          <small>Leader: leader@clubpilot.com / leader123</small>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;