import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import InteractiveBackground from './components/InteractiveBackground';
import Home from './pages/Home';
import Experience from './pages/Experience';
import Projects from './pages/Projects';
import Skills from './pages/Skills';
import Education from './pages/Education';
import Contact from './pages/Contact';
import { Github, Linkedin, Mail } from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';

function App() {
  const [showContact, setShowContact] = useState(false);

  const openContact = () => {
    setShowContact(true);
    window.scrollTo(0, 0);
  };

  const closeContact = () => {
    setShowContact(false);
  };

  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: 'ease-out-quad',
      once: true,
      offset: 50,
      delay: 0,
      anchorPlacement: 'top-bottom',
      mirror: false,
      disable: false,
      startEvent: 'DOMContentLoaded'
    });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white relative">
      <InteractiveBackground />
      {/* Only show Navbar when not on Contact page */}
      {!showContact && <Navbar />}

      {/* Show Contact page or main portfolio sections */}
      {showContact ? (
        <Contact onBack={closeContact} />
      ) : (
        <>
          {/* All sections on one page */}
          <div id="home">
            <Home onGetInTouch={openContact} />
          </div>
          <div id="experience">
            <Experience onGetInTouch={openContact} />
          </div>
          <div id="projects">
            <Projects />
          </div>
          <div id="skills">
            <Skills />
          </div>
          <div id="education">
            <Education />
          </div>

          <footer className="py-12 px-6 border-t border-slate-800">
            <div className="max-w-7xl mx-auto text-center">
              <p className="text-slate-400 mb-4">
                Let's build something amazing together
              </p>
              <div className="flex justify-center gap-6 mb-6">
                <a href="https://github.com/Suseendiran001" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors">
                  <Github size={24} />
                </a>
                <a href="https://linkedin.com/in/suseendiran-r" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors">
                  <Linkedin size={24} />
                </a>
                <a href="mailto:suseendiran001@gmail.com" className="text-slate-400 hover:text-cyan-400 transition-colors">
                  <Mail size={24} />
                </a>
              </div>
              <button
                onClick={openContact}
                className="relative px-6 py-2 bg-cyan-500 text-white rounded-full font-medium transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/30 overflow-hidden group mb-6"
              >
                <span className="relative z-10">Contact Me</span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-600 transform translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300"></div>
              </button>
              <p className="text-slate-500 text-sm">
                © 2025 Suseendiran R
              </p>
              <p className="text-slate-500 text-sm">Crafted with passion and code.</p>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}

export default App;
