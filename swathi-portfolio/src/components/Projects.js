import React from 'react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: "Smart Lighting System",
      description: "Controls auditorium lights automatically using IR sensors and Arduino.",
      tech: ["Arduino", "IR Sensors", "C", "Embedded C"]
    },
    {
      title: "Blood Donation Management System",
      description: "A full-stack app for managing blood donors and requests.",
      tech: ["React", "Node.js", "MongoDB"]
    },
    {
      title: "Voice Assistant",
      description: "A desktop assistant built with Python for voice commands.",
      tech: ["Python", "pyttsx3", "speechRecognition"]
    },
    {
      title: "Fire/Gas Detection System",
      description: "Detects gas/fire and alerts with a buzzer.",
      tech: ["Arduino", "MQ Sensor", "Buzzer"]
    },
    {
    title: "Basic Calculator",
    description: "A simple responsive calculator built using HTML, CSS, and JavaScript with support for basic arithmetic operations.",
    tech: ["HTML", "CSS", "JavaScript"]
    },
    {
      title: "IoT Door Unlock",
      description: "Unlocks doors using keypad and RFID via NodeMCU.",
      tech: ["IoT", "NodeMCU", "RFID"]
    },
    {
      title: "Car Craze Website",
      description: "A responsive website to display car models.",
      tech: ["HTML", "CSS", "JavaScript"]
    }
  ];

  return (
    <section id="projects" className="projects-section" data-aos="fade-up">
      <h2>My Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index} data-aos="zoom-in">
            <h3>{project.title}</h3>
            <p className="description">{project.description}</p>
            <div className="tech-tags">
              {project.tech.map((techItem, idx) => (
                <span className="tech-badge" key={idx}>{techItem}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
