import React from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import{useNavigate}from "react-router-dom";

const Billing=()=> {
 
  const location = useLocation();
  const navigate=useNavigate();

  const cartItems = location.state?.cartItems || [];
  const orderId=location.state?.orderId;

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );
  const gstRate = 0.05;
  const gstAmount=subtotal*gstRate;
  const grandTotal = subtotal+gstAmount;


  const handlePrint = async () => {
    window.print(); 
    if(!orderId){
      console.error("order id missing");
      return;
    }
    try {
      await axios.put(
        `http://127.0.0.1:8000/api/orders/${orderId}/complete/`
      );

      // ✅ Navigate to tables
      navigate("/tables");

    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow">

        <h2 className="text-center mb-4">
          🍴 Suffron Court
        </h2>

        <h4 className="mb-3">🧾 Bill Details</h4>


        <table className="table">
          <thead>
            <tr>
              <th>Food Item</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Total</th>
            </tr>
          </thead>

          <tbody>
            {cartItems.map((item, index) => (
              <tr key={index}>
                <td>{item.name}</td>
                <td>{item.qty}</td>
                <td>₹{item.price}</td>
                <td>₹{item.price * item.qty}</td>
              </tr>
            ))}
          </tbody>
        </table>


        <div className="text-end">
         <p><strong>Subtotal:</strong>₹{subtotal.toFixed(2)} </p>
         <p><strong>GST(5%):</strong>₹{gstAmount.toFixed(2)} </p>
         <h4><strong>Grand Total:</strong>₹{grandTotal.toFixed(2)}</h4>
        </div>
        <button className="btn btn-primary mt-3 me-2"
          onClick={handlePrint}>print Bill

        </button>


        <p className="text-center mt-4">
          🙏 Thank you! Visit Again
        </p>
      </div>
    </div>
  );
}

export default Billing;