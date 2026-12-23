
import React, { useEffect, useState } from "react";
import "./Donation.css";

function Donation() {
  const [donations, setDonations] = useState([]);
  const [donors, setDonors] = useState([]);
  const [search, setSearch] = useState("");
  const [filterGroup, setFilterGroup] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [loadingDonors, setLoadingDonors] = useState(false);

  const API_URL =
    "https://blood-bank-backend-tp8x.onrender.com/api/";

  const [formData, setFormData] = useState({
    donor_id: "",
    blood_group: "",
    units: "",
    donation_date: "",
  });

  // GET TOKEN
  const getHeaders = () => {
    const token = localStorage.getItem("access_token");

    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
  };

  // FETCH DONATIONS
  const fetchDonations = async () => {
    try {
      const response = await fetch(
        `${API_URL}donations/`,
        {
          headers: getHeaders(),
        }
      );

      if (!response.ok) {
        throw new Error("Donation loading failed");
      }

      const data = await response.json();

      setDonations(
        Array.isArray(data)
          ? data
          : Array.isArray(data.results)
          ? data.results
          : []
      );
    } catch (error) {
      console.log("Donation Error:", error);
    }
  };

  // FETCH DONORS
  const fetchDonors = async () => {
    try {
      setLoadingDonors(true);

      const response = await fetch(
        `${API_URL}donors/`,
        {
          headers: getHeaders(),
        }
      );

      if (!response.ok) {
        throw new Error("Donor loading failed");
      }

      const data = await response.json();

      const donorList = Array.isArray(data)
        ? data
        : Array.isArray(data.results)
        ? data.results
        : [];

      setDonors(donorList);

      console.log("Donors Loaded:", donorList);
    } catch (error) {
      console.log("Donor Error:", error);
      setDonors([]);
    } finally {
      setLoadingDonors(false);
    }
  };

  // LOAD DATA
  useEffect(() => {
    fetchDonations();
    fetchDonors();
  }, []);

  // FORM INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // RESET FORM
  const resetForm = () => {
    setFormData({
      donor_id: "",
      blood_group: "",
      units: "",
      donation_date: "",
    });

    setEditId(null);
    setShowForm(false);
  };

  // OPEN ADD DONATION FORM
  const openDonationForm = () => {
    setShowForm(true);
    fetchDonors();
  };

  // ADD AND UPDATE DONATION
  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("access_token");

    if (!token) {
      alert("Please Login Again!");
      return;
    }

    const url = editId
      ? `${API_URL}donations/${editId}/`
      : `${API_URL}donations/`;

    try {
      const response = await fetch(url, {
        method: editId ? "PUT" : "POST",
        headers: getHeaders(),
        body: JSON.stringify({
          ...formData,
          donor_id: Number(formData.donor_id),
          units: Number(formData.units),
        }),
      });

      const data =
        response.status === 204
          ? {}
          : await response.json();

      if (!response.ok) {
        alert("Error: " + JSON.stringify(data));
        return;
      }

      alert(
        editId
          ? "Donation Updated Successfully!"
          : "Donation Added Successfully!"
      );

      resetForm();
      fetchDonations();
    } catch (error) {
      alert("Server Connection Failed!");
      console.log(error);
    }
  };

  // EDIT DONATION
  const handleEdit = (donation) => {
    setFormData({
      donor_id: String(
        donation.donor_id?.id ?? donation.donor_id ?? ""
      ),
      blood_group: donation.blood_group || "",
      units: donation.units || "",
      donation_date: donation.donation_date || "",
    });

    setEditId(donation.id);
    setShowForm(true);
    fetchDonors();

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // DELETE DONATION
  const handleDelete = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this donation?"
      )
    ) {
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}donations/${id}/`,
        {
          method: "DELETE",
          headers: getHeaders(),
        }
      );

      const data =
        response.status === 204
          ? {}
          : await response.json();

      if (!response.ok) {
        alert("Error: " + JSON.stringify(data));
        return;
      }

      alert("Donation Deleted Successfully!");
      fetchDonations();
    } catch (error) {
      alert("Server Connection Failed!");
      console.log(error);
    }
  };

  // SEARCH AND FILTER
  const filteredDonations = donations.filter((donation) => {
    const donorId =
      typeof donation.donor_id === "object"
        ? donation.donor_id?.id
        : donation.donor_id;

    const matchesSearch = String(donorId ?? "")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesGroup =
      filterGroup === "All" ||
      donation.blood_group === filterGroup;

    return matchesSearch && matchesGroup;
  });

  // DONOR DISPLAY NAME
  const getDonorName = (donor) => {
    return (
      donor.name ||
      donor.full_name ||
      donor.username ||
      `Donor #${donor.id}`
    );
  };

  return (
    <div className="donation-page">

      {/* DONATION HERO */}
      <section className="donation-hero">

        <div className="donation-header">
          <h1>🩸 Blood Donations</h1>

          <p className="donation-subtitle">
            Manage all blood donation records
          </p>

          <h3 className="donation-welcome">
            Your Donation Can Save A Life ❤️
          </h3>
        </div>

        <div className="donation-hero-image">
          <img
            src="https://images.pexels.com/photos/4680222/pexels-photo-4680222.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Blood donation collection process"
            loading="eager"
          />

          <div className="donation-image-caption">
            <h2>Give Blood, Give Life!</h2>
            <p>Every Blood Donation Matters.</p>
          </div>
        </div>

      </section>

      {/* ADD DONATION BUTTON */}
      <button
        className="add-donation-btn"
        onClick={openDonationForm}
      >
        + Add New Donation
      </button>

      {/* DONATION FORM */}
      {showForm && (
        <div className="donation-form-container">

          <h2>
            {editId ? "Edit Donation" : "Add New Donation"}
          </h2>

          <form onSubmit={handleSubmit}>

            {/* DONOR DROPDOWN */}
            <select
              name="donor_id"
              value={formData.donor_id}
              onChange={handleChange}
              required
            >
              <option value="">
                {loadingDonors
                  ? "Loading Donors..."
                  : donors.length === 0
                  ? "No Donors Available"
                  : "Select Donor"}
              </option>

              {donors.map((donor) => (
                <option key={donor.id} value={donor.id}>
                  {getDonorName(donor)}
                </option>
              ))}
            </select>

            {/* BLOOD GROUP */}
            <select
              name="blood_group"
              value={formData.blood_group}
              onChange={handleChange}
              required
            >
              <option value="">Select Blood Group</option>

              {[
                "A+", "A-", "B+", "B-",
                "O+", "O-", "AB+", "AB-"
              ].map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </select>

            {/* UNITS */}
            <input
              type="number"
              name="units"
              placeholder="Units"
              min="1"
              value={formData.units}
              onChange={handleChange}
              required
            />

            {/* DONATION DATE */}
            <input
              type="date"
              name="donation_date"
              value={formData.donation_date}
              onChange={handleChange}
              required
            />

            <button type="submit">
              {editId ? "Update Donation" : "Save Donation"}
            </button>

            <button type="button" onClick={resetForm}>
              Cancel
            </button>

          </form>
        </div>
      )}

      {/* SEARCH AND FILTER */}
      <div className="donation-filters">

        <input
          type="text"
          placeholder="Search Donor ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filterGroup}
          onChange={(e) => setFilterGroup(e.target.value)}
        >
          <option value="All">All Blood Groups</option>

          {[
            "A+", "A-", "B+", "B-",
            "O+", "O-", "AB+", "AB-"
          ].map((group) => (
            <option key={group} value={group}>
              {group}
            </option>
          ))}
        </select>

      </div>

      {/* DESKTOP DONATION TABLE */}
      <div className="donation-table-container desktop-donations">

        <table className="donation-table">

          <thead>
            <tr>
              <th>ID</th>
              <th>Donor ID</th>
              <th>Blood Group</th>
              <th>Units</th>
              <th>Donation Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {filteredDonations.length > 0 ? (
              filteredDonations.map((donation) => (
                <tr key={donation.id}>

                  <td>{donation.id}</td>

                  <td>
                    {typeof donation.donor_id === "object"
                      ? getDonorName(donation.donor_id)
                      : donation.donor_id}
                  </td>

                  <td className="donation-blood-group">
                    {donation.blood_group}
                  </td>

                  <td>{donation.units}</td>

                  <td>{donation.donation_date}</td>

                  <td>
                    <div className="donation-actions">

                      <button
                        className="donation-edit-btn"
                        onClick={() => handleEdit(donation)}
                      >
                        Edit
                      </button>

                      <button
                        className="donation-delete-btn"
                        onClick={() => handleDelete(donation.id)}
                      >
                        Delete
                      </button>

                    </div>
                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">No Donations Found</td>
              </tr>
            )}

          </tbody>
        </table>
      </div>

      {/* MOBILE DONATION CARDS */}
      <div className="mobile-donations">

        {filteredDonations.length > 0 ? (
          filteredDonations.map((donation) => (
            <div
              className="donation-mobile-card"
              key={donation.id}
            >

              <div className="donation-card-header">
                <h3>Donation #{donation.id}</h3>

                <span className="donation-blood-badge">
                  {donation.blood_group}
                </span>
              </div>

              <div className="donation-card-details">

                <p>
                  <strong>Donor ID:</strong>{" "}
                  {typeof donation.donor_id === "object"
                    ? getDonorName(donation.donor_id)
                    : donation.donor_id}
                </p>

                <p>
                  <strong>Blood Group:</strong>{" "}
                  {donation.blood_group}
                </p>

                <p>
                  <strong>Units:</strong> {donation.units}
                </p>

                <p>
                  <strong>Donation Date:</strong>{" "}
                  {donation.donation_date}
                </p>

              </div>

              <div className="donation-card-actions">

                <button
                  className="donation-edit-btn"
                  onClick={() => handleEdit(donation)}
                >
                  Edit
                </button>

                <button
                  className="donation-delete-btn"
                  onClick={() => handleDelete(donation.id)}
                >
                  Delete
                </button>

              </div>

            </div>
          ))
        ) : (
          <p className="no-donations">
            No Donations Found
          </p>
        )}

      </div>

    </div>
  );
}

export default Donation;
