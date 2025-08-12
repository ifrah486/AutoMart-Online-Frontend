import React, { useState } from "react";
import { Heading } from "../common/Heading";
import { categories } from "../data/dummydata";
import bg from "../data/images/about.png"; // Background image
import categoriesImg from "../data/images/catagoties.png"; // Categories image

export const ProductDetail = () => {
  const [product] = useState({
    id: 1,
    name: "Spherical Roller Bearings",
    price: 60.00,
    image: "https://via.placeholder.com/300",
    partNumber: "#24352345",
    description: "Spherical roller bearings are designed to accommodate heavy radial loads, as well as heavy axial loads in both directions.",
    details: [
      "Brand: Generic",
      "Material: Steel",
      "Weight: 1.5 kg",
      "Dimensions: 100mm x 50mm x 30mm",
    ],
  });
  const [quantity, setQuantity] = useState(1);

  const handleQuantityChange = (delta) => {
    setQuantity(Math.max(1, quantity + delta));
  };

  const handleAddToCart = () => {
    console.log(`Added to cart: ${product.name}, Quantity: ${quantity}`);
    alert(`${quantity} ${product.name}(s) added to cart!`);
  };

  const styles = {
    container: {
      display: "flex",
      width: "100%",
      minHeight: "79vh",
      backgroundColor: "white",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px 0",
    },
    productWrapper: {
      maxWidth: "1000px",
      width: "100%",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
    },
    mainSection: {
      display: "flex",
      flexDirection: "row",
      justifyContent: "space-between",
      width: "100%",
      marginBottom: "20px",
    },
    imageSection: {
      width: "45%",
      padding: "20px",
    },
    productImage: {
      width: "100%",
      height: "auto",
      borderRadius: "10px",
    },
    detailsSection: {
      width: "50%",
      padding: "20px",
      display: "flex",
      flexDirection: "column",
    },
    productName: {
      marginBottom: "10px",
      color: "black",
      fontSize: "24px",
      fontWeight: "bold",
    },
    productPrice: {
      marginBottom: "10px",
      color: "black",
      fontSize: "20px",
      fontWeight: "bold",
    },
    partNumber: {
      marginBottom: "20px",
      color: "black",
      fontSize: "14px",
    },
    description: {
      marginBottom: "20px",
      color: "black",
      fontSize: "16px",
      lineHeight: "1.5",
    },
    quantitySection: {
      display: "flex",
      alignItems: "center",
      marginBottom: "20px",
    },
    quantityButton: {
      padding: "5px 15px",
      border: "1px solid #ddd",
      backgroundColor: "#f5f5f5",
      cursor: "pointer",
      fontSize: "16px",
    },
    quantityDisplay: {
      padding: "5px 20px",
      borderTop: "1px solid #ddd",
      borderBottom: "1px solid #ddd",
      fontSize: "16px",
      color: "black",
    },
    addToCartButton: {
      backgroundColor: "#565da9",
      color: "white",
      padding: "12px",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
      width: "100%",
      fontSize: "16px",
    },
    additionalDetails: {
      width: "100%",
      padding: "20px",
      backgroundColor: "#fff",
      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
      borderRadius: "10px",
    },
    detailsHeading: {
      marginBottom: "20px",
      color: "black",
      fontSize: "20px",
      fontWeight: "bold",
    },
    detailsList: {
      listStyleType: "none",
      padding: "0",
    },
    detailsItem: {
      marginBottom: "10px",
      color: "black",
      fontSize: "16px",
    },
  };

  return (
    <section style={styles.container}>
      <div style={styles.productWrapper}>
        <div style={styles.mainSection}>
          <div style={styles.imageSection}>
            <img
              src={product.image}
              alt={product.name}
              style={styles.productImage}
            />
          </div>
          <div style={styles.detailsSection}>
            <h2 style={styles.productName}>{product.name}</h2>
            <p style={styles.productPrice}>${product.price.toFixed(2)}</p>
            <p style={styles.partNumber}>{product.partNumber}</p>
            <p style={styles.description}>{product.description}</p>
            <div style={styles.quantitySection}>
              <button
                onClick={() => handleQuantityChange(-1)}
                style={styles.quantityButton}
              >
                -
              </button>
              <span style={styles.quantityDisplay}>{quantity}</span>
              <button
                onClick={() => handleQuantityChange(1)}
                style={styles.quantityButton}
              >
                +
              </button>
            </div>
            <button
              onClick={handleAddToCart}
              style={styles.addToCartButton}
            >
              Add to Cart
            </button>
          </div>
        </div>
        <div style={styles.additionalDetails}>
          <h3 style={styles.detailsHeading}>Additional Details</h3>
          <ul style={styles.detailsList}>
            {product.details.map((detail, index) => (
              <li key={index} style={styles.detailsItem}>{detail}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};