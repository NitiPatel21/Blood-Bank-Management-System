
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
      <h1>🩸 Blood Inventory</h1>
      <p className="inventory-subtitle">
        Manage available blood units
      </p>

      <div className="inventory-grid">
        {inventory.map((item) => (
          <div className="inventory-card" key={item.id}>
            <div className="blood-icon">🩸</div>
            <h2>{item.blood_group}</h2>
            <p>Available Units</p>
            <h3>{item.units}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Inventory;
