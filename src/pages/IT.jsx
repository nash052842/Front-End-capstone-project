import React from "react";
import products from "../data/products.json";
import ProductCard from "../components/ProductCard";
import "../App.css";

export default function Estate() {
  const estateProducts = products.filter(
    (product) => product.department.toLowerCase() === "estate"
  );

  return (
    <div className="page-container">
      <h1 className="page-heading">Estate Products</h1>
      <div className="grid grid-3">
        {estateProducts.length > 0 ? (
          estateProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="page-text">No products available in Estate.</p>
        )}
      </div>
    </div>
  );
}
