// src/components/ProductList.jsx
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
// import localData from '../localDB/productData.json'

import img1 from '../assets/2_c32d5f1a-ea18-4ef7-90bc-e96f0a58366a.jpg'
import img2 from '../assets/612C-F6hKCL._AC_SL1500_.jpg'
import img3 from '../assets/Samsung-Galaxy-S24-FE.jpg'
import img4 from '../assets/a-pair-of-sunglasses-on-a-towel-photo.jpeg'
import img5 from '../assets/cb96364a-28d1-418d-80e9-e81eea291e70.jpg'
import img6 from '../assets/g6cEh4MumgB8V7qrZwi5Nc.jpg'
import img7 from '../assets/rose-hair-oil-natural-products-french-girl-848.webp'
import img8 from '../assets/the-best-cookware-sets-for-busy-kitchens-hero.jpg'

const ProductList = ({ searchTerm = "", filteredCategory = "" }) => {
  console.log("sda");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // بيانات اختبار مؤقتة
    const testProducts = [
      {
        id: 1,
        title: "Test Product 1",
        price: 99.99,
        rating: 4.5,
        image: img1,
        category: "Electronics"
      },
      {
        id: 1,
        title: "Test Product 1",
        price: 99.99,
        rating: 4.5,
        image: img3,
        category: "Electronics"
      },
      {
        id: 1,
        title: "Test Product 1",
        price: 99.99,
        rating: 4.5,
        image: img4,
        category: "Electronics"
      },
      {
        id: 1,
        title: "Test Product 1",
        price: 99.99,
        rating: 4.5,
        image: img5,
        category: "Electronics"
      },
      {
        id: 1,
        title: "Test Product 1",
        price: 99.99,
        rating: 4.5,
        image: img6,
        category: "Electronics"
      },
      {
        id: 1,
        title: "Test Product 1",
        price: 99.99,
        rating: 4.5,
        image: img7,
        category: "Electronics"
      },
      {
        id: 1,
        title: "Test Product 1",
        price: 99.99,
        rating: 4.5,
        image: img8,
        category: "Electronics"
      },
      
      {
        id: 2,
        title: "Test Product 2",
        price: 49.99,
        rating: 4.2,
        image: img2,
        category: "Fashion"
      }
    ];
  
    
    // يمكنك إلغاء التعليق عن هذا لاحقًا
    /*
    fetch("/localDB/productData.json")
      .then(res => res.json())
      .then(data => {
        const allProducts = Object.values(data).flatMap(cat => 
          [...(cat.products || []), ...Object.values(cat.sub || {}).flat()]
        );
        setProducts(allProducts);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error:", err);
        setLoading(false);
      });
    */

    setProducts(testProducts);
    setLoading(false);
  }, []);


  if (loading) {
    return <div className="text-center p-5">Loading products...</div>;
  }

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">Our Products</h2>
      <div className="row g-4">
        {products.map(product => (
          <div key={product.id} className="col-lg-3 col-md-4 col-sm-6">
            <ProductCard {...product} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;