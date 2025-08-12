import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../data/images/logo1.png";

export const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      // Store token in localStorage
      localStorage.setItem("token", data.token);

      // Use the redirectUrl from the backend response
      if (data.redirectUrl) {
        console.log("Redirecting to:", data.redirectUrl);
        window.location.href = data.redirectUrl; // Redirect to the URL provided by the backend
      } else {
        throw new Error("No redirect URL provided in response");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <img src={logo} alt="Logo" className="logo" />

        <h2>Welcome Back</h2>
        <p>Please enter your credentials to sign in</p>

        {error && <p className="error">{error}</p>}

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email Address"
            className="input-field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="input-field"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="links">
          <Link to="/forgot-password">Forgot Password?</Link>
          <br />
          <span>
            Don't have an account?
            <br />
            <Link to="/register">Sign Up</Link>
          </span>
        </div>
      </div>
    </div>
  );
};