import { useContext } from "react";
import { CartContext } from "./CartContext";

export default function Cart({ closeCart }) {
  const { cart, increaseQty, decreaseQty, removeItem, totalPrice } =
    useContext(CartContext);

  return (
    <div className="cart-box">
      <div className="cart-top">
        <h2>My Cart</h2>
        <button onClick={closeCart}>Close</button>
      </div>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div key={item.id} className="cart-row">
              <img src={item.thumbnail} alt={item.title} width="50" />
              <div>
                <h4>{item.title}</h4>
                <p>${item.price}</p>
              </div>
              <div className="qty-box">
                <button onClick={() => decreaseQty(item.id)}>-</button>
                <span>{item.qty}</span>
                <button onClick={() => increaseQty(item.id)}>+</button>
                <button onClick={() => removeItem(item.id)}>Remove</button>
              </div>
            </div>
          ))}
          <h3>Total: ${totalPrice.toFixed(2)}</h3>
        </div>
      )}
    </div>
  );
}