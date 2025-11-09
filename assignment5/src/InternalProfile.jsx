import React from "react";

const InternalProfile = () => {
  return (
    <>
      <style>{`
        body, html {
          margin: 0;
          padding: 0;
          font-family: Arial, sans-serif;
          background-color: #f0eef0; /* light pink */
        }

        .container {
          min-height: 100vh;
          display: flex;
          justify-content: center; /* horizontal center */
          align-items: center;     /* vertical center */
          padding: 20px;
        }

        .card {
          border: 3px solid #d02066ff;
          border-radius: 15px;
          padding: 30px;
          width: 90%;
          max-width: 650px;
          background-color: #ecc9d6ff;
          box-shadow: 0 8px 25px rgba(216,27,96,0.3);
          box-sizing: border-box;
        }

        h1 {
          text-align: center;
          color: #af175eff;
          margin-bottom: 10px;
        }

        p.center {
          text-align: center;
          margin-bottom: 20px;
          font-weight: 500;
        }

        h2 {
          color: #0b3418;
          margin-top: 20px;
          margin-bottom: 10px;
        }

        ul {
          margin-left: 20px;
        }

        @media (max-width: 768px) {
          .card {
            padding: 20px;
          }
        }
      `}</style>

      <div className="container">
        <div className="card">
          <h1>Sneha Powar</h1>
          <p className="center">
            Mob: 1234567890 | snehapowar@gmail.com | linkedin.com/in/sneha-powar
          </p>

          <h2>Career Objective</h2>
          <p>
            A dedicated Computer Science Engineering student pursuing B.Tech, passionate about learning new
            technologies and solving problems, seeking to work in an organization that allows me to apply my
            academic knowledge, gain experience, and develop my career.
          </p>

          <h2>Skills</h2>
          <ul>
            <li>React.js, MongoDB</li>
            <li>Python</li>
            <li>HTML & CSS, Bootstrap</li>
            <li>Data Analysis & Visualization (Power BI, Excel)</li>
          </ul>

          <h2>Projects</h2>
          <ul>
            <li>Doctor Appointment Scheduler (MERN Stack)</li>
            <li>Vegetable Sales Forecasting (Flask + Prophet)</li>
            <li>Cosmetic Shop Management (Power-BI)</li>
          </ul>

          <h2>Education</h2>
          <p><strong>Bachelor of Engineering (BE) – Computer Science & Engineering</strong></p>
          <p>DY Patil College of Engineering and Technology, Kolhapur</p>
          <p>CGPA: 8.6</p>

          <p><strong>Diploma – Computer Engineering</strong></p>
          <p>DY Patil Polytechnic, Kolhapur</p>
          <p>Percentage: 82.71%</p>

          <p><strong>SSC</strong></p>
          <p>Jeevan Kalyan Education Society, Kolhapur</p>
          <p>Percentage: 85.60%</p>

          <h2>Certifications</h2>
          <ul>
            <li>Data Analysis and Visualization with Power BI (Microsoft)</li>
            <li>Introduction to Artificial Intelligence (AI) – Coursera</li>
            <li>Python Essential1- CISCO</li>
          </ul>

          <h2>Languages Known</h2>
          <p>Hindi</p>
          <p>Marathi</p>
          <p>English</p>
        </div>
      </div>
    </>
  );
};

export default InternalProfile;
