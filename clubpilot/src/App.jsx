import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import EventPage from './components/EventPage';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import ProfilePage from './components/ProfilePage';
import { useAuth } from './context/AuthContext';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const { user } = useAuth();

  const path = window.location.pathname;

  if (path === '/login') return <LoginPage />;
  if (path === '/signup') return <SignupPage />;
  if (path === '/profile') return user ? <ProfilePage /> : <LoginPage />;

  return (
    <div className="page-transition">
      {currentPage === 'landing' ? (
        <LandingPage setCurrentPage={setCurrentPage} />
      ) : (
        <EventPage setCurrentPage={setCurrentPage} />
      )}
    </div>
  );
}

export default App;