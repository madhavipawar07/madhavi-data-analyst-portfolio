
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Database, BarChart3, Wallet, Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Ola Data Analytics Dashboard",
    category: "Power BI",
    icon: BarChart3,
    number: "01",
    description:
      "Analyzed 100K+ ride records using SQL and Power BI to identify booking trends, customer patterns and business insights.",
    tools: ["SQL", "MySQL", "Power BI"],
    github: "https://github.com/madhavipawar07"
  },
  {
    title: "Banking Domain Data Analysis",
    category: "Python",
    icon: Database,
    number: "02",
    description:
      "Performed exploratory data analysis on a banking dataset containing 3,000 records using Python, SQL and Power BI.",
    tools: ["Python", "SQL", "Power BI"],
    github: "https://github.com/madhavipawar07"
  },
  {
    title: "Expense Tracker",
    category: "Python",
    icon: Wallet,
    number: "03",
    description:
      "Developed an expense tracking application to record expenses, calculate spending and visualize financial information.",
    tools: ["Python", "Flask", "SQLite", "Matplotlib"],
    github: "https://github.com/madhavipawar07"
  }
];

const filters = ["All", "SQL", "Power BI", "Python"];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) =>
          project.tools.includes(activeFilter)
        );

  return (
    <section id="projects" className="projects-section">
      <div className="section-intro">
        <span className="section-tag">WHAT I'VE BUILT</span>
        <h2 className="section-heading">
          Featured <span>Projects</span>
        </h2>
        <p className="section-subtitle">
          Practical projects where I turn data into useful information.
        </p>
      </div>

      <div className="project-filters">
        {filters.map((filter) => (
          <button
            key={filter}
            className={activeFilter === filter ? "filter-btn active" : "filter-btn"}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project, index) => {
          const Icon = project.icon;

          return (
            <motion.article
              className="project-card glass-card"
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
            >
              <div className="project-preview">
                <span className="project-number">{project.number}</span>
                <Icon size={70} strokeWidth={1.1} />
                <div className="preview-chart">
                  {[35, 65, 45, 85, 55, 95, 70].map((height, i) => (
                    <span key={i} style={{ height: `${height}%` }} />
                  ))}
                </div>
              </div>

              <div className="project-info">
                <span className="project-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-tools">
                  {project.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  View GitHub Profile <Github size={16} />
                  <ExternalLink size={14} />
                </a>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
