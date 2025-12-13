import React from "react";
import products from "../data/products.json";
import DataTable from "../components/DataTable";  
import "../App.css";

export default function Quality() {
  const qualityProducts = products.filter(
    (product) => product.department.toLowerCase() === "quality"
  );

  return (
    <div className="page-container">
      <h1 className="page-heading">Quality Products</h1>

      {qualityProducts.length > 0 ? (
        <DataTable title="Quality Inventory" data={qualityProducts} />
      ) : (
        <p className="page-text">No products available in Quality.</p>
      )}
    </div>
  );
}
