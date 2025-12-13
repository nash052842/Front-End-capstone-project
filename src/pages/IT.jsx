import React from "react";
import products from "../data/products.json";
import DataTable from "../components/DataTable";  
import "../App.css";

export default function Estate() {
  const estateProducts = products.filter(
    (product) => product.department.toLowerCase() === "estate"
  );

  return (
    <div className="page-container">
      <h1 className="page-heading">Estate Products</h1>

      {estateProducts.length > 0 ? (
        <DataTable title="Estate Inventory" data={estateProducts} />
      ) : (
        <p className="page-text">No products available in Estate.</p>
      )}
    </div>
  );
}
