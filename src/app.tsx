
import React from "react";

import Navbar from "./components/navbar";
import Hero from "./components/hero";
import About from "./components/about";
import Skills from "./components/skills";
import Projects from "./components/projects";
import Experience from "./components/experience";
import Contact from "./components/contact";

export default function App() {
  return (
    <main className="portfolio">
      <Navbar />

      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />

      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Madhavi Pawar.
          All rights reserved.
        </p>
        <p>Designed with passion for data and creativity.</p>
      </footer>
    </main>
  );
}
