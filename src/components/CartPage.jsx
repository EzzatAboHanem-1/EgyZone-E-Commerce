import { useContext } from "react";
import { CartProvider } from "./CartContext";

import { Link, useNavigate } from "react-router-dom";

const CartPage = () => {
  const { cart, removeFromCart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if(cart.length === 0) return (
    <div className="container py-5 text-center">
      <h2>Your cart is empty</h2>
      <Link to="/" className="btn btn-success mt-3">Go Shopping</Link>
    </div>
  );

  return (
    <div className="container py-5">
      <h1>Shopping Cart</h1>
      <table className="table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Total</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {cart.map(item => (
            <tr key={item.id}>
              <td>{item.title}</td>
              <td>${item.price}</td>
              <td>{item.quantity}</td>
              <td>${(item.price * item.quantity).toFixed(2)}</td>
              <td>
                <button className="btn btn-danger btn-sm" onClick={() => removeFromCart(item.id)}>Remove</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3>Total: ${total.toFixed(2)}</h3>
      <div className="d-flex gap-2 mt-3">
        <button className="btn btn-success" onClick={() => navigate("/checkout")}>Proceed to Checkout</button>
        <button className="btn btn-secondary" onClick={clearCart}>Clear Cart</button>
      </div>
    </div>
  );
};

export default CartPage;
