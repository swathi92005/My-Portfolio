import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-section" data-aos="fade-up">
      <div className="about-container">
        <h2>About Me</h2>
        <p>
          I'm <strong>Penmatsa Swathi</strong>, a final-year B.Tech student in <strong>Electronics and Communication Engineering</strong> at Ramachandra College of Engineering.
        </p>
        <p>
          I have a strong interest in <span className="highlight">Embedded Systems</span>, <span className="highlight">IoT</span>, and <span className="highlight">Web Development</span>. I enjoy working on real-world projects that blend hardware with modern software.
        </p>
        <p>
          I completed my Intermediate at <strong>Sri Chaitanya Junior College, Eluru</strong> and my schooling at <strong>Z.P.P. High School, Kovvali</strong>.
        </p>
      </div>
    </section>
  );
};

export default About;
