
import React, { useEffect, useState } from "react";
import "./Inventory.css";

function Inventory() {
  const [inventory, setInventory] = useState([]);

  useEffect(() => {
    const fetchInventory = async () => {
      try {
        const token = localStorage.getItem("access_token");

        const response = await fetch(
          "http://127.0.0.1:8000/api/inventory/",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Inventory data loading failed");
        }

        const data = await response.json();
        setInventory(Array.isArray(data) ? data : []);

      } catch (error) {
        console.log("Inventory Error:", error);
      }
    };

    fetchInventory();
  }, []);

  return (
    <div className="inventory-page">

      {/* INVENTORY HERO SECTION */}
      <section className="inventory-hero">

        <div className="inventory-hero-content">
          <h1>🩸 Blood Inventory</h1>

          <p className="inventory-subtitle">
            Manage available blood units
          </p>

          <h3>Every Blood Unit Can Save A Life ❤️</h3>

          <div className="inventory-info">
            <span>🩸 Safe Blood Storage</span>
            <span>❤️ Better Blood Management</span>
          </div>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="inventory-hero-image">
          <img
            src="https://images.pexels.com/photos/4531306/pexels-photo-4531306.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Blood Bags in Blood Bank"
            loading="eager"
          />

          <div className="inventory-image-caption">
            <h2>Blood Bank Storage</h2>
            <p>Every Unit Matters!</p>
          </div>
        </div>

      </section>

      {/* BLOOD GROUP INVENTORY CARDS */}
      <section className="inventory-section">
        <h2 className="inventory-section-title">
          Available Blood Groups
        </h2>

        <div className="inventory-grid">
          {inventory.length > 0 ? (
            inventory.map((item) => (
              <div className="inventory-card" key={item.id}>
                <div className="blood-icon">🩸</div>

                <h2>{item.blood_group}</h2>

                <p>Available Units</p>

                <h3>{item.units}</h3>
              </div>
            ))
          ) : (
            <p>No Inventory Data Found</p>
          )}
        </div>
      </section>

    </div>
  );
}

export default Inventory;
