import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

const Checkout = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', address: '', card: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value })); 
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Order placed successfully for ${formData.name}!`);
    navigate('/');
  };

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto', background: 'white', padding: '2rem', borderRadius: '8px' }}>
      <h2>Checkout</h2>
      <form onSubmit={handleSubmit} style={{ marginTop: '1.5rem' }}>
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="address">Shipping Address</label>
          <input type="text" id="address" name="address" value={formData.address} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="card">Credit Card Number</label>
          <input type="text" id="card" name="card" value={formData.card} onChange={handleChange} required />
        </div>
        <Button type="submit" style={{ width: '100%', marginTop: '1rem' }}>Place Order</Button>
      </form>
    </div>
  );
};

export default Checkout;
