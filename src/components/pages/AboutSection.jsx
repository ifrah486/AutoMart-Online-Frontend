import React from "react";
import categoriesImg from "../data/images/About Us with opacity.png";

export const AboutSection = () => {
  return (
    <>
      <section
      className="aboutus"
        style={{
          display: "flex",
          width: "100%",
          minHeight: "18vh", // Use minHeight instead of height to allow growth if needed
          backgroundColor: "white",
          position: "relative",
          overflow: "hidden", // Prevent content from overflowing the section
        }}
      >
        <div
          className="right-section"
          style={{
            width: "80%",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            paddingLeft: "10%",
            position: "relative",
          }}
        >
          <div
            className="categories-image-container"
            style={{
              marginTop: "41px",
              position: "relative",
              width: "60%",
              marginLeft: "200px",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                padding: "5px 30px",
                borderRadius: "8px",
                whiteSpace: "nowrap",
              }}
            >
          
            </div>

            <img
              src={categoriesImg}
              alt="Categories"
              style={{
                width: "100%", // Make the image responsive
                maxHeight: "18vh", // Constrain the image height to fit within the section
                objectFit: "contain",
              }}
            />
          </div>
        </div>
      </section>
    </>
  );
};