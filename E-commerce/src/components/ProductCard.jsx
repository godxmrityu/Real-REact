import React from 'react';
import Button from './Button';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product, addToCart }) => {
  const { id, title, price, image } = product;
  const navigate = useNavigate();
  
  return (
    <article className="product-card">
      <img src={image} alt={title} className="product-img" />
      <h3 className="product-title">{title}</h3>
      <span className="product-price">${price}</span>
      <div style={{ display: 'flex', gap: '0.5rem', width: '100%', marginTop: 'auto' }}>
        <Button onClick={() => navigate(`/product/${id}`)} style={{ flex: 1, backgroundColor: '#555' }}>View</Button>
        <Button onClick={() => addToCart(product)} style={{ flex: 2 }}>Add to Cart</Button>
      </div>
    </article>
  );
};

export default ProductCard;
