import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../TableDashboard.css";

function TableDashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const [tables, setTables] = useState([]);

  const fetchTables = () => {
    fetch("http://localhost:8000/api/tables/")
      .then((res) => res.json())
      .then((data) => setTables(data))
      .catch((err) => console.error(err));
  };

  // Auto refresh
  useEffect(() => {
    fetchTables();
    const interval = setInterval(fetchTables, 3000);
    return () => clearInterval(interval);
  }, []);

  // Refresh after billing
  useEffect(() => {
    if (location.state?.refresh) {
      fetchTables();
    }
  }, [location.state]);

  const handleClick = (table) => {
    navigate(`/order/${table.id}`);
  };

  const getStatusClass = (status) => {
    if (status === "Available") return "available";
    if (status === "Occupied") return "occupied";
    return "reserved";
  };

  return (
    <div className="dashboard-bg">
      <div className="overlay"></div>

      <div className="glass-box container">
        <h2 className="title">🍽️ Table Dashboard</h2>

        <div className="row">
          {tables.map((table) => (
            <div className="col-md-3 mb-4" key={table.id}>
              <div
                className={`table-card ${getStatusClass(table.status)}`}
                onClick={() => handleClick(table)}
              >
                <h4>Table {table.number}</h4>
                <p className="status">{table.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TableDashboard;