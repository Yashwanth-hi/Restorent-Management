import React, { useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import axios from "axios";
import { useApp } from "../context/GlobalState";

const Billing = () => {
  const navigate = useNavigate();
  const { tableId } = useParams();
  const location = useLocation();

  const { updateCartForTable, setOrderForTable } = useApp();

  const [loading, setLoading] = useState(false);

  // ✅ Get billing data (state OR localStorage)
  let billingData = location.state;

  if (!billingData) {
    const stored = localStorage.getItem(`billingData_${tableId}`);
    if (stored) {
      billingData = JSON.parse(stored);
    }
  }

  const cartItems = billingData?.cartItems || [];
  const orderId = billingData?.orderId;

  // ❌ No data fallback
  if (!tableId || !billingData || cartItems.length === 0) {
    return (
      <div className="text-center mt-5">
        <h4>No billing data found ❌</h4>
        <button
          className="btn btn-primary mt-3"
          onClick={() => navigate("/tables")}
        >
          Go to Tables
        </button>
      </div>
    );
  }

  // 💰 Calculations
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const gst = subtotal * 0.05;
  const total = subtotal + gst;

  // 💰 Mark as Paid
  const handleMarkAsPaid = async () => {
    if (loading) return;

    setLoading(true);

    try {
      // ✅ Complete order
      await axios.put(
        `http://127.0.0.1:8000/api/orders/${orderId}/complete/`
      );

      // ✅ Make table available again
      await axios.put(
        `http://127.0.0.1:8000/api/tables/${tableId}/`,
        { status: "available" }
      );

      // ✅ Clear data
      updateCartForTable(parseInt(tableId), []);
      setOrderForTable(parseInt(tableId), null);
      localStorage.removeItem(`billingData_${tableId}`);

      alert("Payment successful ✅");

      navigate("/tables");
    } catch (err) {
      console.error(err);
      alert("Error ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* ✅ NAVBAR */}
      <nav className="navbar navbar-dark bg-dark px-3">
        <span className="navbar-brand">🍴 Restaurant</span>

        <button
          className="btn btn-outline-light"
          onClick={() => navigate("/tables")}
        >
          Tables
        </button>
      </nav>

      {/* ✅ BILL UI */}
      <div className="container mt-5">
        <div className="card p-4 shadow">

          <h2 className="text-center mb-4">🍴 Suffron Court</h2>

          <h4>🧾 Bill Details (Table {tableId})</h4>

          <table className="table mt-3">
            <thead>
              <tr>
                <th>Food Item</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Total</th>
              </tr>
            </thead>

            <tbody>
              {cartItems.map((item, i) => (
                <tr key={i}>
                  <td>{item.name}</td>
                  <td>{item.qty}</td>
                  <td>₹{item.price}</td>
                  <td>₹{item.price * item.qty}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="text-end">
            <p><strong>Subtotal:</strong> ₹{subtotal}</p>
            <p><strong>GST (5%):</strong> ₹{gst.toFixed(2)}</p>
            <h4><strong>Grand Total:</strong> ₹{total.toFixed(2)}</h4>
          </div>

          <div className="mt-3 d-flex gap-2">
            <button
              className="btn btn-primary"
              onClick={() => window.print()}
            >
              🖨️ Print Bill
            </button>

            <button
              className="btn btn-success"
              onClick={handleMarkAsPaid}
              disabled={loading}
            >
              {loading ? "Processing..." : "💰 Mark Paid"}
            </button>
          </div>

          <p className="text-center mt-4">
            🙏 Thank you! Visit Again
          </p>

        </div>
        </div>
        </>
  );
};
export default Billing;