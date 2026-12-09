
import React from "react";
import {
  Code2, Database, BarChart3, FileSpreadsheet,
  ChartPie, GitBranch, Terminal, Table
} from "lucide-react";
import { motion } from "framer-motion";

const skillGroups = [
  {
    title: "Programming & Analysis",
    skills: [
      { name: "Python", icon: Code2 },
      { name: "Pandas", icon: Table },
      { name: "NumPy", icon: ChartPie },
      { name: "Matplotlib", icon: BarChart3 },
      { name: "Seaborn", icon: BarChart3 }
    ]
  },
  {
    title: "Database & Querying",
    skills: [
      { name: "SQL", icon: Database },
      { name: "MySQL", icon: Database },
      { name: "MongoDB", icon: Database }
    ]
  },
  {
    title: "Visualization & Tools",
    skills: [
      { name: "Power BI", icon: BarChart3 },
      { name: "Excel", icon: FileSpreadsheet },
      { name: "Streamlit", icon: Terminal },
      { name: "Git & GitHub", icon: GitBranch }
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="section-intro">
        <span className="section-tag">MY TECHNICAL TOOLKIT</span>
        <h2 className="section-heading">
          Skills & <span>Technologies</span>
        </h2>
        <p className="section-subtitle">
          Tools and technologies I use to analyze, understand and visualize data.
        </p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <motion.div
            className="skill-card glass-card"
            key={group.title}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
          >
            <h3>{group.title}</h3>

            <div className="skill-items">
              {group.skills.map((skill) => {
                const Icon = skill.icon;

                return (
                  <div className="skill-item" key={skill.name}>
                    <Icon size={23} />
                    <span>{skill.name}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
