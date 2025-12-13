import React from "react";
import products from "../data/products.json";
import DataTable from "../components/DataTable";  
import "../App.css";

export default function Packhouse() {
  const packhouseProducts = products.filter(
    (product) => product.department.toLowerCase() === "packhouse"
  );

  return (
    <div className="page-container">
      <h1 className="page-heading">Packhouse Products</h1>

      {packhouseProducts.length > 0 ? (
        <DataTable title="Packhouse Inventory" data={packhouseProducts} />
      ) : (
        <p className="page-text">No products available in Packhouse.</p>
      )}
    </div>
  );
}
