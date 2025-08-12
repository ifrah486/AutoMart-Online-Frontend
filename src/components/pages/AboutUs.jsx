import React from "react";

import bg from "../data/images/about.png"; // Background image for left-section
import aboutUs from "../data/images/about us section - image1.png"; // Side image (gear image)

export const AboutUs = () => {
  return (
    <section
      className="abouts"
      style={{
        display: "flex",
        width: "100%",
        height:"206vh",
        backgroundColor: "white",
        position: "relative",
        padding: "40px 5%", // Added padding for spacing
        overflow: "hidden", // Ensure the overlay doesn't overflow
      }}
    >
      {/* Background Overlay (Purple Spot) */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "10%", // Shifted to the left as requested
          width: "50%",
          height: "50%",
          background: "radial-gradient(circle, rgba(79, 86, 155, 0.3) 0%, rgba(79, 86, 155, 0) 70%)", // Purple gradient
          zIndex: 0, // Behind all content
        }}
      ></div>

      {/* Left Section with Background Image */}
      <div
        className="left-section"
        style={{
          width: "20%", // Adjusted to fit alongside the main content
          height: "100%",
          backgroundImage: `url(${bg})`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          position: "absolute", // Ensure it spans the left side
          top: 0,
          left: 0,
          zIndex: 1, // Above the purple spot but below content
        }}
      ></div>

      {/* Main Content: Text on Left, Image on Right, Mission/Vision Below */}
      <div
        style={{
          width: "80%", // Takes up the remaining space
          marginLeft: "20%", // Offset to avoid overlapping with left-section
          position: "relative", // Ensure content is above the background overlay
          zIndex: 2, // Above both the purple spot and left-section
        }}
      >
        {/* Top Section: Text on Left, Image on Right */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start", // Align items to the top
            marginBottom: "60px", // Increased margin to push Mission/Vision section further down
            gap: "30px", // Add gap between text and image
          }}
        >
          {/* Left: Text, Bullet Points, and Button */}
          <div
            style={{
              width: "55%",
            }}
          >
            <p
              style={{
                fontSize: "16px",
                color: "#333",
                lineHeight: "1.6",
                marginBottom: "20px",
              }}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
              ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
              aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
              labore et dolore magna aliqua. Ut enim ad minim veniam, quis
              nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
              consequat.
            </p>

            {/* Bullet Points */}
            <ul
              style={{
                listStyleType: "none",
                padding: 0,
                marginBottom: "20px",
              }}
            >
              {[
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
              ].map((item, index) => (
                <li
                  key={index}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    fontSize: "14px",
                    color: "#333",
                    marginBottom: "10px",
                  }}
                >
                  <span
                    style={{
                      width: "8px",
                      height: "8px",
                      backgroundColor: "#4f569b",
                      borderRadius: "50%",
                      marginRight: "10px",
                    }}
                  ></span>
                  {item}
                </li>
              ))}
            </ul>

            {/* Contact Us Button */}
            <button
              style={{
                backgroundColor: "#4f569b",
                color: "white",
                padding: "10px 20px",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                fontSize: "16px",
                fontWeight: "bold",
                textTransform: "uppercase",
              }}
            >
              Contact Us
            </button>
          </div>

          {/* Right: Image */}
          <div
            className="right-section"
            style={{
              width: "40%", // Adjusted to fit within the flex container
            }}
          >
            <img
              src={aboutUs}
              alt="About Us Section Image"
              style={{
                width: "100%",
                height: "auto",
                maxWidth: "799px", // Reflect the design dimensions
                maxHeight: "558px", // Reflect the design dimensions
                objectFit: "contain",
                borderRadius: "10px",
              }}
            />
          </div>
        </div>

        {/* Bottom Section: Mission and Vision (With Visible Labels) */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "40px",
          }}
        >
          {/* Mission (With Visible Label) */}
          <div
            style={{
              width: "50%",
            }}
          >
            <h3
              style={{
                fontSize: "24px", // Larger font size for visibility
                fontWeight: "bold",
                color: "#23265E", // Darker color to stand out
                marginBottom: "20px", // Spacing for separation
                textTransform: "uppercase",
                letterSpacing: "1px", // Add slight letter spacing for clarity
              }}
            >
              Mission
            </h3>
            <p
              style={{
                fontSize: "14px",
                color: "#666",
                lineHeight: "1.6",
              }}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
              ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
              aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit.
            </p>
          </div>

          {/* Vision (With Visible Label) */}
          <div
            style={{
              width: "50%",
            }}
          >
            <h3
              style={{
                fontSize: "24px", // Larger font size for visibility
                fontWeight: "bold",
                color: "#23265E", // Darker color to stand out
                marginBottom: "20px", // Spacing for separation
                textTransform: "uppercase",
                letterSpacing: "1px", // Add slight letter spacing for clarity
              }}
            >
              Vision
            </h3>
            <p
              style={{
                fontSize: "14px",
                color: "#666",
                lineHeight: "1.6",
              }}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
              ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
              aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};