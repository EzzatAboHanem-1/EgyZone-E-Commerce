import { 
  FaTv,  FaTshirt,  FaBook,  FaGamepad, FaGem,  FaClock, FaRunning, FaHome, FaUtensils} from 'react-icons/fa';

const categories = [
  { icon: FaTv, label: "Electronics", color: "#007bff" },
  { icon: FaTshirt, label: "Clothing", color: "#e83e8c" },
  { icon: FaBook, label: "Books & Media", color: "#fd7e14" },
  { icon: FaGamepad, label: "Toys & Games", color: "#6610f2" },
  { icon: FaGem, label: "Jewelry & Watches", color: "#ffd700" },
  { icon: FaClock, label: "Watches", color: "#20c997" },
  { icon: FaRunning, label: "Sports & Outdoors", color: "#28a745" },
 
  { icon: FaUtensils, label: "Kitchen", color: "#6f42c1" }
];

const CategoriesBar = ({ filteredCategory, setFilteredCategory }) => {
  return (
    <div className="d-flex gap-3 flex-wrap px-4 my-3 justify-content-center">
      {categories.map((c, index) => {
        const Icon = c.icon;
        return (
          <button
            key={index}
            className="btn d-flex align-items-center gap-2 shadow-sm"
            style={{
              borderRadius: "20px",
              backgroundColor: filteredCategory === c.label ? c.color : "#f8f9fa",
              color: filteredCategory === c.label ? "#fff" : "#000",
              border: "none",
              padding: "8px 16px",
            }}
            onClick={() => setFilteredCategory(c.label)}
          >
            <Icon size={20} color={filteredCategory === c.label ? "#fff" : c.color} />
            <span className="fw-semibold">{c.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default CategoriesBar;
