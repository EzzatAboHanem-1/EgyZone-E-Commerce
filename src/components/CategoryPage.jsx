// src/components/CategoryPage.jsx
import { useParams } from "react-router-dom";
import productsData from "../localDB/productData.json";

const CategoryPage = () => {
  const { categoryName, subCategoryName } = useParams();

  const category = decodeURIComponent(categoryName);
  const sub = subCategoryName ? decodeURIComponent(subCategoryName) : null;

  let products = [];

  if (sub && sub !== "All") {
    products = productsData[category]?.sub[sub] || [];
  } else {
    products = productsData[category]?.products || [];
  }

  return (
    <div className="container my-5">
      <h2 className="mb-4">
        {category} {sub && sub !== "All" && `> ${sub}`}
      </h2>

      <div className="row">
        {products.length > 0 ? (
          products.flatMap(p =>
            p.images.map((img, idx) => (
              <div key={`${p.id}-${idx}`} className="col-md-3 mb-4">
                <div className="card h-100">
                  <img
                    src={img.url}
                    alt={img.semanticLabel}
                    className="card-img-top"
                    style={{ maxHeight: "200px", objectFit: "cover" }}
                  />
                  <div className="card-body">
                    <h5>{p.name}</h5>
                    <p>{p.price.toLocaleString()} EGP</p>
                    <small>⭐ {p.rating}</small>
                  </div>
                </div>
              </div>
            ))
          )
        ) : (
          <p>No products found</p>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;
