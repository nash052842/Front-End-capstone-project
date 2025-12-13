import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Logistics from "./pages/Logistics.jsx";
import Packhouse from "./pages/Packhouse.jsx";
import Canteen from "./pages/Canteen.jsx";
import Clinic from "./pages/Clinic.jsx";
import Quality from "./pages/Quality.jsx";
import Production from "./pages/Production.jsx";
import Admin from "./pages/Admin.jsx";
import IT from "./pages/IT.jsx";
import Estate from "./pages/Estate.jsx";
import RND from "./pages/Rnd.jsx";
import OrderHistory from "./pages/OrderHistory.jsx";
import Products from "./components/Products.jsx";
import Login from "./components/Login.jsx";
import Signup from "./components/signup.jsx";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Persist login state
  useEffect(() => {
    const savedLogin = localStorage.getItem("isLoggedIn");
    if (savedLogin === "true") setIsLoggedIn(true);
  }, []);

  return (
    <>
      {/* Navbar visible only when logged in */}
      <Navbar isLoggedIn={isLoggedIn} />

      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected pages */}
        <Route
          path="/logistics"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Logistics />
            </ProtectedRoute>
          }
        />
        <Route
          path="/packhouse"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Packhouse />
            </ProtectedRoute>
          }
        />
        <Route
          path="/canteen"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Canteen />
            </ProtectedRoute>
          }
        />
        <Route
          path="/clinic"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Clinic />
            </ProtectedRoute>
          }
        />
        <Route
          path="/quality"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Quality />
            </ProtectedRoute>
          }
        />
        <Route
          path="/production"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Production />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Admin />
            </ProtectedRoute>
          }
        />
        <Route
          path="/it"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <IT />
            </ProtectedRoute>
          }
        />
        <Route
          path="/estate"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Estate />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rnd"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <RND />
            </ProtectedRoute>
          }
        />
        <Route
          path="/order-history"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <OrderHistory />
            </ProtectedRoute>
          }
        />
        <Route
          path="/products"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Products />
            </ProtectedRoute>
          }
        />

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
