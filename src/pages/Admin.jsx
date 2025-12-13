import React from "react";
import products from "../data/products.json";
import DataTable from "../components/DataTable.jsx";
import "../App.css";

export default function Admin() {
  const adminProducts = products.filter(
    (product) => product.department.toLowerCase() === "admin"
  );

  return (
    <div className="page-container">
      <h1 className="page-heading">Admin Products</h1>

      {adminProducts.length > 0 ? (
        <DataTable title="Admin Inventory" data={adminProducts} />
      ) : (
        <p className="page-text">No products available in Admin.</p>
      )}
    </div>
  );
}
