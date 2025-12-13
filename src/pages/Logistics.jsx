import React from "react";
import products from "../data/products.json";
import DataTable from "../components/DataTable";  
import "../App.css";

export default function Logistics() {
  const logisticsProducts = products.filter(
    (product) => product.department.toLowerCase() === "logistics"
  );

  return (
    <div className="page-container">
      <h1 className="page-heading">Logistics Products</h1>

      {logisticsProducts.length > 0 ? (
        <DataTable title="Logistics Inventory" data={logisticsProducts} />
      ) : (
        <p className="page-text">No products available in Logistics.</p>
      )}
    </div>
  );
}
