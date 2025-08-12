import React, { useState } from "react";
import { Heading } from "../common/Heading";
import { categories } from "../data/dummydata";
import bg from "../data/images/about.png"; // Background image
import categoriesImg from "../data/images/catagoties.png"; // Categories image

export const About = () => {
  const [activeIndex, setActiveIndex] = useState(1); // Default active category

  return (
    <section
      className="about"
      style={{
        display: "flex",
        width: "100%",
        height: "79vh",
        backgroundColor: "white",
      }}
    >
      {/* Left Section with Background Image */}
      <div
        className="left-section"
        style={{
          width: "20%",
          height: "100%",
          backgroundImage: `url(${bg})`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
        }}
      ></div>

      {/* Right Section */}
      <div
        className="right-section"
        style={{
          width: "80%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          paddingLeft: "5%",
          position: "relative",
        }}
      >
        {/* Categories Image with Overlapping Title */}
        <div
          className="categories-image-containers"
          style={{
            marginTop: "41px",
            position: "relative",
            width: "60%", // Adjust width as needed
            marginLeft: "95px", // Move image more to the left
          }}
        >
          {/* Overlapping Title */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              padding: "5px 30px", // Wider padding for a single-line look
              borderRadius: "8px",
              whiteSpace: "nowrap", // Prevents text from wrapping
            }}
          >
            <Heading title="POPULAR PRODUCTS" />
          </div>

          <img
            src={categoriesImg}
            alt="Categories"
            style={{
              width: "100%",
              height: "auto",
              objectFit: "contain",
            }}
          />
        </div>

        {/* Centered Paragraph Below the Title */}
        <p
          style={{
            textAlign: "center",
            width: "51%",
            marginTop: "10px",
            marginLeft: "124px",
            fontSize: "14px",
            color: "#666",
          }}
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat.
        </p>

        <div
          className="categories-container"
          style={{
            display: "flex",
            gap: "25px", // Space between cards
            marginTop: "20px",
            padding: "10px",
            width: "100%", // Full width
            justifyContent: "flex-start", // Aligns cards to the left
            flexWrap: "nowrap", // Prevents wrapping (keeps in one row)
            overflowX: "auto", // Enables horizontal scrolling if needed
            marginLeft: "-7%", // ⬅️ Moves everything more to the left
          }}
        >
          {categories.map((item, index) => (
            <div
              key={index}
              className={`category-card ${
                activeIndex === index ? "active" : ""
              }`}
              onClick={() => setActiveIndex(index)}
              style={{
                padding: "20px",
                textAlign: "center",
                borderRadius: "12px",
                cursor: "pointer",
                width: "160px",
                minWidth: "160px",
                boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.15)",
                background: activeIndex === index ? "#4f569b" : "#F5F5F5",
                color: activeIndex === index ? "#fff" : "#23265E",
                transition: "all 0.3s ease-in-out",
                transform: activeIndex === index ? "scale(1.05)" : "scale(1)",
              }}
            >
              <img
                src={item.icon}
                alt={item.name}
                style={{ width: "60px", height: "60px", objectFit: "contain" }}
              />
              <p
                style={{
                  marginTop: "12px",
                  fontWeight: "bold",
                  fontSize: "14px",
                }}
              >
                {item.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>



  );
};
