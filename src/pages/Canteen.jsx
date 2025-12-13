import React from "react";
import products from "../data/products.json";
import DataTable from "../components/DataTable.jsx";
import "../App.css";

export default function Canteen() {
  const canteenProducts = products.filter(
    (product) => product.department.toLowerCase() === "canteen"
  );

  return (
    <div className="page-container">
      <h1 className="page-heading">Canteen Products</h1>

      {canteenProducts.length > 0 ? (
        <DataTable title="Canteen Inventory" data={canteenProducts} />
      ) : (
        <p className="page-text">No products available in Canteen.</p>
      )}
    </div>
  );
}
