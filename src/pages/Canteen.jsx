import React from "react";
import products from "../data/products.json";
import ProductCard from "../components/ProductCard";
import "../App.css"; // global CSS

export default function Canteen() {
  const canteenProducts = products.filter(
    (product) => product.department.toLowerCase() === "canteen"
  );

  return (
    <div className="page-container">
      <h1 className="page-heading">Canteen Products</h1>
      <div className="grid grid-3">
        {canteenProducts.length > 0 ? (
          canteenProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="page-text">No products available in Canteen.</p>
        )}
      </div>
    </div>
  );
}
