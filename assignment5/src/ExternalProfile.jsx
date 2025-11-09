import React from "react";
import "./Profile.css";

const ExternalProfile = () => {
  return (
    <div className="container">
      <div className="card">
        <h1>Sneha Powar</h1>
        <p className="center">Mob: 1234567890 | snehapowar@gmail.com | linkedin.com/in/sneha-powar</p>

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
  );
};

export default ExternalProfile;
