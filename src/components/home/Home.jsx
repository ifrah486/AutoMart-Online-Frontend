import React from "react"
import { About } from "../pages/About"
import { Blog } from "../pages/Blog"
import { Contact } from "../pages/Contact"
import { Counter } from "../pages/Counter"
import { Portfolio } from "../pages/Portfolio"
import { Services } from "../pages/Services"
import { Testimonials } from "../pages/Testimonials"
import { Ratings } from "../pages/Ratings"
import { Brands } from "../pages/Brands"



import { Testimonial } from "../pages/Testimonial"
import { Footer } from "../pages/Footer"


import { Hero } from "./Hero"
import { Benefits } from "../pages/Benefits"

export const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Testimonials />
      <Testimonial />
      <Ratings />
      <Benefits />
      <Brands />


      <Footer />


      
      

      {/* <Counter />
      <Portfolio />
      <Blog />
      <Contact /> */}
    </>
  )
}
