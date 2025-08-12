import React, { useState } from "react";
import { Heading } from "../common/Heading";
import { categories } from "../data/dummydata";
import bg from "../data/images/about.png"; // Background image
import categoriesImg from "../data/images/catagoties.png"; // Categories image

export const Cart = () => {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: "Spherical Roller Bearings", partNumber: "#24352345", price: 60.00, quantity: 2, image: "https://via.placeholder.com/50" },
  ]);

  const handleQuantityChange = (id, delta) => {
    setCartItems(cartItems.map(item =>
      item.id === id
        ? { ...item, quantity: Math.max(1, item.quantity + delta) }
        : item
    ));
  };

  const handleRemoveItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const handleCheckout = () => {
    console.log("Proceeding to checkout with:", cartItems);
  };

  return (
    <section
      className="cart"
      style={{
        display: "flex",
        width: "100%",
        height: "79vh",
        backgroundColor: "white",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: "100%",
            padding: "20px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
            height: "400px",
          }}
        >
          <div style={{ backgroundColor: "offwhite", width: "90%" }}>
            <div style={{ width: "100%", maxWidth: "600px" }}>
              {cartItems.map(item => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "20px",
                    padding: "10px",
                    borderBottom: "1px solid #ddd",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{ width: "50px", height: "50px", marginRight: "10px" }}
                    />
                    <div>
                      <p style={{ margin: "0", fontWeight: "bold" }}>{item.name}</p>
                      <p style={{ margin: "0", color: "#555" }}>{item.partNumber}</p>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center" ,marginBottom:"20px"}}>
                    <button
                      onClick={() => handleQuantityChange(item.id, -1)}
                      style={{
                        padding: "5px 10px",
                        marginRight: "5px",
                        cursor: "pointer",
                        backgroundColor: "#ddd",
                        border: "none",
                      }}
                    >
                      -
                    </button>
                    <span style={{ marginTop:"23px",color:"black" }}>{item.quantity}</span>
                    <button
                      onClick={() => handleQuantityChange(item.id, 1)}
                      style={{
                        padding: "5px 10px",
                        marginLeft: "5px",
                        cursor: "pointer",
                        backgroundColor: "#ddd",
                        border: "none",
                      }}
                    >
                      +
                    </button>
                  </div>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <p style={{ margin: "0 20px 0 0", fontWeight: "bold" }}>${(item.price * item.quantity).toFixed(2)}</p>
                    <button
                      onClick={() => handleRemoveItem(item.id)}
                      style={{
                        padding: "5px",
                        cursor: "pointer",
                        backgroundColor: "transparent",
                        border: "none",
                        color: "#888",
                      }}
                    >
                      <span style={{ marginBottom:"20px"}} className="fa fa-times" />
                    </button>
                  </div>
                </div>
              ))}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "10px 0",
                }}
              >
                <p style={{ margin: "0", fontWeight: "bold" }}>Subtotal</p>
                <p style={{ margin: "0", fontWeight: "bold" }}>${subtotal.toFixed(2)}</p>
              </div>
              <button
                onClick={handleCheckout}
                style={{
                  backgroundColor: "#565da9",
                  color: "white",
                  padding: "8px 16px",
                  border: "none",
                  cursor: "pointer",
                  float: "right",
                  marginTop: "10px",
                }}
                className="checkout-button"
              >
                Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};