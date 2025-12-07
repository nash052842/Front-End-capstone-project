import React from "react";
import products from "../data/products.json";
import ProductCard from "../components/ProductCard";
import "../App.css";

export default function RND() {
  const rndProducts = products.filter(
    (product) => product.department.toLowerCase() === "rnd"
  );

  return (
    <div className="page-container">
      <h1 className="page-heading">RND Products</h1>
      <div className="grid grid-3">
        {rndProducts.length > 0 ? (
          rndProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="page-text">No products available in RND.</p>
        )}
      </div>
    </div>
  );
}
