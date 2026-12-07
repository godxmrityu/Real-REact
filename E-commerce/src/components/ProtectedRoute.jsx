import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ isAuthenticated, children }) => {
  if (!isAuthenticated) {
    alert("You must be logged in to access checkout!");
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
