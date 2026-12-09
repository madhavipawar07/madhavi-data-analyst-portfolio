
import React from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Database,
  BarChart3,
  Code2,
  CalendarDays,
  Award,
  Download
} from "lucide-react";

export default function About() {
  return (
    <section id="about" className="about-section">

      {/* Section Heading */}
      <div className="section-intro about-intro">
        <span className="section-tag">GET TO KNOW ME</span>

        <h2 className="section-heading">
          About <span>Me</span>
        </h2>

        <p className="section-subtitle">
          A little introduction about my journey, interests and education.
        </p>
      </div>

      {/* Introduction Cards */}
      <div className="about-intro-grid">

        {/* Profile Card */}
        <motion.div
          className="about-main-card glass-card"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="about-avatar">MP</div>

          <span className="about-role">ASPIRING DATA ANALYST</span>

          {/* Download Resume Button */}
          <a
            href="/Madhavi_Pravin_Pawar_Resume.pdf"
            download="Madhavi_Pawar_Resume.pdf"
            className="about-resume-button"
          >
            <Download size={15} />
            <span>Download Resume</span>
          </a>

          <h3>Madhavi Pawar</h3>

          <p>
            I am a Computer Engineering student passionate about
            data analytics, visualization and solving real-world
            problems through data.
          </p>

          <p>
            I enjoy exploring datasets, identifying patterns and
            transforming raw information into meaningful insights
            using Python, SQL and Power BI.
          </p>
        </motion.div>

        {/* Interests Card */}
        <motion.div
          className="about-interest-card glass-card"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <span className="about-role">WHAT I WORK WITH</span>

          <h3>My Interests</h3>

          <div className="interest-list">

            <div className="interest-item">
              <Code2 />
              <div>
                <strong>Programming</strong>
                <span>Python and SQL</span>
              </div>
            </div>

            <div className="interest-item">
              <Database />
              <div>
                <strong>Data Analysis</strong>
                <span>Data cleaning and exploration</span>
              </div>
            </div>

            <div className="interest-item">
              <BarChart3 />
              <div>
                <strong>Visualization</strong>
                <span>Power BI and Matplotlib</span>
              </div>
            </div>

          </div>
        </motion.div>

      </div>

      {/* Education */}
      <div className="education-section">

        <div className="education-heading">
          <span className="section-tag">MY ACADEMIC BACKGROUND</span>

          <h3>
            Education <span>& Qualifications</span>
          </h3>
        </div>

        <motion.div
          className="education-panel glass-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          {/* B.Tech */}
          <div className="education-row">

            <div className="education-icon">
              <GraduationCap size={28} />
            </div>

            <div className="education-details">
              <span className="education-level">UNDERGRADUATE</span>

              <h4>B.Tech – Computer Engineering</h4>

              <p>
                R. C. Patel Institute of Technology (RCPIT), Shirpur
              </p>

              <span className="education-date">
                <CalendarDays size={15} />
                Sep 2024 – Jun 2027
              </span>
            </div>

            <div className="education-score">
              <span>Current CGPA</span>
              <strong>8.20</strong>
              <small>/ 10</small>
            </div>

          </div>

          <div className="education-divider" />

          {/* Diploma */}
          <div className="education-row">

            <div className="education-icon">
              <Award size={28} />
            </div>

            <div className="education-details">
              <span className="education-level">DIPLOMA</span>

              <h4>Diploma – Computer Engineering</h4>

              <p>
                Sau Shantidevi Chavan Polytechnic, Chalisgaon
              </p>

              <span className="education-date">
                <CalendarDays size={15} />
                Sep 2021 – May 2024
              </span>
            </div>

            <div className="education-score">
              <span>Final Percentage</span>
              <strong>87.37</strong>
              <small>%</small>
            </div>

          </div>

        </motion.div>
      </div>

    </section>
  );
}
