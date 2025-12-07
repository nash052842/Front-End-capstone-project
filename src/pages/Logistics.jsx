import React from "react";
import products from "../data/products.json";
import ProductCard from "../components/ProductCard";
import "../App.css";

export default function Logistics() {
  const logisticsProducts = products.filter(
    (product) => product.department.toLowerCase() === "logistics"
  );

  return (
    <div className="page-container">
      <h1 className="page-heading">Logistics Products</h1>
      <div className="grid grid-3">
        {logisticsProducts.length > 0 ? (
          logisticsProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="page-text">No products available in Logistics.</p>
        )}
      </div>
    </div>
  );
}
