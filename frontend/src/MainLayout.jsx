
import React from "react";
import {
  NavLink,
  Outlet,
  useNavigate
} from "react-router-dom";

import "./MainLayout.css";

function MainLayout() {
  const navigate = useNavigate();

  const isAdmin = localStorage.getItem("is_staff") === "true";

  const dashboardPath = isAdmin
    ? "/admin-dashboard"
    : "/user-dashboard";

  // LOGOUT FUNCTION
  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("is_staff");

    alert("Logout Successfully!");
    navigate("/login");
  };

  return (
    <div className="app-layout">

      {/* SIDEBAR */}
      <aside className="app-sidebar">

        <h2>🩸 Blood Bank</h2>

        <nav>

          <NavLink to={dashboardPath} end>
            <span>📊</span> Dashboard
          </NavLink>

          {isAdmin && (
            <NavLink to="/admin-dashboard/donors">
              <span>👥</span> Donors
            </NavLink>
          )}

          <NavLink to={`${dashboardPath}/inventory`}>
            <span>🩸</span> Blood Inventory
          </NavLink>

          {isAdmin && (
            <NavLink to="/admin-dashboard/donations">
              <span>❤️</span> Donations
            </NavLink>
          )}

          <NavLink to={`${dashboardPath}/requests`}>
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
