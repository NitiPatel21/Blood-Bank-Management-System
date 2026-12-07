
import React from "react";
import {
  NavLink,
  Outlet,
  useNavigate
} from "react-router-dom";

import "./MainLayout.css";

function MainLayout() {
  const navigate = useNavigate();

  // LOGOUT FUNCTION
  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");

    alert("Logout Successfully!");
    navigate("/login");
  };

  return (
    <div className="app-layout">

      {/* FIXED SIDEBAR */}
      <aside className="app-sidebar">

        <h2>🩸 Blood Bank</h2>

        <nav>

          <NavLink to="/dashboard">
            <span>📊</span> Dashboard
          </NavLink>

          <NavLink to="/donors">
            <span>👥</span> Donors
          </NavLink>

          <NavLink to="/inventory">
            <span>🩸</span> Blood Inventory
          </NavLink>

          <NavLink to="/donations">
            <span>❤️</span> Donations
          </NavLink>

          <NavLink to="/requests">
            <span>📋</span> Blood Requests
          </NavLink>

        </nav>

        <button
          className="app-logout"
          onClick={handleLogout}
        >
          🚪 Logout
        </button>

      </aside>

      {/* PAGE CONTENT */}
      <main className="app-main">
        <Outlet />
      </main>

    </div>
  );
}

export default MainLayout;
