
import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [donors, setDonors] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [donations, setDonations] = useState([]);
  const [requests, setRequests] = useState([]);

  // LOGOUT FUNCTION
  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");

    alert("Logout Successfully!");
    navigate("/login");
  };

  // FETCH DASHBOARD DATA
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("access_token");

        const headers = {
          Authorization: `Bearer ${token}`,
        };

        const [
          donorRes,
          inventoryRes,
          donationRes,
          requestRes,
        ] = await Promise.all([
          fetch("http://127.0.0.1:8000/api/donors/", { headers }),
          fetch("http://127.0.0.1:8000/api/inventory/", { headers }),
          fetch("http://127.0.0.1:8000/api/donations/", { headers }),
          fetch("http://127.0.0.1:8000/api/requests/", { headers }),
        ]);

        if (
          !donorRes.ok ||
          !inventoryRes.ok ||
          !donationRes.ok ||
          !requestRes.ok
        ) {
          throw new Error("API data loading failed");
        }

        const donorData = await donorRes.json();
        const inventoryData = await inventoryRes.json();
        const donationData = await donationRes.json();
        const requestData = await requestRes.json();

        setDonors(donorData);
        setInventory(inventoryData);
        setDonations(donationData);
        setRequests(requestData);

      } catch (error) {
        console.log("Dashboard Error:", error);
      }
    };

    fetchData();
  }, []);

  // TOTAL BLOOD UNITS
  const totalUnits = inventory.reduce(
    (total, item) => total + Number(item.units || 0),
    0
  );

  // REQUEST STATUS COUNT
  const approvedRequests = requests.filter(
    (item) => item.status === "Approved"
  ).length;

  const pendingRequests = requests.filter(
    (item) => item.status === "Pending"
  ).length;

  const rejectedRequests = requests.filter(
    (item) => item.status === "Rejected"
  ).length;

  // RECENT RECORDS
  const recentDonations = [...donations].slice(-5).reverse();
  const recentRequests = [...requests].slice(-5).reverse();

  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2>🩸 Blood Bank</h2>

        <nav>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/donors">Donors</Link>
          <Link to="/inventory">Blood Inventory</Link>
          <Link to="/donations">Donations</Link>
          <Link to="/requests">Blood Requests</Link>

          <button
            type="button"
            onClick={handleLogout}
            className="logout-btn"
          >
            Logout
          </button>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* DASHBOARD HEADER + RIGHT IMAGE */}
        <section className="dashboard-hero">

          <div className="dashboard-header">
            <h1>Dashboard Overview</h1>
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

        {/* DASHBOARD SUMMARY CARDS */}
        <section className="dashboard-cards">

          <div className="dash-card">
            <span>👥</span>
            <h3>Total Donors</h3>
            <h2>{donors.length}</h2>
          </div>

          <div className="dash-card">
            <span>🩸</span>
            <h3>Available Blood Units</h3>
            <h2>{totalUnits}</h2>
          </div>

          <div className="dash-card">
            <span>❤️</span>
            <h3>Total Donations</h3>
            <h2>{donations.length}</h2>
          </div>

          <div className="dash-card">
            <span>📋</span>
            <h3>Total Requests</h3>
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
            {inventory.map((item) => (
              <div className="dash-card" key={item.id}>
                <span>🩸</span>
                <h3>{item.blood_group}</h3>
                <h2>{item.units} Units</h2>
              </div>
            ))}
          </div>
        </section>

        {/* RECENT DONATIONS */}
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

        {/* RECENT BLOOD REQUESTS */}
        <section className="recent-requests">
          <h2>Recent Blood Requests</h2>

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
