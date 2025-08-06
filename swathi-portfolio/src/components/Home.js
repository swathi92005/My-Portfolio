import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <section id="home" className="home-section">
      <div className="home-container">
        <div className="home-left">
          <img
            src="/swathi-profile.jpg"
            alt="Swathi Penmatsa"
            className="profile-pic"
          />
        </div>
        <div className="home-right">
          <h1>Hello, I'm <span>Penmatsa Swathi</span></h1>
          <h2>Aspiring Embedded Systems & Web Developer</h2>
          <p>
            Passionate about creating smart solutions using electronics and modern web technologies.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Home;
