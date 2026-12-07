import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

const Cart = ({ cart, setCart }) => {
  const navigate = useNavigate();
  const totalPrice = useMemo(() => {
    return cart.reduce((total, item) => total + item.price, 0).toFixed(2);
  }, [cart]);

  const removeFromCart = (indexToRemove) => {
    setCart(prev => prev.filter((_, index) => index !== indexToRemove));
  };

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem' }}>
        <h2>Your cart is empty.</h2>
        <br/>
        <Button onClick={() => navigate('/')}>Continue Shopping</Button>
      </div>
    );
  }

  return (
    <div>
      <h2>Shopping Cart</h2>
      <div style={{ marginTop: '1.5rem' }}>
        {cart.map((item, index) => (
          <article key={index} className="cart-item">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <img src={item.image} alt={item.title} style={{ width: '50px', height: '50px', objectFit: 'contain' }} />
              <h4>{item.title.substring(0, 30)}...</h4>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
              <span className="product-price">${item.price}</span>
              <Button variant="danger" onClick={() => removeFromCart(index)}>Remove</Button>
            </div>
          </article>
        ))}
      </div>
      <div className="cart-summary">
        <h3>Total: ${totalPrice}</h3>
        <Button onClick={() => navigate('/checkout')} style={{ marginTop: '1rem' }}>Proceed to Checkout</Button>
      </div>
    </div>
  );
};

export default Cart;
