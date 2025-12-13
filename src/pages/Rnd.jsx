import React from "react";
import products from "../data/products.json";
import DataTable from "../components/DataTable";  
import "../App.css";

export default function RND() {
  const rndProducts = products.filter(
    (product) => product.department.toLowerCase() === "rnd"
  );

  return (
    <div className="page-container">
      <h1 className="page-heading">RND Products</h1>

      {rndProducts.length > 0 ? (
        <DataTable title="RND Inventory" data={rndProducts} />
      ) : (
        <p className="page-text">No products available in RND.</p>
      )}
    </div>
  );
}
