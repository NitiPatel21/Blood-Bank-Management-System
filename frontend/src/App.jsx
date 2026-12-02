import ForgotPassword from "./ForgotPassword";
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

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

// Login protection
function ProtectedRoute({ children }) {
  const token = localStorage.getItem("access_token");

  return token ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route
          path="/dashboard"
          element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
        />
        <Route
          path="/donors"
          element={<ProtectedRoute><Donors /></ProtectedRoute>}
        />
        <Route
          path="/inventory"
          element={<ProtectedRoute><Inventory /></ProtectedRoute>}
        />
        <Route
          path="/donations"
          element={<ProtectedRoute><Donation /></ProtectedRoute>}
        />
        <Route
          path="/requests"
          element={<ProtectedRoute><Request /></ProtectedRoute>}
        />
        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />
      </Routes>
   
    </BrowserRouter>
  );
}

export default App;
