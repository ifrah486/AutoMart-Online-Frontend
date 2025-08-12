import React, { useState } from "react";
import { Heading } from "../common/Heading";

import { categories, products } from "../data/dummydata";
import bg from "../data/images/about.png";
import FooterImg from "../data/images/SNS Freighters footer image.png";

import thankyou_section_gradient from "../data/images/thankyou_section_gradient.png";
import categoriesImg from "../data/images/Brands.png";
import test1 from "../data/images/test1.png";
import test2 from "../data/images/test2.png";
import test3 from "../data/images/test3.png";


export const Brands = () => {
  

  return (
    <>
      <section
        className="about"
        style={{
          display: "flex",
          width: "100%",
          height: "30vh !important",
          backgroundColor: "white",
          position: "relative",
        }}
      >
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

        <div
          className="right-section"
          style={{
            width: "80%",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            paddingLeft: "5%",
            position: "relative",
          }}
        >
          <div
            className="categories-image-container"
            style={{
              marginTop: "41px",
              position: "relative",
              width: "60%",
              marginLeft: "30px",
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
              <Heading title="TOP BRANDS" />
            </div>

            <img
              src={categoriesImg}
              alt="Categories"
              style={{ width: "111%", height: "112px", objectFit: "contain" }}
            />
          </div>
<p style={{ marginLeft:"30px",fontSize:"14px" }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
<p style={{ marginLeft:"50px",fontSize:"14px" }} > Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
        </div>
         

      
      </section>    
    </>
  );
};