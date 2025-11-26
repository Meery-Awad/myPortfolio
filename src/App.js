// src/App.jsx
import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import "./index.scss";

function App() {


  // Scroll animations
  useEffect(() => {
    const handleScroll = () => {
      const skillElems = document.querySelectorAll(".skill .skill_span");
      skillElems.forEach((el, i) => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
          el.style.left = "0%";
          el.style.opacity = "1";
        } else {
          el.style.opacity = "0";
          el.style.left = i % 2 === 0 ? "-40%" : "-10%";
        }
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="front">
      <Navbar />
      <Hero />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Footer />
    </div>


  );
}

export default App;
