
import React from "react";
import {
  Activity,
  Database,
  Code2,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";

function Dashboard() {
  return (
    <section id="home" className="dashboard-home">

      <div className="dashboard-welcome">
        <div>
          <span className="dashboard-eyebrow">
            PERSONAL DATA COMMAND CENTER / 001
          </span>

          <h1>
            Welcome back,
            <br />
            <span>Madhavi.</span>
          </h1>

          <p>
            Exploring data. Discovering patterns.
            Creating meaningful insights.
          </p>
        </div>

        <div className="welcome-icon">
          <Activity size={45} />
          <span>DATA ANALYST</span>
        </div>
      </div>

      <div className="dashboard-section-heading">
        <div>
          <span>01 / PERFORMANCE</span>
          <h2>My Analytics Overview</h2>
        </div>
        <span className="live-indicator">
          <i /> SYSTEM ACTIVE
        </span>
      </div>

      <div className="overview-grid">

        <div className="overview-card">
          <div className="overview-icon blue">
            <Database />
          </div>
          <span>DATA ANALYZED</span>
          <h2>100K+</h2>
          <p>Ride records explored</p>
        </div>

        <div className="overview-card">
          <div className="overview-icon green">
            <Code2 />
          </div>
          <span>TECHNICAL STACK</span>
          <h2>Python + SQL</h2>
          <p>Core analytical tools</p>
        </div>

        <div className="overview-card">
          <div className="overview-icon purple">
            <TrendingUp />
          </div>
          <span>PROJECTS</span>
          <h2>03</h2>
          <p>Featured portfolio projects</p>
        </div>

      </div>

      <div className="dashboard-content-grid">

        <div className="dashboard-panel">
          <div className="panel-heading">
            <div>
              <span>02 / PROFESSIONAL PROFILE</span>
              <h3>About My Journey</h3>
            </div>
            <ArrowUpRight />
          </div>

          <p>
            I'm Madhavi Pawar, a Computer Engineering student
            passionate about data analysis, SQL, Python and
            interactive business intelligence dashboards.
          </p>

          <a href="#about" className="panel-link">
            Explore my journey →
          </a>
        </div>

        <div className="dashboard-panel accent-panel">
          <span>CORE EXPERTISE</span>
          <h2>DATA</h2>
          <h2>DRIVEN.</h2>
          <p>Turning complex information into actionable insights.</p>
        </div>

      </div>

      <div className="dashboard-footer">
        <span>MADHAVI.OS © 2026</span>
        <span>BUILT WITH CURIOSITY & CODE</span>
      </div>

    </section>
  );
}

export default Dashboard;
