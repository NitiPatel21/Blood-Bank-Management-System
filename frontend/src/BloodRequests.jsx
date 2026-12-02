
import React, { useEffect, useState } from "react";
import "./BloodRequests.css";

function BloodRequests() {
  const [requests, setRequests] = useState([]);
const [search, setSearch] = useState("");
const [filterGroup, setFilterGroup] = useState("All");
  const [form, setForm] = useState({
    patient_name: "",
    blood_group: "",
    units_required: "",
    hospital_name: "",
    contact_number: "",
    request_date: "",
  });

  const fetchRequests = () => {
    fetch("http://127.0.0.1:8000/api/requests/")
      .then((response) => response.json())
      .then((data) => setRequests(data))
      .catch((error) => console.log("Error:", error));
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

const updateStatus = (id, status) => {
  fetch("http://127.0.0.1:8000/api/requests/", {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id: id,
      status: status,
    }),
  })
    .then(async (response) => {
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      alert(data.message);
      fetchRequests();
    })
    .catch((error) => {
      alert(error.message);
    });
};

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("http://127.0.0.1:8000/api/requests/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...form,
        units_required: Number(form.units_required),
        status: "Pending",
      }),
    })
      .then(async (response) => {
        const data = await response.json();

        if (!response.ok) {
          throw new Error(JSON.stringify(data));
        }

        alert("Blood Request Added Successfully!");

        setForm({
          patient_name: "",
          blood_group: "",
          units_required: "",
          hospital_name: "",
          contact_number: "",
          request_date: "",
        });

        fetchRequests();
      })
      .catch((error) => {
        alert("Error: " + error.message);
      });
  };

  return (
    <div className="requests-page">
      <h1>Blood Requests</h1>
      <p>Manage patient blood requests</p>

      <form className="request-form" onSubmit={handleSubmit}>
        <h2>Add Blood Request</h2>

        <input
          type="text"
          name="patient_name"
          placeholder="Patient Name"
          value={form.patient_name}
          onChange={handleChange}
          required
        />

        <select
          name="blood_group"
          value={form.blood_group}
          onChange={handleChange}
          required
        >
          <option value="">Select Blood Group</option>
          {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map((group) => (
            <option key={group} value={group}>{group}</option>
          ))}
        </select>

        <input
          type="number"
          name="units_required"
          placeholder="Units Required"
          min="1"
          value={form.units_required}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="hospital_name"
          placeholder="Hospital Name"
          value={form.hospital_name}
          onChange={handleChange}
        />

        <input
          type="text"
          name="contact_number"
          placeholder="Contact Number"
          value={form.contact_number}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="request_date"
          value={form.request_date}
          onChange={handleChange}
          required
        />

        <button type="submit">Submit Request</button>
      </form>

<div className="request-filters">
  <input
    type="text"
    placeholder="Search Patient Name..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />

  <select
    value={filterGroup}
    onChange={(e) => setFilterGroup(e.target.value)}
  >
    <option value="All">All Blood Groups</option>
    <option value="A+">A+</option>
    <option value="A-">A-</option>
    <option value="B+">B+</option>
    <option value="B-">B-</option>
    <option value="O+">O+</option>
    <option value="O-">O-</option>
    <option value="AB+">AB+</option>
    <option value="AB-">AB-</option>
  </select>
</div>

      <div className="requests-table">
        <h2>All Blood Requests</h2>

        <table>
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
            </tr>
          </thead>


<tbody>
  {requests
    .filter((item) =>
      item.patient_name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((item) =>
      filterGroup === "All" || item.blood_group === filterGroup
    )
    .map((item) => (
      <tr key={item.id}>
        <td>{item.id}</td>
        <td>{item.patient_name}</td>
        <td>{item.blood_group}</td>
        <td>{item.units_required}</td>
        <td>{item.hospital_name}</td>
        <td>{item.contact_number}</td>
        <td>{item.request_date}</td>
        <td>
          {item.status}

          {item.status === "Pending" && (
            <>
              <button
                onClick={() => updateStatus(item.id, "Approved")}
              >
                Approve
              </button>

              <button
                onClick={() => updateStatus(item.id, "Rejected")}
              >
                Reject
              </button>
            </>
          )}
        </td>
      </tr>
    ))}
</tbody>

        </table>
      </div>
    </div>
  );
}

export default BloodRequests;
