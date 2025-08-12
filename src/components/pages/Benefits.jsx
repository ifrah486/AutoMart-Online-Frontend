import React, { useState } from "react";
import { Heading } from "../common/Heading";
import { categories, products } from "../data/dummydata";
import bg from "../data/images/about.png";
import FooterImg from "../data/images/SNS Freighters footer image.png";

import thankyou_section_gradient from "../data/images/thankyou_section_gradient.png";
import categoriesImg from "../data/images/Testimonials.png";
import test1 from "../data/images/test1.png";
import test2 from "../data/images/test2.png";
import test3 from "../data/images/test3.png";
import fastdel from "../data/images/free shipping and return.png";
import lifedel from "../data/images/15 days trial.png";

import easyret from "../data/images/insurance reimbursable.png";
import custs from "../data/images/lifetime warranty.png";

export const Benefits = () => {
 const [activeCategory, setActiveCategory] = useState("Best Selling");
   const [activeBenefit, setActiveBenefit] = useState(1);
 
  
 
   const handleBenefitClick = (index) => {
     setActiveBenefit(index === activeBenefit ? null : index);
   };
    const filteredProducts = products.filter(
       (product) => activeCategory === "All" || product.category === activeCategory
     );

  return (
    <>
        <section  className="benifits" style={{ backgroundColor: "white", padding: "20px 0" , height:"37vh !important" }}>
        <div
          className="benefits-section"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "30px",
            margin: "0 auto",
            flexWrap: "wrap",
            maxWidth: "1200px",
            padding: "20px",
          }}
        >
          <div
            className="benefit"
            onClick={() => handleBenefitClick(0)}
            style={{
              width: "200px",
              textAlign: "center",
              padding: "15px",
              border: activeBenefit === 0 ? "1px solid black" : "1px solid transparent",
              borderRadius: "5px",
              cursor: "pointer",
              transition: "border 0.3s ease",
            }}
          >
            <img
              src={fastdel}
              alt="Fast Delivery"
              style={{
                width: "100px",
                height: "100px",
                marginBottom: "10px",
              }}
            />
            <p>Fast Delivery</p>
          </div>
          <div
            className="benefit"
            onClick={() => handleBenefitClick(1)}
            style={{
              width: "200px",
              textAlign: "center",
              padding: "15px",
              border: activeBenefit === 1 ? "1px solid black" : "1px solid transparent",
              borderRadius: "5px",
              cursor: "pointer",
              transition: "border 0.3s ease",
            }}
          >
            <img
              src={easyret}
              alt="Easy Returns"
              style={{
                width: "100px",
                height: "100px",
                marginBottom: "10px",
              }}
            />
            <p>Easy Returns</p>
          </div>
          <div
            className="benefit"
            onClick={() => handleBenefitClick(2)}
            style={{
              width: "200px",
              textAlign: "center",
              padding: "15px",
              border: activeBenefit === 2 ? "1px solid black" : "1px solid transparent",
              borderRadius: "5px",
              cursor: "pointer",
              transition: "border 0.3s ease",
            }}
          >
            <img
              src={custs}
              alt="Customer Support"
              style={{
                width: "100px",
                height: "100px",
                marginBottom: "10px",
              }}
            />
            <p>Customer Support</p>
          </div>
          <div
            className="benefit"
            onClick={() => handleBenefitClick(3)}
            style={{
              width: "200px",
              textAlign: "center",
              padding: "15px",
              border: activeBenefit === 3 ? "1px solid black" : "1px solid transparent",
              borderRadius: "5px",
              cursor: "pointer",
              transition: "border 0.3s ease",
            }}
          >
            <img
              src={lifedel}
              alt="Customer Support"
              style={{
                width: "100px",
                height: "100px",
                marginBottom: "10px",
              }}
            />
            <p>Customer Support</p>
          </div>
        
        </div>
      </section>
    </>
  );
};
