import { useState, useEffect, useContext } from "react";
import { CartContext } from "./CartContext";

export default function ProductDetails({ productId, goBack }) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    setLoading(true);
    fetch("https://dummyjson.com/products/" + productId)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      });
  }, [productId]);

  if (loading) {
    return <p>Loading details...</p>;
  }

  return (
    <div className="details-box">
      <button onClick={goBack}>Back</button>
      <div className="details-content">
        <img src={product.thumbnail} alt={product.title} width="250" />
        <div>
          <h2>{product.title}</h2>
          <p>Category: {product.category}</p>
          <p>Brand: {product.brand}</p>
          <p>{product.description}</p>
          <h3>${product.price}</h3>
          <p>Rating: {product.rating} / 5</p>
          <p>Stock: {product.stock}</p>
          <button onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}