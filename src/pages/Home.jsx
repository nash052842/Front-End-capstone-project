import React from "react";
import "./Home.css";
import { Link } from "react-router-dom";
import maxresdefault from "../assets/maxresdefault.jpg";

export default function Home() {
  return (
    <div className="home-container">
      <h1 className="home-heading">Welcome to the Dashboard</h1>
      <img src={maxresdefault} alt="Dashboard" className="home-image" />
      <p className="home-text">
        login to access each department.
      </p>
      <div className="home-actions">
        <Link to="/login" className="home-btn">
          Go to Login
        </Link>
      </div>
    </div>
  );
}
