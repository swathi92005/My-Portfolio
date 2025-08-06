import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Header from './components/Header';
import Home from './components/Home';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import './App.css';

function App() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true }); // Initialize animation
  }, []);

  return (
    <div>
      <Header />
      <Home />
      <About />
      <Projects />
      <Skills />
      <Certifications />
      <Contact />
      {/* Contact section can go here next */}
    </div>
  );
}

export default App;
