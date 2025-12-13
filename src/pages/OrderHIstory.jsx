import React from "react";
import DataTable from "../components/DataTable";
import "../App.css";

// Example past orders data
const orders = [
  {
    id: 1,
    OrderID: "ORD001",
    Department: "Logistics",
    Product: "Forklift",
    Quantity: 1,
    Date: "2025-12-01"
  },
  {
    id: 2,
    OrderID: "ORD002",
    Department: "Canteen",
    Product: "Rice",
    Quantity: 50,
    Date: "2025-12-03"
  },
  {
    id: 3,
    OrderID: "ORD003",
    Department: "Admin",
    Product: "Office Chair",
    Quantity: 10,
    Date: "2025-12-04"
  }
];

export default function OrderHistory() {
  return (
    <div className="page-container">
      <h1 className="page-heading">Order History</h1>
      {orders.length > 0 ? (
        <DataTable title="Past Orders" data={orders} />
      ) : (
        <p className="page-text">No past orders available.</p>
      )}
    </div>
  );
}
