import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import NotFound from './NotFound';

const ProductDetail = ({ addToCart }) => {
  const { id } = useParams(); // Get ID from URL
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!response.ok) throw new Error('Product not found');
        const data = await response.json();
        setProduct(data);
      } catch (error) {
        console.error("Failed to fetch product:", error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <h2>Loading details...</h2>;
  if (error || !product) return <NotFound />;

  return (
    <article className="detail-container">
      <img src={product.image} alt={product.title} className="detail-img" />
      <div className="detail-info">
        <h2 style={{ marginBottom: '1rem' }}>{product.title}</h2>
        <p style={{ color: '#666', marginBottom: '1.5rem', fontSize: '1.1rem' }}>{product.description}</p>
        <span className="product-price" style={{ fontSize: '2rem' }}>${product.price}</span>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          <Button onClick={() => addToCart(product)}>Add to Cart</Button>
          <Button variant="danger" onClick={() => navigate('/')}>Back to Shop</Button>
        </div>
      </div>
    </article>
  );
};

export default ProductDetail;
