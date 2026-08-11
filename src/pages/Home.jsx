import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (

    <div className="home">

      {/* HERO */}
      <section className="hero">

        <h1>Civic AI</h1>

        <h2>
          Smart Civic Complaint Management Powered by AI
        </h2>

        <p>
          A modern platform that enables citizens to report civic issues instantly,
          track their progress transparently, and ensure every complaint reaches
          the right authority through intelligent routing and automation.
        </p>

        <div className="button-group">

          <button onClick={() => navigate("/report")}>
            🚨 Report Issue
          </button>

          <button onClick={() => navigate("/track")}>
            🔍 Track Complaint
          </button>

          <button onClick={() => navigate("/officerlogin")}>
            🏢 Officer Login
          </button>

        </div>

      </section>


      {/* PROBLEM */}
      <section className="problem-section">

        <h2>Problems in Current Civic Systems</h2>

        <p className="section-subtext">
          Traditional complaint systems are inefficient, slow, and lack transparency.
          Citizens often struggle to get their issues resolved.
        </p>

        <div className="cards">

          <div className="card">
            <h3>❌ Incorrect Routing</h3>
            <p>
              Complaints frequently reach the wrong department, delaying resolution.
            </p>
          </div>

          <div className="card">
            <h3>❌ No Real-Time Tracking</h3>
            <p>
              Citizens have little to no visibility into complaint progress.
            </p>
          </div>

          <div className="card">
            <h3>❌ Duplicate Complaints</h3>
            <p>
              Same issues are reported multiple times due to lack of system intelligence.
            </p>
          </div>

          <div className="card">
            <h3>❌ Slow Resolution</h3>
            <p>
              Manual workflows and inefficiencies lead to delays in fixing issues.
            </p>
          </div>

        </div>

      </section>


      {/* ABOUT */}
      <section className="about-section">

        <h2>Why Civic AI?</h2>

        <p>
          Civic AI transforms how civic complaints are handled by introducing
          automation, intelligence, and transparency into the system.
        </p>

        <p>
          It bridges the gap between citizens and authorities by ensuring that
          every issue is categorized correctly, routed efficiently, and tracked
          in real-time.
        </p>

      </section>


      {/* FEATURES */}
      <section className="feature-section">

        <h2>How Civic AI Works</h2>

        <p className="section-subtext">
          A simple yet powerful workflow designed for speed, accuracy, and transparency.
        </p>

        <div className="cards">

          <div className="card">
            <h3>📸 Report Issue</h3>
            <p>
              Submit complaints with details, location, and optional images.
            </p>
          </div>

          <div className="card">
            <h3>🤖 AI Categorization</h3>
            <p>
              Automatically detects issue type using intelligent classification.
            </p>
          </div>

          <div className="card">
            <h3>🏢 Smart Routing</h3>
            <p>
              Routes complaints to the correct department instantly.
            </p>
          </div>

          <div className="card">
            <h3>📊 Live Tracking</h3>
            <p>
              Monitor complaint progress with real-time updates.
            </p>
          </div>

        </div>

      </section>


      {/* STATS */}
      <section className="stats">

        <h2>Platform Impact</h2>

        <div className="cards">

          <div className="card">
            <h1>50+</h1>
            <p>Issues Reported</p>
          </div>

          <div className="card">
            <h1>5+</h1>
            <p>Departments Connected</p>
          </div>

          <div className="card">
            <h1>80%</h1>
            <p>Resolution Efficiency</p>
          </div>

        </div>

      </section>


      {/* CTA */}
      <section className="cta-section">

        <h2>Be a Part of Smarter Governance</h2>

        <p>
          Your voice matters. Report issues, track progress, and contribute
          to building a cleaner, smarter, and more efficient city.
        </p>

        <button onClick={() => navigate("/report")}>
          🚀 Get Started Now
        </button>

      </section>


      {/* FOOTER */}
      <footer className="footer">

        <h3>Civic AI</h3>

        <p>
          Intelligent Civic Complaint Management System
        </p>

        <p>
          Built for transparency, efficiency, and citizen empowerment.
        </p>

        <p>
          © 2026 Civic AI. All Rights Reserved.
        </p>

      </footer>

    </div>
  );
}

export default Home;