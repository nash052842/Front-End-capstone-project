import React from "react";
import products from "../data/products.json";
import ProductCard from "../components/ProductCard";
import "../App.css";

export default function Production() {
  const productionProducts = products.filter(
    (product) => product.department.toLowerCase() === "production"
  );

  return (
    <div className="page-container">
      <h1 className="page-heading">Production Products</h1>
      <div className="grid grid-3">
        {productionProducts.length > 0 ? (
          productionProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="page-text">No products available in Production.</p>
        )}
      </div>
    </div>
  );
}
