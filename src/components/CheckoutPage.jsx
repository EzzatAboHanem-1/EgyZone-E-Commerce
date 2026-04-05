import { useContext } from "react";
import { CartContext } from "./CartContext";
import { Link } from "react-router-dom";

const CheckoutPage = () => {
  const { cart, clearCart, addToCart, removeFromCart } = useContext(CartContext);

  const handlePlaceOrder = () => {
    alert("Order placed successfully!");
    clearCart();
  };

  const handleQuantityChange = (id, newQty) => {
    if (newQty <= 0) return;
    const product = cart.find(item => item.id === id);
    if (product) {
      const difference = newQty - product.quantity;
      addToCart(product, difference);
    }
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if(cart.length === 0) return (
    <div className="container py-5 text-center">
      <h2>Your cart is empty</h2>
      <Link to="/" className="btn btn-success mt-3">Go Shopping</Link>
    </div>
  );

  return (
    <div className="container py-5">
      <h1>Checkout</h1>
      <ul className="list-group mb-3">
        {cart.map(item => (
          <li key={item.id} className="list-group-item d-flex align-items-center justify-content-between">
            <div className="d-flex align-items-center gap-3">
              <img src={item.image} alt={item.title} style={{ width: "60px", height: "60px", objectFit: "cover", borderRadius: "5px" }} />
              <div>
                <h6 className="mb-1">{item.title}</h6>
                <p className="mb-0 text-muted">${item.price}</p>
              </div>
            </div>

            <div className="d-flex align-items-center gap-2">
              <input 
                type="number" 
                value={item.quantity} 
                min={1} 
                className="form-control" 
                style={{ width: "60px" }}
                onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value))}
              />
              <span>${(item.price * item.quantity).toFixed(2)}</span>
              <button className="btn btn-sm btn-danger" onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          </li>
        ))}
      </ul>
      <h3>Total: ${total.toFixed(2)}</h3>
      <div className="mt-3 d-flex gap-2">
        <button className="btn btn-success" onClick={handlePlaceOrder}>Place Order</button>
        <Link to="/" className="btn btn-secondary">Continue Shopping</Link>
      </div>
    </div>
  );
};

export default CheckoutPage;
