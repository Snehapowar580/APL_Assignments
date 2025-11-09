import React from "react";

const Profile = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
        alignItems: "center",
        backgroundColor: "#f0f0f0",
        boxSizing: "border-box",
        paddingTop: "40px",
        paddingBottom: "40px",
      }}
    >
      <div
        style={{
          border: "2px solid #333",
          borderRadius: "12px",
          padding: "30px",
          width: "80%",
          maxWidth: "700px",
          backgroundColor: "#fff",
          boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
          boxSizing: "border-box",
        }}
      >
        <h1 style={{ textAlign: "center", marginBottom: "10px" }}>Sneha Powar</h1>
        <p style={{ textAlign: "center", marginBottom: "20px" }}>
          Mob: 1234567890 | snehapowar@gmail.com | linkedin.com/in/sneha-powar
        </p>

        <h2>About Me</h2>
        <p>
          I am passionate about data analysis and full-stack development using MERN.
          I enjoy building projects that combine AI/ML with real-world applications.
          Currently, I am enhancing my skills in Compiler Design, Network Security,
          and Data Science while working on practical projects.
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


        {/* ===== Education ===== */}
        <h2>Education</h2>
        <div style={{ marginBottom: "15px" }}>
          <p><strong>Bachelor of Engineering (BE) – Computer Science & Engineering</strong></p>
          <p>DY Patil College of Engineering and Technology, Kolhapur</p>
          <p>CGPA: 8.6</p>
        </div>

        <div style={{ marginBottom: "15px" }}>
          <p><strong>Diploma – Computer Engineering</strong></p>
          <p>DY Patil Polytechnic, Kolhapur</p>
          <p>Percentage: 82.71%</p>
        </div>

        <div style={{ marginBottom: "15px" }}>
          <p><strong>SSC</strong></p>
          <p>Jeevan Kalyan Education Society, Kolhapur</p>
          <p>Percentage: 85.60%</p>
        </div>

        {/* ===== Certifications ===== */}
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

export default Profile;
