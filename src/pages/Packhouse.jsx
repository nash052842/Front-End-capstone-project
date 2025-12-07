import React from "react";
import products from "../data/products.json";
import ProductCard from "../components/ProductCard";
import "../App.css";

export default function Packhouse() {
  const packhouseProducts = products.filter(
    (product) => product.department.toLowerCase() === "packhouse"
  );

  return (
    <div className="page-container">
      <h1 className="page-heading">Packhouse Products</h1>
      <div className="grid grid-3">
        {packhouseProducts.length > 0 ? (
          packhouseProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="page-text">No products available in Packhouse.</p>
        )}
      </div>
    </div>
  );
}
