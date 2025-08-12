import React, { useState } from "react";
import { Heading } from "../common/Heading";
import { categories } from "../data/dummydata";
import bg from "../data/images/about.png"; // Background image
import categoriesImg from "../data/images/catagoties.png"; // Categories image

export const Contact = () => {
  const [activeIndex, setActiveIndex] = useState(1); // Default active category
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <section
      className="about"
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
            width: "40%",
            backgroundColor: "#565da9",
            padding: "20px",
            color: "white",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            height: "400px",
          }}
        >
          <h2 style={{ color: "white" }}>Contact Information</h2>
          <p style={{ color: "white" }}>Say something to start a live chat</p>
          <p style={{ color: "white" }}><span className="fa fa-phone" /> +012 3456 789</p>
          <p style={{ color: "white" }}><span className="fa fa-envelope" /> demo@demo.com</p>
          <p style={{ color: "white" }}><span className="fa fa-map-marker" /> 122 Dartmouth Street Boston, Massachusetts 02156 United States</p>
        </div>
        <div
          style={{
            width: "60%",
            padding: "20px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
            height: "400px",
          }}
        >
          <div style={{ backgroundColor: "offwhite", width: "90%" }}>
            <form onSubmit={handleSubmit} style={{ width: "100%", maxWidth: "400px" }}>
              <div style={{ marginBottom: "5px" }}>
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleChange}
                  style={{ width: "48%", marginRight: "4%", padding: "8px" }}
                  className="input-field"
                />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleChange}
                  style={{ width: "48%", padding: "8px" }}
                  className="input-field"
                />
              </div>
              <div style={{ marginBottom: "5px" }}>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  style={{ width: "48%", marginRight: "4%", padding: "8px" }}
                  className="input-field"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  style={{ width: "48%", padding: "8px" }}
                  className="input-field"
                />
              </div>
              <div style={{ marginBottom: "5px" }}>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  style={{ width: "100%", padding: "8px" }}
                  className="input-field"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>
              <div style={{ marginBottom: "5px" }}>
                <textarea
                  name="message"
                  placeholder="Write your message..."
                  value={formData.message}
                  onChange={handleChange}
                  style={{ width: "100%", height: "80px", padding: "8px" }}
                  className="input-field"
                />
              </div>
              <button
                type="submit"
                style={{
                  backgroundColor: "#4A3C7A",
                  color: "white",
                  padding: "8px 16px",
                  border: "none",
                  cursor: "pointer",
                  float: "right",
                }}
                className="submit-button"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};