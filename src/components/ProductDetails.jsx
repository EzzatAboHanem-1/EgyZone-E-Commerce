// src/components/ProductDetails.jsx
import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { CartContext } from "./CartContext"; // صحح الاستيراد
import './ProductDetails.css';
import img1 from '../assets/AirPods-Pro-2nd-gen-hero.jpg'

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext); // صحح هنا

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setTimeout(() => {
      const testProduct = {
        id: parseInt(id),
        title: `Product ${id} - Premium Edition`,
        price: (parseInt(id) * 50 + 99).toFixed(2),
        stock: 25,
        sku: `SKU-${id}-2025`,
        image: `https://via.placeholder.com/600x400?text=Product+${id}`,
        description: `This is a simple description for product ${id}. High-quality materials and excellent durability.`,
        category: "Electronics",
        specifications: [
          "Brand: Premium Brand",
          "Material: High-Quality",
          "Warranty: 2 Years",
          "Color: Black/White"
        ]
      };
      setProduct(testProduct);
      setLoading(false);
    }, 500);
  }, [id]);

  if (loading) return <div className="loading-screen">Loading...</div>;
  if (!product) return (
    <div className="container py-5 text-center">
      <h2>Product not found</h2>
      <Link to="/" className="btn btn-primary mt-3">Back to Home</Link>
    </div>
  );

  const handleAddToCart = () => {
    addToCart(product, quantity);
    alert(`${product.title} added to cart!`);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate("/checkout");
  };

  return (
    <div className="container py-5 product-simple-container">
      <Link to="/" className="btn btn-outline-secondary mb-4">← Back to Products</Link>
      <div className="row">
        <div className="col-lg-6 mb-4">
          <img src={img1} alt={product.title} width = {400} className="img-fluid rounded shadow"/>
        </div>
        <div className="col-lg-6">
          <h1>{product.title}</h1>
          <div className="d-flex gap-2 mb-2">
            <span className="badge bg-warning text-dark">⭐ 4.7</span>
            <span className="badge bg-success text-white">{product.category}</span>
          </div>
          <h2 className="product-price mb-3">${product.price}</h2>
          <p><strong>SKU:</strong> {product.sku}</p>
          <p><strong>Stock:</strong> {product.stock > 0 ? `${product.stock} available` : "Out of stock"}</p>

          <div className="d-flex align-items-center gap-2 mb-4">
            <input 
              type="number" 
              min={1} max={product.stock} 
              value={quantity} 
              onChange={(e) => setQuantity(Math.min(Math.max(1, e.target.value), product.stock))} 
              className="form-control w-25"
            />
            <button className="btn btn-success flex-fill" onClick={handleAddToCart}>Add to Cart</button>
            <button className="btn btn-success flex-fill" onClick={handleBuyNow}>Buy Now</button>
          </div>

          <div className="mb-4">
            <h4>Description</h4>
            <p>{product.description}</p>
          </div>

          <div className="mb-4">
            <h4>Specifications</h4>
            <ul>
              {product.specifications.map((spec, idx) => <li key={idx}>{spec}</li>)}
            </ul>
          </div>

          <div className="alert alert-info">
            🚚 Free shipping on orders over $100
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
