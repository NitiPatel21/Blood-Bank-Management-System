
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import ForgotPassword from "./ForgotPassword";
import MainLayout from "./MainLayout";

import Request from "./Request";
import Home from "./Home";
import Login from "./Login";
import Register from "./Register";
import About from "./About";
import Contact from "./Contact";
import Dashboard from "./Dashboard";
import Donors from "./Donors";
import Inventory from "./Inventory";
import Donation from "./Donation";

// LOGIN PROTECTION
function ProtectedRoute({ children }) {
  const token = localStorage.getItem("access_token");

  return token ? children : <Navigate to="/login" />;
}

// ADMIN PROTECTION
function AdminRoute({ children }) {
  const token = localStorage.getItem("access_token");
  const isAdmin = localStorage.getItem("is_staff") === "true";

  if (!token) {
    return <Navigate to="/login" />;
  }

  return isAdmin ? children : <Navigate to="/user-dashboard" />;
}

// USER PROTECTION
function UserRoute({ children }) {
  const token = localStorage.getItem("access_token");
  const isAdmin = localStorage.getItem("is_staff") === "true";

  if (!token) {
    return <Navigate to="/login" />;
  }

  return !isAdmin ? children : <Navigate to="/admin-dashboard" />;
}

function App() {
  return (
    <BrowserRouter basename="/Blood-Bank-Management-System">
      <Routes>

        {/* PUBLIC PAGES */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        {/* ADMIN DASHBOARD */}
        <Route
          path="/admin-dashboard"
          element={
            <AdminRoute>
              <MainLayout />
            </AdminRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="donors" element={<Donors />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="donations" element={<Donation />} />
          <Route path="requests" element={<Request />} />
        </Route>

        {/* USER DASHBOARD */}
        <Route
          path="/user-dashboard"
          element={
            <UserRoute>
              <MainLayout />
            </UserRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="requests" element={<Request />} />
        </Route>

        {/* OLD DASHBOARD REDIRECT */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Navigate
                to={
                  localStorage.getItem("is_staff") === "true"
                    ? "/admin-dashboard"
                    : "/user-dashboard"
                }
              />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
