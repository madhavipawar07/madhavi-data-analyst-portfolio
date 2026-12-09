import React from "react";
import { Award, Medal, ExternalLink } from "lucide-react";

const certifications = [
  {
    title: "AWS with Python",
    organization: "Capgemini",
    type: "Certification",
  },
  {
    title: "Microsoft Certified: Power BI Data Analyst Associate",
    organization: "Microsoft",
    type: "Certification",
  },
  {
    title: "Postman API Fundamentals Student Expert",
    organization: "Postman",
    type: "Certification",
  },
  {
    title: "NASA Space Apps Challenge 2025",
    organization: "Participant – Sandip University, Nashik",
    type: "Participation",
  },
  {
    title: "INNOVO'25 National Hackathon",
    organization: "Participant – SSGMCE Shegaon",
    type: "Participation",
  },
];

function Certifications() {
  return (
    <section id="certifications" className="section-container section-space">

      <p className="eyebrow">LEARNING & RECOGNITION</p>

      <h2 className="section-title">
        Certifications & <span className="gradient-text">Achievements.</span>
      </h2>

      <div className="certifications-grid">

        {certifications.map((item, index) => (
          <div className="glass-card certification-card" key={index}>

            <div className="certificate-icon">
              {item.type === "Certification" ? (
                <Award size={28} />
              ) : (
                <Medal size={28} />
              )}
            </div>

            <div>
              <span className="eyebrow">{item.type}</span>
              <h3>{item.title}</h3>
              <p>{item.organization}</p>
            </div>

          </div>
        ))}

      </div>

      <div className="achievement-card glass-card">
        <h3>My Achievements</h3>
        <ul>
          <li>Completed multiple data analysis projects using Python, SQL and Power BI.</li>
          <li>Strengthened analytical thinking through data cleaning, exploration and insight generation.</li>
          <li>Built end-to-end dashboards analyzing real-world datasets with 100K+ records.</li>
        </ul>
      </div>

    </section>
  );
}

export default Certifications;
