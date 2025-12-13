import React from "react";
import products from "../data/products.json";
import DataTable from "../components/DataTable";  
import "../App.css";

export default function Production() {
  const productionProducts = products.filter(
    (product) => product.department.toLowerCase() === "production"
  );

  return (
    <div className="page-container">
      <h1 className="page-heading">Production Products</h1>

      {productionProducts.length > 0 ? (
        <DataTable title="Production Inventory" data={productionProducts} />
      ) : (
        <p className="page-text">No products available in Production.</p>
      )}
    </div>
  );
}
