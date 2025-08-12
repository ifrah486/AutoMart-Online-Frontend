import "../../App.css";
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Footer from "../common/Footer";
import { Home } from "../home/Home";
import { ContactUs } from "../home/ContactUs";

import { Test } from "../home/Test";
import { Blog } from "./Blog";
import { Contact } from "./Contact";
import { Cart } from "./Cart";
import { ProductDetail } from "./ProductDetail";


import { Checkout } from "./Checkout";
import { Portfolio } from "./Portfolio";
import { Services } from "./Services";
import { Login } from "./Auth";
import { Testimonials } from "./Testimonials";
import { Testimonial } from "./Testimonial";

export const Pages = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Test />} />
        <Route path="/services" element={<Services />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/testimonial" element={<Testimonial />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/product-detail" element={<ProductDetail />} />

        <Route path="/checkout" element={<Checkout />} />


        
        
        {/* <Route path="/contact" element={<Contact />} /> */}
      </Routes>
      {/* <Footer /> */}
    </Router>
  );
};
