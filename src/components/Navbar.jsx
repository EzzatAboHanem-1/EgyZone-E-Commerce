// src/components/Navbar.jsx
import { Link } from "react-router-dom";
import { useState, useContext } from "react";
import { FaStore, FaBell, FaChevronDown, FaShoppingCart } from "react-icons/fa";
import { CartContext } from "./CartContext";
import logo from "./../../public/images/logo.png";
import './Navbar.css';

const Navbar = ({ setSearchTerm, setFilteredCategory }) => {
  const [hoverCategory, setHoverCategory] = useState(null);
  const [dropdownHover, setDropdownHover] = useState(false);
  const { cart } = useContext(CartContext);

  const categories = [
    { name: "All", sub: ["All"] },
    { name: "Electronics", sub: ["All", "Mobile Phones", "Computers", "Audio & Video", "Accessories"] },
    { name: "Fashion", sub: ["All", "Men", "Women", "Kids", "Accessories"] },
    { name: "Home, Furniture & Kitchen", sub: ["All", "Furniture", "Kitchen & Dining", "Home Decor", "Home Improvement"] },
    { name: "Beauty & Personal Care", sub: ["All", "Makeup", "Skincare", "Haircare", "Grooming"] },
    { name: "Grocery & Essentials", sub: ["All", "Food & Beverages", "Household Supplies", "Cleaning Products", "Baby Care"] },
    { name: "Health & Fitness", sub: ["All", "Fitness Equipment", "Supplements", "Medical Supplies", "Wellness"] },
    { name: "Books & Office", sub: ["All", "Books", "Stationery", "Office Supplies", "Educational"] },
    { name: "Toys & Baby", sub: ["All", "Toys", "Games", "Baby Products", "Educational"] },
    { name: "Automotive & Tools", sub: ["All", "Car Accessories", "Motorcycle Accessories", "Tools", "Spare Parts"] },
    { name: "Sports & Outdoor", sub: ["All", "Sports Equipment", "Outdoor Gear", "Camping & Hiking", "Cycling"] },
    { name: "Digital Products", sub: ["All", "Gift Cards", "Software", "Subscriptions", "E-books"] },
  ];

  const handleSelectCategory = (cat) => {
    setFilteredCategory(cat);
    setDropdownHover(false);
  };

  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm px-4 py-3">
      <div className="container-fluid d-flex align-items-center justify-content-between">
        {/* Logo */}
        <Link to="/" className="navbar-brand d-flex align-items-center text-decoration-none">
          {/* <div className="d-flex align-items-center justify-content-center bg-success text-white rounded-circle me-2" 
               style={{ width: "40px", height: "40px" }}>
            <FaStore size={20} />
          </div> */}
          <div className="d-flex flex-column">
            <img src={logo} alt=""  className="logo"/>
          </div>
        </Link>

        {/* Search + Categories */}
        <div className="d-flex align-items-center flex-grow-1 justify-content-center position-relative">
          <div className="input-group" style={{ width: "400px" }} onMouseLeave={() => setDropdownHover(false)}>
            
            {/* Categories Dropdown */}
            <div className="dropdown" onMouseEnter={() => setDropdownHover(true)}>
              <button className="btn btn-outline-secondary" type="button">
                Categories <FaChevronDown />
              </button>

              {dropdownHover && (
                <ul className="dropdown-menu show" style={{ position: "absolute", zIndex: 1000 }}>
                  {categories.map((cat, index) => (
                    <li key={index} className="position-relative"
                        onMouseEnter={() => setHoverCategory(cat.name)}
                        onMouseLeave={() => setHoverCategory(null)}>
                      <Link
                        to={`/category/${encodeURIComponent(cat.name)}`}
                        className="dropdown-item"
                        onClick={() => handleSelectCategory(cat.name)}
                      >
                        {cat.name} {cat.sub.length > 1 && <FaChevronDown />}
                      </Link>

                      {/* Subcategories */}
                      {hoverCategory === cat.name && cat.sub.length > 1 && (
                        <ul className="dropdown-menu show"
                            style={{ position: "absolute", top: 0, left: "100%", marginTop: "-1px" }}>
                          {cat.sub.filter(s => s !== "All").map((sub, i) => (
                            <li key={i}>
                              <Link
                                to={`/category/${encodeURIComponent(cat.name)}/${encodeURIComponent(sub)}`}
                                className="dropdown-item"
                                onClick={() => handleSelectCategory(sub)}
                              >
                                {sub}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Search Input */}
            <input
              type="text"
              className="form-control"
              placeholder="Search EGY ZONE..."
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Right Icons */}
        <div className="d-flex align-items-center gap-3 ms-3">
          <FaBell size={22} style={{ cursor: "pointer", color: "#575958ff" }} />
          <Link to="/cart" className="btn btn-outline-primary position-relative">
            <FaShoppingCart />
            {cart.length > 0 && (
              <span className="badge bg-danger position-absolute top-0 start-100 translate-middle">
                {cart.length}
              </span>
            )}
          </Link>
          <Link
            to="/login"
            className="btn btn-success px-4 fw-semibold text-white text-decoration-none"
            style={{ backgroundColor: "#198754", borderColor: "#198754", transition: "all 0.3s" }}
            onMouseEnter={(e) => e.target.style.backgroundColor = "#157347"}
            onMouseLeave={(e) => e.target.style.backgroundColor = "#198754"}
          >
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
