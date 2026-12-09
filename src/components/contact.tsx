
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Github,
  Linkedin,
  Send,
  MapPin
} from "lucide-react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio Contact from ${name}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:madhavippawar2004@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-intro">
        <span className="section-tag">LET'S CONNECT</span>

        <h2 className="section-heading">
          Get In <span>Touch</span>
        </h2>

        <p className="section-subtitle">
          Have a project, opportunity or idea?
          I'd love to hear from you.
        </p>
      </div>

      <div className="contact-grid">
        {/* Contact Information */}
        <motion.div
          className="contact-info glass-card"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="contact-illustration">
            <Mail size={75} strokeWidth={1.1} />
            <div className="envelope-glow" />
          </div>

          <h3>Let's Start a Conversation</h3>

          <p>
            I'm always interested in connecting with people,
            discussing ideas and exploring new opportunities.
            Feel free to reach out!
          </p>

          <a
            href="mailto:madhavippawar2004@gmail.com"
            className="contact-detail"
          >
            <Mail size={19} />
            <span>madhavippawar2004@gmail.com</span>
          </a>

          <div className="contact-detail">
            <MapPin size={19} />
            <span>Maharashtra, India</span>
          </div>

          <div className="contact-socials">
            <a
              href="https://github.com/madhavipawar07"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github />
            </a>

            <a
              href="https://www.linkedin.com/in/madhavi-pawar-51492b32a/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin />
            </a>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          className="contact-form glass-card"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3>Send Me a Message</h3>

          <label htmlFor="contact-name">Your Name</label>
          <input
            id="contact-name"
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label htmlFor="contact-email">Your Email</label>
          <input
            id="contact-email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="contact-message">Your Message</label>
          <textarea
            id="contact-message"
            placeholder="Write your message..."
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />

          <button type="submit" className="primary-btn">
            Send Message <Send size={17} />
          </button>
        </motion.form>
      </div>
    </section>
  );
}
