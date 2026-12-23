
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const API_URL = "https://blood-bank-backend-tp8x.onrender.com/api/";

function Dashboard() {
  const navigate = useNavigate();

  const isAdmin = localStorage.getItem("is_staff") === "true";

  const [donors, setDonors] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [donations, setDonations] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // LOGOUT FUNCTION
  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("is_staff");

    alert("Logout Successfully!");
    navigate("/login");
  };

  // HANDLE ARRAY OR PAGINATED RESPONSE
  const getArray = (data) => {
    if (Array.isArray(data)) return data;
    if (Array.isArray(data.results)) return data.results;
    return [];
  };

  // FETCH DASHBOARD DATA
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("access_token");

        if (!token) {
          navigate("/login");
          return;
        }

        const headers = {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        };

        // ADMIN FETCHES ALL DATA
        // USER FETCHES ONLY INVENTORY AND OWN REQUESTS
        const urls = isAdmin
          ? [
              "donors/",
              "inventory/",
              "donations/",
              "requests/",
            ]
          : [
              "inventory/",
              "requests/",
            ];

        const responses = await Promise.all(
          urls.map((url) =>
            fetch(`${API_URL}${url}`, { headers })
          )
        );

        if (responses.some((response) => !response.ok)) {
          throw new Error("Dashboard data loading failed");
        }

        const data = await Promise.all(
          responses.map((response) => response.json())
        );

        if (isAdmin) {
          setDonors(getArray(data[0]));
          setInventory(getArray(data[1]));
          setDonations(getArray(data[2]));
          setRequests(getArray(data[3]));
        } else {
          setInventory(getArray(data[0]));
          setRequests(getArray(data[1]));

          setDonors([]);
          setDonations([]);
        }

      } catch (error) {
        console.error("Dashboard Error:", error);
        setError("Unable to load dashboard data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate, isAdmin]);

  // TOTAL BLOOD UNITS
  const totalUnits = inventory.reduce(
    (total, item) => total + Number(item.units || 0),
    0
  );

  // REQUEST STATUS COUNT
  const approvedRequests = requests.filter(
    (item) => item.status?.toLowerCase() === "approved"
  ).length;

  const pendingRequests = requests.filter(
    (item) => item.status?.toLowerCase() === "pending"
  ).length;

  const rejectedRequests = requests.filter(
    (item) => item.status?.toLowerCase() === "rejected"
  ).length;

  // RECENT RECORDS
  const recentDonations = [...donations].slice(-5).reverse();
  const recentRequests = [...requests].slice(-5).reverse();

  if (loading) {
    return (
      <div className="main-content">
        <h2>Loading Dashboard...</h2>
      </div>
    );
  }

  return (
    <div className="dashboard">

      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* DASHBOARD HEADER */}
        <section className="dashboard-hero">

          <div className="dashboard-header">
            <h1>
              {isAdmin ? "Admin Dashboard" : "User Dashboard"}
            </h1>

            <p>Welcome to Blood Bank Management System</p>

            <h3 className="dashboard-welcome">
              Together We Can Save Lives ❤️
            </h3>
          </div>

          <div className="dashboard-side-image">
            <img
              src="https://images.pexels.com/photos/4531306/pexels-photo-4531306.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Blood Bank Medical Supplies"
            />

            <div className="dashboard-image-caption">
              <h2>Every Drop Counts!</h2>
              <p>Manage Blood. Save Lives.</p>
            </div>
          </div>

        </section>

        {/* ERROR MESSAGE */}
        {error && (
          <p className="login-error">
            {error}
          </p>
        )}

        {/* DASHBOARD SUMMARY CARDS */}
        <section className="dashboard-cards">

          {isAdmin && (
            <div className="dash-card">
              <span>👥</span>
              <h3>Total Donors</h3>
              <h2>{donors.length}</h2>
            </div>
          )}

          <div className="dash-card">
            <span>🩸</span>
            <h3>Available Blood Units</h3>
            <h2>{totalUnits}</h2>
          </div>

          {isAdmin && (
            <div className="dash-card">
              <span>❤️</span>
              <h3>Total Donations</h3>
              <h2>{donations.length}</h2>
            </div>
          )}

          <div className="dash-card">
            <span>📋</span>
            <h3>{isAdmin ? "Total Requests" : "My Requests"}</h3>
            <h2>{requests.length}</h2>
          </div>

          <div className="dash-card">
            <span>✅</span>
            <h3>Approved Requests</h3>
            <h2>{approvedRequests}</h2>
          </div>

          <div className="dash-card">
            <span>⏳</span>
            <h3>Pending Requests</h3>
            <h2>{pendingRequests}</h2>
          </div>

          <div className="dash-card">
            <span>❌</span>
            <h3>Rejected Requests</h3>
            <h2>{rejectedRequests}</h2>
          </div>

        </section>

        {/* BLOOD GROUP INVENTORY */}
        <section className="inventory-section">
          <h2>Blood Group Wise Inventory</h2>

          <div className="dashboard-cards">
            {inventory.length > 0 ? (
              inventory.map((item) => (
                <div className="dash-card" key={item.id}>
                  <span>🩸</span>
                  <h3>{item.blood_group}</h3>
                  <h2>{item.units} Units</h2>
                </div>
              ))
            ) : (
              <p>No Inventory Found</p>
            )}
          </div>
        </section>

        {/* RECENT DONATIONS - ADMIN ONLY */}
        {isAdmin && (
          <section className="recent-donations">
            <h2>Recent Donations</h2>

            <div className="donation-table">
              <table>
                <thead>
                  <tr>
                    <th>Donor ID</th>
                    <th>Blood Group</th>
                    <th>Units</th>
                    <th>Donation Date</th>
                  </tr>
                </thead>

                <tbody>
                  {recentDonations.length > 0 ? (
                    recentDonations.map((item) => (
                      <tr key={item.id}>
                        <td>{item.donor_id}</td>
                        <td>{item.blood_group}</td>
                        <td>{item.units}</td>
                        <td>{item.donation_date}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4">No Donations Found</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* RECENT BLOOD REQUESTS */}
        <section className="recent-requests">
          <h2>
            {isAdmin ? "Recent Blood Requests" : "My Recent Blood Requests"}
          </h2>

          <div className="donation-table">
            <table>
              <thead>
                <tr>
                  <th>Patient Name</th>
                  <th>Blood Group</th>
                  <th>Units</th>
                  <th>Hospital</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {recentRequests.length > 0 ? (
                  recentRequests.map((item) => (
                    <tr key={item.id}>
                      <td>{item.patient_name}</td>
                      <td>{item.blood_group}</td>
                      <td>{item.units_required}</td>
                      <td>{item.hospital_name}</td>
                      <td>
                        <span
                          className={`status-badge ${item.status?.toLowerCase()}`}
                        >
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5">No Requests Found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* BOTTOM WELCOME CARD */}
        <div className="welcome-card">
          <h2>Save Lives, Donate Blood ❤️</h2>
          <p>
            Your blood donation can give someone another
            chance at life.
          </p>
        </div>

      </main>
    </div>
  );
}

export default Dashboard;
