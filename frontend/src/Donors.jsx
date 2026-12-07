
import React, { useEffect, useState } from "react";
import "./Donors.css";

function Donors() {
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const emptyForm = {
    name: "",
    age: "",
    gender: "",
    blood_group: "",
    phone: "",
    email: "",
    address: "",
  };

  const [formData, setFormData] = useState(emptyForm);

  // GET DONORS
  const fetchDonors = () => {
    const token = localStorage.getItem("access_token");

    fetch("http://127.0.0.1:8000/api/donors/", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Donors loading failed");
        }
        return res.json();
      })
      .then((data) => {
        setDonors(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((error) => {
        console.log("Donors Error:", error);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchDonors();
  }, []);

  // FORM INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ADD AND UPDATE DONOR
  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("access_token");

    const url = editId
      ? `http://127.0.0.1:8000/api/donors/${editId}/`
      : "http://127.0.0.1:8000/api/donors/";

    try {
      const response = await fetch(url, {
        method: editId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          age: Number(formData.age),
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert(
          editId
            ? "Donor Updated Successfully!"
            : "Donor Added Successfully!"
        );

        setFormData(emptyForm);
        setEditId(null);
        setShowForm(false);
        fetchDonors();
      } else {
        alert("Error: " + JSON.stringify(data));
      }
    } catch (error) {
      alert("Server Connection Failed!");
      console.log(error);
    }
  };

  // EDIT DONOR
  const handleEdit = (donor) => {
    setFormData({
      name: donor.name || "",
      age: donor.age || "",
      gender: donor.gender || "",
      blood_group: donor.blood_group || "",
      phone: donor.phone || "",
      email: donor.email || "",
      address: donor.address || "",
    });

    setEditId(donor.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // DELETE / DEACTIVATE DONOR
  const handleDelete = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to deactivate this donor?"
      )
    ) {
      return;
    }

    try {
      const token = localStorage.getItem("access_token");

      const response = await fetch(
        `http://127.0.0.1:8000/api/donors/${id}/`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = response.status === 204
        ? {}
        : await response.json();

      if (response.ok) {
        alert("Donor Deactivated Successfully!");
        fetchDonors();
      } else {
        alert(data.error || "Delete Failed");
      }
    } catch (error) {
      alert("Server Connection Failed!");
      console.log(error);
    }
  };

  // CANCEL FORM
  const handleCancel = () => {
    setFormData(emptyForm);
    setEditId(null);
    setShowForm(false);
  };

  return (
    <div className="donors-page">

      {/* DONORS HEADER WITH RIGHT SIDE IMAGE */}
      <section className="donors-hero">

        <div className="donors-header">
          <h1>🩸 Blood Donors</h1>
          <p>All registered blood donors</p>
          <h3>Every Donor Is A Life Saver ❤️</h3>
        </div>

        <div className="donors-hero-image">
          <img
            src="https://images.pexels.com/photos/12193090/pexels-photo-12193090.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Person donating blood in a medical center"
          />

          <div className="donors-image-caption">
            <h2>Be A Hero</h2>
            <p>Donate Blood. Save Lives.</p>
          </div>
        </div>

      </section>

      {/* ADD DONOR BUTTON */}
      <button
        className="add-donor-btn"
        onClick={() => {
          handleCancel();
          setShowForm(true);
        }}
      >
        + Add New Donor
      </button>

      {/* ADD / EDIT DONOR FORM */}
      {showForm && (
        <div className="donor-form-container">
          <h2>{editId ? "Edit Donor" : "Add New Donor"}</h2>

          <form onSubmit={handleSubmit}>
            <input
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              name="age"
              type="number"
              placeholder="Age"
              value={formData.age}
              onChange={handleChange}
              required
            />

            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>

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
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <input
              name="email"
              type="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <textarea
              name="address"
              placeholder="Address"
              value={formData.address}
              onChange={handleChange}
              required
            />

            <button type="submit">
              {editId ? "Update Donor" : "Save Donor"}
            </button>

            <button type="button" onClick={handleCancel}>
              Cancel
            </button>
          </form>
        </div>
      )}

      {/* DONOR DATA */}
      {loading ? (
        <p>Loading donors...</p>
      ) : (
        <>
          {/* DESKTOP TABLE */}
          <div className="donors-table-container desktop-donors">
            <table className="donors-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Gender</th>
                  <th>Blood Group</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>Address</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {donors.length > 0 ? (
                  donors.map((donor) => (
                    <tr key={donor.id}>
                      <td>{donor.id}</td>
                      <td>{donor.name}</td>
                      <td>{donor.age}</td>
                      <td>{donor.gender}</td>
                      <td className="blood-group">
                        {donor.blood_group}
                      </td>
                      <td>{donor.phone}</td>
                      <td>{donor.email}</td>
                      <td>{donor.address}</td>
                      <td>
                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(donor)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(donor.id)}
                        >
                          Deactivate
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="9">No Donors Found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* MOBILE DONOR CARDS */}
          <div className="mobile-donors">
            {donors.length > 0 ? (
              donors.map((donor) => (
                <div className="donor-mobile-card" key={donor.id}>

                  <div className="donor-card-header">
                    <h3>{donor.name}</h3>
                    <span className="blood-group-badge">
                      {donor.blood_group}
                    </span>
                  </div>

                  <div className="donor-card-details">
                    <p><strong>ID:</strong> {donor.id}</p>
                    <p><strong>Age:</strong> {donor.age}</p>
                    <p><strong>Gender:</strong> {donor.gender}</p>
                    <p><strong>Phone:</strong> {donor.phone}</p>
                    <p><strong>Email:</strong> {donor.email}</p>
                    <p><strong>Address:</strong> {donor.address}</p>
                  </div>

                  <div className="donor-card-actions">
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(donor)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(donor.id)}
                    >
                      Deactivate
                    </button>
                  </div>

                </div>
              ))
            ) : (
              <p>No Donors Found</p>
            )}
          </div>
        </>
      )}

    </div>
  );
}

export default Donors;
