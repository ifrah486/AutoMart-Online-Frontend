import React from "react";
import { Heading } from "../common/Heading";
import { categories, products } from "../data/dummydata";
import bg from "../data/images/about.png";
import FooterImg from "../data/images/SNS Freighters footer image.png";
import { Facebook, Instagram, Twitter, YouTube } from "@mui/icons-material";

export const Footer = () => {
  return (
    <>
      <footer className="footer">
        <div className="footer-image">
          <img src={FooterImg} alt="Footer Background" />
        </div>
        <div className="footer-container">
          <div className="footer-column">
            <Heading title="Categories" />
            <ul>
              <li>Industrial Bearings</li>
              <li>Automotive Bearings</li>
              <li>Tools</li>
              <li>Others</li>
            </ul>
          </div>
          <div className="footer-column">
            <Heading title="Quick Links" />
            <ul>
              <li>Shipping & Returns</li>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
            </ul>
          </div>
          <div className="footer-column">
            <Heading title="Company" />
            <ul>
              <li>Home</li>
              <li>About Us</li>
              <li>Products</li>
              <li>Contact Us</li>
            </ul>
          </div>
          <div className="footer-column">
            <Heading title="Contact" />
            <p>
              <strong>Phone:</strong> (000) 222-3333
            </p>
            <p>
              <strong>Email:</strong> info@youremail.com
            </p>
            <p>
              <strong>Location:</strong> Box 656, Charlestown, Nevis, West Indies,
              Caribbean
            </p>
          </div>
        </div>
      </footer>

      <div className="footer-bottom">
        <p>Copyright © 2024 All Rights Reserved</p>
        <div className="social-media">
          <span>Social Media:</span>
          <Facebook sx={{ fontSize: 20, color: "#4267B2", margin: "0 8px" }} />
          <Instagram sx={{ fontSize: 20, color: "#E1306C", margin: "0 8px" }} />
          <Twitter sx={{ fontSize: 20, color: "#1DA1F2", margin: "0 8px" }} />
          <YouTube sx={{ fontSize: 20, color: "#FF0000", margin: "0 8px" }} />
        </div>
      </div>
    </>
  );
};