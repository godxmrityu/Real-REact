//src/components/Button.jsx

import React from 'react';

const Button = ({ children, onClick, variant = 'primary', style }) => {
  return (
    <button 
      className={`btn-${variant}`} 
      onClick={onClick}
      style={style}
    >
      {children}
    </button>
  );
};

export default Button;


