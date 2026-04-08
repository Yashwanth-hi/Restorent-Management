

import React, { useState, useEffect } from "react"
import { useApp } from '../context/GlobalState'
import axios from "axios"
import Cart from "../components/Cart"
import { useParams } from "react-router-dom";


const categories = ["All", "Starter", "Main", "Dessert", "Drinks"]

export default function Order() {

  const{id}=useParams();
 const tableId=parseInt(id);
 const{getCartForTable,updateCartForTable}=useApp();
 console.log("Table ID:",tableId);

const[orderId,setOrderId]=useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [showCart, setShowCart] = useState(false)
  const [menuItems, setMenuItems] = useState([])

  const cart = getCartForTable(tableId)
  const setCart = (newCart) => updateCartForTable(tableId, newCart)

  useEffect(() => {
    axios.get("http://localhost:8000/api/menu/")
      .then(res => setMenuItems(res.data))
      .catch(err => console.error("Failed to fetch menu:", err))
  }, [])

  const filteredItems = selectedCategory === "All"
    ? menuItems
    : menuItems.filter(item => item.category === selectedCategory)

  const addToCart = (item) => {
    const existingItem = cart.find(i => i.id === item.id)
    if (existingItem) {
      setCart(cart.map(i =>
        i.id === item.id ? { ...i, qty: i.qty + 1 } : i
      ))
    } else {
      setCart([...cart, { ...item, qty: 1 }])
    }
  }

  const increaseQty = (id) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, qty: item.qty + 1 } : item
    ))
  }

  const decreaseQty = (id) => {
    setCart(cart
      .map(item => item.id === id ? { ...item, qty: item.qty - 1 } : item)
      .filter(item => item.qty > 0)
    )
  }
   // 🔥 Place Order
  const placeOrder = async () => {
    console.log("placeOrder function called");
    if (!cart.length) {
      alert("Cart is empty!");
      return;
    }

    try {
      console.log("Sending API request..");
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
      console.log("API Success:",res.data);

      setOrderId(res.data.order_id);
      alert("Order Placed ✅");
      return res.data;
     

    } catch (err) {
      console.error(err);
    }
  };
   // 🔥 Complete Order
  const completeOrder = async () => {
    if (!orderId) {
      alert("No order found!");
      return;
    }

    try {
      await axios.put(
        `http://127.0.0.1:8000/api/orders/${orderId}/complete/`
      );

      alert("Order Completed ✅");

      setCart([]);
      setOrderId(null);
      setShowCart(false);

      window.location.reload(); // refresh table status

    } catch (err) {
      console.error(err);
    }
  };


  return (
    <div style={{ paddingTop: '20px', position: 'relative' }}>

      {/* Table Info + Cart Toggle */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 20px',
        marginBottom: '20px'
      }}>
        <h2>
         
         Table{tableId}
        </h2>
        <button
          onClick={() => setShowCart(!showCart)}
          style={{
            fontSize: '24px',
            background: 'none',
            border: '1px solid #ccc',
            borderRadius: '8px',
            padding: '5px 12px',
            cursor: 'pointer'
          }}>
          🛒 {cart.length > 0 && `(${cart.reduce((a,b) => a + b.qty, 0)})`}
        </button>
      </div>
 
      
      
{/* Cart Dropdown */}
{showCart && (
  <div style={{
    position: 'fixed',
    top: '60px',
    right: '20px',
    width: '300px',
    backgroundColor: 'white',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
    borderRadius: '10px',
    padding: '15px',
    zIndex: 1000
  }}>
    {/* Close Button */}
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '10px'
    }}>
      <h4 style={{ margin: 0 }}>Order Summary</h4>
      <button
        onClick={() => setShowCart(false)}
        style={{
          background: 'red',
          color: 'white',
          border: 'none',
          borderRadius: '50%',
          width: '25px',
          height: '25px',
          cursor: 'pointer',
          fontWeight: 'bold'
        }}
        >
         ✕
      </button>
    </div>
    <Cart
      cart={cart}
      increaseQty={increaseQty}
      decreaseQty={decreaseQty}
      placeOrder={placeOrder}
    />
        </div>
      )}
      {/* Category Boxes */}
      <div style={{
        display: 'flex',
        gap: '15px',
        padding: '0 20px',
        marginBottom: '30px',
        flexWrap: 'wrap'
      }}>
        {categories.map(cat => (
          <div key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              padding: '20px 30px',
              backgroundColor: selectedCategory === cat ? '#f5a623' : '#1a1a1a',
              color: 'white',
              borderRadius: '10px',
              cursor: 'pointer',
              fontWeight: 'bold',
              fontSize: '16px'
            }}>
            {cat}
          </div>
        ))}
      </div>

      {/* Food Items Grid */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '20px',
        padding: '0 20px'
      }}>
        {filteredItems.map(item => (
          <div key={item.id} style={{
            width: '200px',
            borderRadius: '10px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            overflow: 'hidden'
          }}>
            <img src={`http://localhost:8000${item.image}`}
             alt={item.name}
              style={{ width: '100%', height: '140px', objectFit: 'cover' }}
              onError={(e) =>{ e.target.src="https://picsum.photos/200";}} />


            <div style={{ padding: '10px' }}>
              <h4>{item.name}</h4>
              <p style={{ color: 'green' }}>₹{item.price}</p>
              <button
                onClick={() => addToCart(item)}
                style={{
                  width: '100%',
                  padding: '8px',
                  backgroundColor: '#f5a623',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}