import React from 'react';
import './Certifications.css';

const Certifications = () => {
  const certs = [
    { title: "Python for Beginners", platform: "Simplilearn" },
    { title: "HTML", platform: "Simplilearn" },
    { title: "CSS Complete Course for Beginners", platform: "Udemy" },
    { title: "Java Programming for Beginners", platform: "Simplilearn" },
    { title : "Python Development Internship", platform: "CodeAlpha"},
    {title : "C-for everyone", platform:"Coursera"},
    { title : "JavaScript", platform:"Simplilearn"},
    { title: "Embedded Systems with IoT Internship", platform: "NSIC Hyderabad" },
    { title: "Micro Certification", platform: "ServiceNow" },
    { title: "Certified System Administrator Certificate", platform: "ServiceNow" }
  ];

  return (
    <section id="certifications" className="certifications-section" data-aos="fade-up">
      <h2>My Certifications</h2>
      <div className="certs-grid">
        {certs.map((cert, index) => (
          <div className="cert-card" key={index}>
            <h3>{cert.title}</h3>
            <p>{cert.platform}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
