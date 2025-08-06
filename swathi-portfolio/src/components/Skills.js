import React from 'react';
import './Skills.css';

const Skills = () => {
  const skills = [
    { name: "Python", logo: "https://img.icons8.com/color/48/python.png" },
    { name: "C", logo: "https://img.icons8.com/color/48/c-programming.png" },
    { name: "JavaScript", logo: "https://img.icons8.com/color/48/javascript--v1.png" },
    { name: "HTML", logo: "https://img.icons8.com/color/48/html-5--v1.png" },
    { name: "CSS", logo: "https://img.icons8.com/color/48/css3.png" },
    { name: "React", logo: "https://img.icons8.com/color/48/react-native.png" },
    { name: "Node.js", logo: "https://img.icons8.com/color/48/nodejs.png" },
    { name: "MongoDB", logo: "https://img.icons8.com/color/48/mongodb.png" },
    { name: "Arduino", logo: "https://img.icons8.com/color/48/arduino.png" },
    { name: "Embedded Systems", logo: "https://img.icons8.com/fluency/48/chip.png" },
    { name: "ServiceNow", logo: "https://i.postimg.cc/Kv3W3R3g/servicenow-logo.png" },
  ];

  return (
    <section id="skills" className="skills-section" data-aos="fade-up">
      <h2>My Skills</h2>
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-badge" key={index}>
            <img src={skill.logo} alt={skill.name} className="skill-icon" />
            {skill.name}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
