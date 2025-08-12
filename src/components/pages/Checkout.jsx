import React, { useState } from "react";
import { Heading } from "../common/Heading";
import { categories } from "../data/dummydata";
import bg from "../data/images/about.png"; // Background image
import categoriesImg from "../data/images/catagoties.png"; // Categories image

export const Checkout = () => {
  const [cartItems] = useState([
    { id: 1, name: "Spherical Roller Bearings", partNumber: "#24352345", price: 60.00, quantity: 2, image: "https://via.placeholder.com/50" },
  ]);
  const [billingDetails, setBillingDetails] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
  });

  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const handleBillingChange = (e) => {
    const { name, value } = e.target;
    setBillingDetails({ ...billingDetails, [name]: value });
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    console.log("Checkout with COD:", { cartItems, billingDetails });
    alert("Order placed successfully with Cash on Delivery!");
  };

  const styles = {
    container: {
      display: "flex",
      width: "100%",
      height: "79vh",
      backgroundColor: "white",
      justifyContent: "center",
      alignItems: "center",
    },
    checkoutWrapper: {
      maxWidth: "1000px",
      width: "100%",
      display: "flex",
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
    },
    billingSection: {
      width: "60%",
      padding: "20px",
      display: "flex",
      flexDirection: "column",
    },
    summarySection: {
      width: "35%",
      padding: "20px",
      backgroundColor: "#fff",
      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
      borderRadius: "10px",
    },
    heading: {
      marginBottom: "20px",
      color: "black",
      fontSize: "24px",
      fontWeight: "bold",
    },
    inputGroup: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: "15px",
    },
    input: {
      width: "48%",
      padding: "10px",
      border: "1px solid #ddd",
      borderRadius: "5px",
      fontSize: "14px",
      color: "black",
    },
    fullInput: {
      width: "100%",
      padding: "10px",
      border: "1px solid #ddd",
      borderRadius: "5px",
      fontSize: "14px",
      marginBottom: "15px",
      color: "black",
    },
    summaryItem: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "15px",
      padding: "10px 0",
      borderBottom: "1px solid #ddd",
    },
    summaryImage: {
      width: "50px",
      height: "50px",
      marginRight: "10px",
    },
    summaryText: {
      flex: 1,
    },
    summaryPrice: {
      fontWeight: "bold",
      color: "black",
    },
    total: {
      display: "flex",
      justifyContent: "space-between",
      padding: "10px 0",
      fontWeight: "bold",
      fontSize: "18px",
      color: "black",
    },
    checkoutButton: {
      backgroundColor: "#565da9",
      color: "white",
      padding: "12px",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
      width: "100%",
      fontSize: "16px",
      marginTop: "20px",
    },
    termsText: {
      fontSize: "12px",
      color: "black",
      margin: "10px 0",
    },
  };

  return (
    <section style={styles.container}>
      <div style={styles.checkoutWrapper}>
        <div style={styles.billingSection}>
          <h2 style={styles.heading}>Billing Details</h2>
          <form onSubmit={handleCheckout}>
            <div style={styles.inputGroup}>
              <input
                type="text"
                name="firstName"
                placeholder="First name"
                value={billingDetails.firstName}
                onChange={handleBillingChange}
                style={styles.input}
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last name"
                value={billingDetails.lastName}
                onChange={handleBillingChange}
                style={styles.input}
              />
            </div>
            <div style={styles.inputGroup}>
              <input
                type="email"
                name="email"
                placeholder="Email address"
                value={billingDetails.email}
                onChange={handleBillingChange}
                style={styles.input}
              />
              <input
                type="tel"
                name="phoneNumber"
                placeholder="Phone number"
                value={billingDetails.phoneNumber}
                onChange={handleBillingChange}
                style={styles.input}
              />
            </div>
            <input
              type="text"
              name="addressLine1"
              placeholder="Address"
              value={billingDetails.addressLine1}
              onChange={handleBillingChange}
              style={styles.fullInput}
            />
            <input
              type="text"
              name="addressLine2"
              placeholder="Address (Second line)"
              value={billingDetails.addressLine2}
              onChange={handleBillingChange}
              style={styles.fullInput}
            />
            <div style={styles.inputGroup}>
              <input
                type="text"
                name="city"
                placeholder="City"
                value={billingDetails.city}
                onChange={handleBillingChange}
                style={styles.input}
              />
              <input
                type="text"
                name="state"
                placeholder="State"
                value={billingDetails.state}
                onChange={handleBillingChange}
                style={styles.input}
              />
            </div>
            <h2 style={styles.heading}>Payment Method</h2>
            <div style={{ marginBottom: "15px" }}>
              <p style={{ color: "black", margin: "0" }}>Cash on Delivery (COD)</p>
            </div>
            <p style={styles.termsText}>
              By clicking the button, you agree to the Terms and Conditions.
            </p>
            <button type="submit" style={styles.checkoutButton}>
              Place Order
            </button>
          </form>
        </div>
        <div style={styles.summarySection}>
          <h2 style={styles.heading}>Order Summary</h2>
          {cartItems.map(item => (
            <div key={item.id} style={styles.summaryItem}>
              <img
                src={item.image}
                alt={item.name}
                style={styles.summaryImage}
              />
              <div style={styles.summaryText}>
                <p style={{ margin: "0", fontWeight: "bold", color: "black" }}>{item.name}</p>
                <p style={{ margin: "0", color: "black" }}>{item.partNumber}</p>
              </div>
              <p style={styles.summaryPrice}>${(item.price * item.quantity).toFixed(2)}</p>
            </div>
          ))}
          <div style={styles.total}>
            <span>TOTAL</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </section>
  );
};