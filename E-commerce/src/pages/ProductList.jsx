import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';

const ProductList = ({ addToCart, searchQuery }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching data:", err);
        setLoading(false);
      });
  }, []);

  const filteredProducts = products.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) return <h2>Loading amazing products...</h2>;

  return (
    <section>
      <h2 style={{ marginBottom: '2rem', textAlign: 'center' }}>Featured Products</h2>
      <div className="product-grid">
        {filteredProducts.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            addToCart={addToCart} 
          />
        ))}
      </div>
      {filteredProducts.length === 0 && (
        <p style={{ textAlign: 'center', marginTop: '2rem' }}>No products found matching your search.</p>
      )}
    </section>
  );
};

export default ProductList;
