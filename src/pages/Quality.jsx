import React from "react";
import products from "../data/products.json";
import ProductCard from "../components/ProductCard";
import "../App.css";

export default function Quality() {
  const qualityProducts = products.filter(
    (product) => product.department.toLowerCase() === "quality"
  );

  return (
    <div className="page-container">
      <h1 className="page-heading">Quality Products</h1>
      <div className="grid grid-3">
        {qualityProducts.length > 0 ? (
          qualityProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="page-text">No products available in Quality.</p>
        )}
      </div>
    </div>
  );
}
