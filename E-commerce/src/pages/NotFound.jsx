import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

const NotFound = () => (
  <div style={{ textAlign: 'center', padding: '4rem 0' }}>
    <h2>404 - Page Not Found</h2>
    <p style={{ margin: '1rem 0' }}>The page you are looking for does not exist.</p>
    <Link to="/">
      <Button>Go Back Home</Button>
    </Link>
  </div>
);

export default NotFound;
