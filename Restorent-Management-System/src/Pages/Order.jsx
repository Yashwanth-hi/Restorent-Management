import React, { useState, useEffect } from "react";
import { useApp } from "../context/GlobalState";
import axios from "axios";
import Cart from "../components/Cart";
import { useParams, useNavigate } from "react-router-dom";

const categories = ["All", "Starter", "Main", "Dessert", "Drinks"];

export default function Order() {
  const { id } = useParams();
  const tableId = parseInt(id);
  const navigate = useNavigate();

  const {
    getCartForTable,
    updateCartForTable,
    getOrderForTable,
    setOrderForTable,
  } = useApp();

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showCart, setShowCart] = useState(false);
  const [menuItems, setMenuItems] = useState([]);

  const cart = getCartForTable(tableId);
  const setCart = (newCart) => updateCartForTable(tableId, newCart);

  const orderId = getOrderForTable(tableId);

  // ✅ Fetch Menu
  useEffect(() => {
    axios
      .get("http://localhost:8000/api/menu/")
      .then((res) => setMenuItems(res.data))
      .catch((err) => console.error("Failed to fetch menu:", err));
  }, []);

  // ✅ Auto redirect if order already exists


  // ✅ Filter menu
  const filteredItems =
    selectedCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory);

  // ✅ Add to cart
  const addToCart = (item) => {
    const existingItem = cart.find((i) => i.id === item.id);

    if (existingItem) {
      setCart(
        cart.map((i) =>
          i.id === item.id ? { ...i, qty: i.qty + 1 } : i
        )
      );
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  // ✅ Increase qty
  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  // ✅ Decrease qty
  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  // ✅ PLACE ORDER (FINAL FIXED)
  const placeOrder = async () => {
    if (!cart.length) {
      alert("Cart is empty!");
      return;
    }

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/order/",
        {
          table_id: tableId,
          items: cart.map((item) => ({
            menu_id: item.id,
            quantity: item.qty,
          })),
        }
      );

      const order_id = res.data.order_id;

      // ✅ Store order per table
      setOrderForTable(tableId, order_id);

      // ✅ Save PER TABLE
      localStorage.setItem(
        `billingData_${tableId}`,
        JSON.stringify({
          cartItems: cart,
          orderId: order_id,
          tableId: tableId,
        })
      );

      alert("Order Placed ✅");

      

    } catch (err) {
      console.error(err);
      alert("Order failed ❌");
    }
  };

  return (
    <div style={{ paddingTop: "20px" }}>
      
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "0 20px",
          marginBottom: "20px",
        }}
      >
        <h2>Table {tableId}</h2>

        <button
          onClick={() => setShowCart(!showCart)}
          style={{
            fontSize: "20px",
            padding: "5px 12px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          🛒 {cart.length > 0 && `(${cart.reduce((a, b) => a + b.qty, 0)})`}
        </button>
      </div>

      {/* Cart Popup */}
      {showCart && (
        <div
          style={{
            position: "fixed",
            top: "60px",
            right: "20px",
            width: "300px",
            background: "#fff",
            padding: "15px",
            borderRadius: "10px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
          }}
        >
          <Cart
            cart={cart}
            increaseQty={increaseQty}
            decreaseQty={decreaseQty}
            placeOrder={placeOrder}
          />
        </div>
      )}

      {/* Categories */}
      <div style={{ display: "flex", gap: "10px", padding: "0 20px" }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              padding: "10px",
              background: selectedCategory === cat ? "#f5a623" : "#333",
              color: "#fff",
              borderRadius: "5px",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Menu */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          padding: "20px",
        }}
      >
        {filteredItems.map((item) => (
          <div
            key={item.id}
            style={{
              width: "200px",
              borderRadius: "10px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              overflow: "hidden",
            }}
          >
            <img
              src={`http://localhost:8000${item.image}`}
              alt={item.name}
              style={{ width: "100%", height: "140px", objectFit: "cover" }}
              onError={(e) => {
                e.target.src = "https://picsum.photos/200";
              }}
            />

            <div style={{ padding: "10px" }}>
              <h4>{item.name}</h4>
              <p>₹{item.price}</p>

              <button
                onClick={() => addToCart(item)}
                style={{
                  width: "100%",
                  padding: "8px",
                  background: "#f5a623",
                  border: "none",
                  borderRadius: "5px",
                }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}