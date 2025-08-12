import React, { useState } from "react";
import logo from "../data/images/logo1.png";
import axios from "axios";

export const Register = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "user",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/api/auth/register", {
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      });

      setMessage(response.data.message);
    } catch (error) {
      setMessage(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <img src={logo} alt="Logo" className="logo" />
        <h2>Create an Account</h2>
        <p>Fill in your details to register</p>

        {message && <p style={{ color: "red" }}>{message}</p>}

        <form onSubmit={handleSubmit}>
          <input type="text" name="fullName" placeholder="Full Name" className="input-field" onChange={handleChange} />
          <input type="email" name="email" placeholder="Email Address" className="input-field" onChange={handleChange} />
          <input type="password" name="password" placeholder="Password" className="input-field" onChange={handleChange} />
          <input type="password" name="confirmPassword" placeholder="Confirm Password" className="input-field" onChange={handleChange} />

          {/* Role Selection */}
          <select name="role" className="input-field" value={formData.role} onChange={handleChange}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          <button type="submit" className="login-btn">Register</button>
        </form>

        <div className="links">
          <span>Already have an account? <br />
            <a href="/login">Login</a>
          </span>
        </div>
      </div>
    </div>
  );
};
