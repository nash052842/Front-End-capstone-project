import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css"; // import CSS file

export default function Navbar() {
  const location = useLocation();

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
