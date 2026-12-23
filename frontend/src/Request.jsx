
import React, { useEffect, useState } from "react";
import "./Request.css";

const API_URL = "https://blood-bank-backend-tp8x.onrender.com/api/";

function Request() {
  const [requests, setRequests] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const isAdmin = localStorage.getItem("is_staff") === "true";

  const [formData, setFormData] = useState({
    patient_name: "",
    blood_group: "",
    units_required: "",
    hospital_name: "",
    contact_number: "",
    request_date: "",
  });

  const getHeaders = () => {
    const token = localStorage.getItem("access_token");

    return {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  };

  const getErrorMessage = (data) => {
    if (!data) return "Something went wrong.";
    if (data.error) return data.error;
    if (data.detail) return data.detail;

    return Object.entries(data)
      .map(([key, value]) =>
        `${key}: ${Array.isArray(value) ? value.join(", ") : value}`
      )
      .join("\n") || "Request failed.";
  };

  // FETCH REQUESTS
  const fetchRequests = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}requests/`, {
        method: "GET",
        headers: getHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(getErrorMessage(data));
      }

      const requestList = Array.isArray(data)
        ? data
        : Array.isArray(data.results)
        ? data.results
        : [];

      setRequests(requestList);
      return true;
    } catch (err) {
      console.error("Request Error:", err);
      setRequests([]);
      setError(err.message || "Unable to load requests.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  // SEARCH AND FILTER
  const filteredRequests = requests.filter((item) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      item.patient_name?.toLowerCase().includes(searchText) ||
      item.hospital_name?.toLowerCase().includes(searchText) ||
      item.blood_group?.toLowerCase().includes(searchText) ||
      String(item.contact_number || "").includes(search);

    const matchesStatus =
      statusFilter === "All" || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // RESET FORM
  const resetForm = () => {
    setFormData({
      patient_name: "",
      blood_group: "",
      units_required: "",
      hospital_name: "",
      contact_number: "",
      request_date: "",
    });
  };

  // ADD REQUEST
  const handleSubmit = async (e) => {
    e.preventDefault();

    const newRequest = {
      ...formData,
      units_required: Number(formData.units_required),
      status: "Pending",
    };

    try {
      const response = await fetch(`${API_URL}requests/`, {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify(newRequest),
      });

      const data = await response.json();

      if (response.ok) {
        await fetchRequests();
        resetForm();
        setShowForm(false);
        alert("Blood Request Added Successfully!");
      } else {
        alert(getErrorMessage(data));
      }
    } catch (err) {
      console.error("Add Request Error:", err);
      alert("Unable to add request. Please try again.");
    }
  };

  // APPROVE / REJECT REQUEST (ADMIN ONLY)
  const handleStatusChange = async (id, status) => {
    if (!isAdmin) {
      alert("Only Admin can update request status.");
      return;
    }

    if (!window.confirm(`Are you sure you want to ${status} this request?`)) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}requests/`, {
        method: "PATCH",
        headers: getHeaders(),
        body: JSON.stringify({ id, status }),
      });

      const data = await response.json();

      if (response.ok) {
        await fetchRequests();
        alert(`Request ${status} Successfully!`);
      } else {
        alert(getErrorMessage(data));
      }
    } catch (err) {
      console.error("Status Update Error:", err);
      alert("Unable to update request status.");
    }
  };

  // EDIT REQUEST
  const handleEdit = async (item) => {
    if (item.status !== "Pending") {
      alert("Only Pending requests can be edited.");
      return;
    }

    const patient_name = window.prompt("Patient Name:", item.patient_name);
    if (patient_name === null) return;

    const blood_group = window.prompt("Blood Group:", item.blood_group);
    if (blood_group === null) return;

    const units_required = window.prompt("Units:", item.units_required);
    if (units_required === null) return;

    const hospital_name = window.prompt("Hospital:", item.hospital_name);
    if (hospital_name === null) return;

    const contact_number = window.prompt("Contact:", item.contact_number);
    if (contact_number === null) return;

    const request_date = window.prompt(
      "Date (YYYY-MM-DD):",
      item.request_date
    );
    if (request_date === null) return;

    if (
      !Number.isInteger(Number(units_required)) ||
      Number(units_required) < 1
    ) {
      alert("Please enter valid units.");
      return;
    }

    const updatedData = {
      patient_name,
      blood_group,
      units_required: Number(units_required),
      hospital_name,
      contact_number,
      request_date,
      status: item.status,
    };

    try {
      const response = await fetch(`${API_URL}requests/${item.id}/`, {
        method: "PUT",
        headers: getHeaders(),
        body: JSON.stringify(updatedData),
      });

      const data = await response.json();

      if (response.ok) {
        await fetchRequests();
        alert("Request Updated Successfully!");
      } else {
        alert(getErrorMessage(data));
      }
    } catch (err) {
      console.error("Edit Request Error:", err);
      alert("Unable to update request.");
    }
  };

  // DELETE REQUEST
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this request?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}requests/${id}/`, {
        method: "DELETE",
        headers: getHeaders(),
      });

      if (response.ok) {
        await fetchRequests();
        alert("Request Deleted Successfully!");
      } else {
        const data = await response.json();
        alert(getErrorMessage(data));
      }
    } catch (err) {
      console.error("Delete Request Error:", err);
      alert("Unable to delete request.");
    }
  };

  // ROLE-BASED ACTION BUTTONS
  const renderActions = (item) => (
    <div className="request-actions">

      {item.status === "Pending" && (
        <button
          className="edit-btn"
          onClick={() => handleEdit(item)}
        >
          Edit
        </button>
      )}

      {(isAdmin || item.status === "Pending") && (
        <button
          className="delete-btn"
          onClick={() => handleDelete(item.id)}
        >
          Delete
        </button>
      )}

      {isAdmin && item.status === "Pending" && (
        <>
          <button
            className="approve-btn"
            onClick={() => handleStatusChange(item.id, "Approved")}
          >
            Approve
          </button>

          <button
            className="reject-btn"
            onClick={() => handleStatusChange(item.id, "Rejected")}
          >
            Reject
          </button>
        </>
      )}

    </div>
  );

  return (
    <div className="request-page">

      {/* HERO SECTION */}
      <section className="request-hero">
        <div className="request-hero-content">
          <h1>🩸 {isAdmin ? "All Blood Requests" : "My Blood Requests"}</h1>
          <p>
            {isAdmin
              ? "Manage all blood requests"
              : "Manage your blood requests"}
          </p>
          <h3>Every Request Deserves A Helping Hand ❤️</h3>
        </div>

        <div className="request-hero-image">
          <img
            src="https://images.pexels.com/photos/4531307/pexels-photo-4531307.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Blood Bags for Hospital Requests"
            loading="eager"
          />

          <div className="request-image-caption">
            <h2>Blood For Every Life</h2>
            <p>Help People In Their Time Of Need.</p>
          </div>
        </div>
      </section>

      {/* ADD REQUEST BUTTON */}
      <button
        className="edit-btn add-request-btn"
        onClick={() => setShowForm(!showForm)}
      >
        {showForm ? "Close Form" : "+ Add New Request"}
      </button>

      {/* ADD REQUEST FORM */}
      {showForm && (
        <form onSubmit={handleSubmit} className="request-form">
          <h2>Add New Blood Request</h2>

          <input
            type="text"
            name="patient_name"
            placeholder="Patient Name"
            value={formData.patient_name}
            onChange={handleChange}
            required
          />

          <select
            name="blood_group"
            value={formData.blood_group}
            onChange={handleChange}
            required
          >
            <option value="">Select Blood Group</option>
            {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
              (group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              )
            )}
          </select>

          <input
            type="number"
            name="units_required"
            placeholder="Required Units"
            min="1"
            value={formData.units_required}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="hospital_name"
            placeholder="Hospital Name"
            value={formData.hospital_name}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="contact_number"
            placeholder="Contact Number"
            value={formData.contact_number}
            onChange={handleChange}
            required
          />

          <input
            type="date"
            name="request_date"
            value={formData.request_date}
            onChange={handleChange}
            required
          />

          <button type="submit" className="edit-btn">
            Submit Request
          </button>
        </form>
      )}

      {/* SEARCH AND FILTER */}
      <div className="request-filters">
        <input
          type="text"
          placeholder="Search Patient, Hospital, Blood Group..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {/* LOADING AND ERROR */}
      {loading && (
        <p className="no-request-message">Loading Requests...</p>
      )}

      {!loading && error && (
        <p className="no-request-message">
          {error}
          <button className="edit-btn" onClick={fetchRequests}>
            Retry
          </button>
        </p>
      )}

      {/* DESKTOP TABLE */}
      {!loading && !error && (
        <div className="request-table-container desktop-requests">
          <table className="request-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Patient</th>
                <th>Blood Group</th>
                <th>Units</th>
                <th>Hospital</th>
                <th>Contact</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredRequests.length > 0 ? (
                filteredRequests.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.patient_name}</td>
                    <td>{item.blood_group}</td>
                    <td>{item.units_required}</td>
                    <td>{item.hospital_name}</td>
                    <td>{item.contact_number}</td>
                    <td>{item.request_date}</td>
                    <td>
                      <span
                        className={`status-badge ${item.status?.toLowerCase()}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td>{renderActions(item)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9">No Blood Requests Found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* MOBILE CARDS */}
      {!loading && !error && (
        <div className="mobile-requests">
          {filteredRequests.length > 0 ? (
            filteredRequests.map((item) => (
              <div className="request-mobile-card" key={item.id}>
                <div className="request-card-header">
                  <div>
                    <span className="request-id">
                      Request #{item.id}
                    </span>
                    <h3>{item.patient_name}</h3>
                  </div>

                  <span
                    className={`status-badge ${item.status?.toLowerCase()}`}
                  >
                    {item.status}
                  </span>
                </div>

                <div className="request-card-details">
                  <p>
                    <strong>Blood Group:</strong>{" "}
                    <span className="request-blood-group">
                      {item.blood_group}
                    </span>
                  </p>

                  <p>
                    <strong>Units Required:</strong> {item.units_required}
                  </p>

                  <p>
                    <strong>Hospital:</strong> {item.hospital_name}
                  </p>

                  <p>
                    <strong>Contact:</strong> {item.contact_number}
                  </p>

                  <p>
                    <strong>Request Date:</strong> {item.request_date}
                  </p>
                </div>

                {renderActions(item)}
              </div>
            ))
          ) : (
            <p className="no-request-message">
              No Blood Requests Found
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default Request;
