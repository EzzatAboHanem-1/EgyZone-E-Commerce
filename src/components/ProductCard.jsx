// src/components/ProductCard.jsx
import { Link } from "react-router-dom";
import image1 from '../assets/20W-Wireless-Charger-_2_1080x.jpg'
// Helper component for the Rating Badge (No Change)
const RatingBadge = ({ rating }) => {
    if (!rating) return null;

    let badgeClass = 'bg-secondary';
    if (rating >= 4.5) {
        badgeClass = 'bg-success';
    } else if (rating >= 3.5) {
        badgeClass = 'bg-warning text-dark';
    } else if (rating >= 2.0) {
        badgeClass = 'bg-info text-dark';
    }

    return (
        <span className={`badge ${badgeClass} text-uppercase position-absolute top-0 start-0 m-2 shadow-sm`}> 
            ⭐ {rating}
        </span>
    );
};

const ProductCard = ({ id, title, price, rating, image, category }) => {
  const customColor = "#00C853";
  
  return (
    <div 
      className="card h-100 border-0 overflow-hidden" 
      style={{ 
        width: "16rem", 
        borderRadius: "8px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        backgroundColor: "#FFFFFF", 
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "0 8px 18px rgba(0,0,0,0.1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)";
      }}
    >
      <Link 
        to={`/product/${id}`}
        className="text-decoration-none"
        style={{ display: "block", color: "inherit" }}
      >
        <div style={{ position: "relative" }}>
          <RatingBadge rating={rating} />
          
          <img 
            src={image} 
            className="card-img-top" 
            alt={title}
            style={{ 
              height: "230px",
              margin: "10px",
              objectFit: "cover", 
              borderRadius: "8px 8px 0 0",
              width: "100%",
            }}
            // onError={(e) => {
            //   e.target.src = {image1};
            // }}
          />
          
          {/* عرض الفئة إذا كانت موجودة */}
          {category && (
            <span className="badge bg-light text-dark position-absolute bottom-0 end-0 m-2">
              {category}
            </span>
          )}
        </div>

        <div className="card-body d-flex flex-column pt-3 pb-3 px-3 text-center"> 
          <p className="card-text fw-bolder text-dark fs-4 mb-2">
            ${price}
          </p>

          <h5 className="card-title text-truncate mb-3" title={title} style={{ color: "#333" }}>
            {title}
          </h5>
        </div>
      </Link>
      
      <div className="card-footer border-0 bg-transparent pt-0 px-3 pb-3">
        <Link 
          to={`/product/${id}`}
          className="btn w-100 fw-bold d-block"
          style={{
            backgroundColor: "transparent", 
            border: `2px solid ${customColor}`,
            color: customColor,
            transition: "background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = customColor;
            e.currentTarget.style.borderColor = customColor;
            e.currentTarget.style.color = "#FFFFFF";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "transparent";
            e.currentTarget.style.borderColor = customColor;
            e.currentTarget.style.color = customColor;
          }}
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;