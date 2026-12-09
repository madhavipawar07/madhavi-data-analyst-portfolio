
import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin } from "lucide-react";
import AnalyticsScene from "./AnalyticsScene";

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-content">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="hero-eyebrow">
            <span className="status-dot" />
            ASPIRING DATA ANALYST
          </span>

          <h1>
            Hi, I'm <span>Madhavi Pawar</span>
          </h1>

          <h2>
            Turning Data Into
            <br />
            <span>Meaningful Insights.</span>
          </h2>

          <p className="hero-description">
            I'm a Computer Engineering student passionate about data
            analytics, visualization, and transforming raw data into
            meaningful business insights.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work <ArrowDown size={17} />
            </a>

            <a
              href="/Madhavi_Pravin_Pawar_Resume.pdf"
              download
              className="secondary-btn"
            >
              <Download size={17} /> Download Resume
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/madhavipawar07"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>

            <a
              href="https://www.linkedin.com/in/madhavi-pawar-51492b32a/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="visual-glow" />
          <AnalyticsScene />

          <div className="floating-label label-python">
            <span>PY</span> Python
          </div>

          <div className="floating-label label-sql">
            <span>DB</span> SQL
          </div>

          <div className="floating-label label-powerbi">
            <span>▥</span> Power BI
          </div>

          <div className="floating-label label-excel">
            <span>✳</span> Excel
          </div>
        </motion.div>
      </div>

      <a href="#about" className="scroll-indicator">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={16} />
      </a>
    </section>
  );
}
