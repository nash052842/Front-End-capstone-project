import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

export default function Navbar({ isLoggedIn }) {
  const location = useLocation();

  // Only show buttons if user is logged in
  if (!isLoggedIn) return null;

  const buttons = [
    { name: "Admin", path: "/admin" },
    { name: "IT", path: "/it" },
    { name: "Quality", path: "/quality" },
    { name: "Packhouse", path: "/packhouse" },
    { name: "Production", path: "/production" },
    { name: "Clinic", path: "/clinic" },
    { name: "Canteen", path: "/canteen" },
    { name: "Estate", path: "/estate" },
    { name: "RND", path: "/rnd" },
    { name: "Logistics", path: "/logistics" },
    { name: "Order History", path: "/order-history" },
    { name: "Products", path: "/products" },
  ];

  return (
    <nav className="navbar">
      {buttons.map((btn) => (
        <Link
          key={btn.name}
          to={btn.path}
          className={`nav-button ${
            location.pathname === btn.path ? "active" : ""
          }`}
        >
          {btn.name}
        </Link>
      ))}
    </nav>
  );
}
