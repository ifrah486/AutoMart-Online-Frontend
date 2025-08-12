import React, { useState } from "react";
import { home } from "../data/dummydata";
import Typewriter from "typewriter-effect";
import { Menu } from "@mui/icons-material";
import { Link } from "react-router-dom";
import { navlink } from "../data/dummydata";
import logo from "../data/images/logo1.png";
import bg from "../data/images/Combined Bg & Hero Image.png";

export const Hero = () => {
  const [responsive, setResponsive] = useState(false);

  return (
    <>
      <header>
        <div className="logo-container">
          <img
            src={logo}
            alt="Logo"
            data-aos="zoom-in-right"
            className="logo"
          />
        </div>
        <div className={responsive ? "hideMenu" : "nav"}>
          {navlink.map((links, i) => (
            <Link to={links.url} key={i} data-aos="zoom-in-left">
              {links.text}
            </Link>
          ))}
        </div>
        <button className="toggle" onClick={() => setResponsive(!responsive)}>
          <Menu className="icon" />
        </button>
      </header>
      <section className="hero" style={{ backgroundImage: `url(${bg})` }}>
        {home.map((val, i) => (
          <div className="heroContent" key={i}>
            <h3 className="fontSize" data-aos="fade-right">
              {val.text}
            </h3>
            <h1>
              <Typewriter
                options={{
                  strings: [`${val.name}`, `${val.post}`, `${val.design}`],
                  autoStart: true,
                  loop: true,
                }}
              />
            </h1>
            <p data-aos="fade-left" >{val.desc}</p>
            <button className="primaryBt">EXPLORE PRODUCTS</button>
          </div>
        ))}
      </section>
    </>
  );
};