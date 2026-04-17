import React from "react";
import { useNavigate } from "react-router-dom";


export default function Cart({ cart, increaseQty, decreaseQty,placeOrder,tableId }) {
 

  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  
  const handleCheckout = async () => {
    console.log("checkout clicked");
  if (cart.length === 0) {
    alert("Cart is empty!");
    return;
  }

  try {
    console.log("calling placeOrder...");
   const data = await placeOrder();   // 🔥 CREATE ORDER FIRST
    console.log("order placed successfully");

    navigate("/billing", { state: { cartItems: cart ,orderId:data.order_id,tableId:tableId} });

  } catch (err) {
    console.error(err);
  }
};

  return (
    <div className="cart-right p-3 border rounded">

      <h5 className="mb-3">🧾 Order Summary</h5>

    
      {cart.length === 0 ? (
        <p className="text-muted">No items added</p>
      ) : (
        <>
         
          {cart.map((item) => (
            <div key={item.id} className="mb-3">

              <div className="d-flex justify-content-between">
                <strong>{item.name}</strong>
                <span>₹{item.price * item.qty}</span>
              </div>

             
              <div className="d-flex align-items-center mt-1">
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => decreaseQty(item.id)}
                >
                  -
                </button>

                <span className="mx-2">{item.qty}</span>

                <button
                  className="btn btn-sm btn-success"
                  onClick={() => increaseQty(item.id)}
                >
                  +
                </button>
              </div>

            </div>
          ))}

          <hr />

      
          <h5>Total: ₹{total}</h5>

          <button
            className="btn btn-success w-100 mt-3"
            onClick={()=>{ 
              console.log("Checkout clicked");
              handleCheckout();
            }}
          >
            Checkout
          </button>
        </>
      )}

    </div>
  );
}