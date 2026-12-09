
import React from "react";
import { motion } from "framer-motion";
import { Cloud, Server, Database, Code2 } from "lucide-react";

const services = [
  "Amazon S3",
  "Amazon EC2",
  "AWS Lambda",
  "API Gateway",
  "Amazon RDS",
  "DynamoDB",
  "Amazon SNS",
  "Amazon EventBridge"
];

export default function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="section-intro">
        <span className="section-tag">MY JOURNEY</span>
        <h2 className="section-heading">
          Experience & <span>Training</span>
        </h2>
        <p className="section-subtitle">
          My learning journey and practical exposure to cloud technologies.
        </p>
      </div>

      <div className="timeline">
        <motion.div
          className="timeline-card glass-card"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="timeline-icon">
            <Cloud size={30} />
          </div>

          <div className="timeline-content">
            <span className="timeline-tag">CLOUD TECHNOLOGY</span>
            <h3>AWS Trainee</h3>
            <h4>AWS Cloud Training</h4>

            <p>
              Gained hands-on learning experience with AWS cloud services
              and explored how cloud technologies can be used to develop,
              deploy and manage applications.
            </p>

            <div className="experience-highlights">
              <div><Server size={17} /> Cloud Infrastructure</div>
              <div><Database size={17} /> Cloud Storage & Databases</div>
              <div><Code2 size={17} /> Serverless Applications</div>
            </div>

            <h4 className="services-title">Technologies Explored</h4>

            <div className="experience-tools">
              {services.map((service) => (
                <span key={service}>{service}</span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
