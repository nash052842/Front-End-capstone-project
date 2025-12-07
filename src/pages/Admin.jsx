import React from "react";
import products from "../data/products.json";
import ProductCard from "../components/ProductCard";
import "../App.css";

export default function Admin() {
  const adminProducts = products.filter(
    (product) => product.department.toLowerCase() === "admin"
  );

  return (
    <div className="page-container">
      <h1 className="page-heading">Admin Products</h1>
      <div className="grid grid-3">
        {adminProducts.length > 0 ? (
          adminProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="page-text">No products available in Admin.</p>
        )}
      </div>
    </div>
  );
}
