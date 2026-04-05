// src/components/App.jsx
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./CartContext";

import Navbar from "./Navbar";
import HeroSlider from "./HeroSlider";
import ProductList from "./ProductList";
import CategoryPage from "./CategoryPage";
import Login from "./Login";
import Register from "./Register";
import ProductDetails from "./ProductDetails";
import CartPage from "./CartPage";
import CheckoutPage from "./CheckoutPage";

function App() {
  return (
    <CartProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<><HeroSlider /><ProductList /></>} />
          <Route path="/category/:categoryName" element={<CategoryPage />} />
          <Route path="/category/:categoryName/:subCategoryName" element={<CategoryPage />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
