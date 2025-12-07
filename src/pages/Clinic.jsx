import React from "react";
import products from "../data/products.json";
import ProductCard from "../components/ProductCard";
import "../App.css";

export default function Clinic() {
  const clinicProducts = products.filter(
    (product) => product.department.toLowerCase() === "clinic"
  );

  return (
    <div className="page-container">
      <h1 className="page-heading">Clinic Products</h1>
      <div className="grid grid-3">
        {clinicProducts.length > 0 ? (
          clinicProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="page-text">No products available in Clinic.</p>
        )}
      </div>
    </div>
  );
}
