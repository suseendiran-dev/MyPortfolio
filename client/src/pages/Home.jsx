import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import profileImage from '../assets/Profile.jpg';

export default function Home({ onGetInTouch }) {
  const [currentTitle, setCurrentTitle] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const titles = [
    'MERN Stack Expert',
    'Full Stack Developer',
    'UI/UX Enthusiast'
  ];

  useEffect(() => {
    const typeSpeed = isDeleting ? 50 : 100;
    const currentFullTitle = titles[currentIndex];

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (currentTitle.length < currentFullTitle.length) {
          setCurrentTitle(currentFullTitle.slice(0, currentTitle.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000); // Pause before deleting
        }
      } else {
        if (currentTitle.length > 0) {
          setCurrentTitle(currentTitle.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentIndex((prevIndex) => (prevIndex + 1) % titles.length);
        }
      }
    }, typeSpeed);

    return () => clearTimeout(timer);
  }, [currentTitle, currentIndex, isDeleting]);

  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20 relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Animated Network Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Network Nodes */}
        <div className="absolute top-20 left-10 w-2 h-2 bg-cyan-400 rounded-full animate-pulse opacity-60"></div>
        <div className="absolute top-40 right-20 w-3 h-3 bg-blue-500 rounded-full animate-bounce opacity-50"></div>
        <div className="absolute bottom-32 left-1/4 w-2 h-2 bg-purple-400 rounded-full animate-ping opacity-40"></div>
        <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-cyan-300 rounded-full animate-pulse opacity-70"></div>
        <div className="absolute bottom-40 right-10 w-3 h-3 bg-blue-400 rounded-full animate-bounce opacity-60"></div>
        <div className="absolute top-1/2 left-16 w-2 h-2 bg-purple-300 rounded-full animate-ping opacity-50"></div>

        {/* Floating Network Lines */}
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="lineGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#06b6d4', stopOpacity: 0.3 }} />
              <stop offset="100%" style={{ stopColor: '#3b82f6', stopOpacity: 0.1 }} />
            </linearGradient>
            <linearGradient id="lineGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#8b5cf6', stopOpacity: 0.2 }} />
              <stop offset="100%" style={{ stopColor: '#06b6d4', stopOpacity: 0.1 }} />
            </linearGradient>
          </defs>

          {/* Animated connection lines */}
          <line x1="5%" y1="20%" x2="25%" y2="60%" stroke="url(#lineGradient1)" strokeWidth="1" opacity="0.4">
            <animate attributeName="opacity" values="0.1;0.6;0.1" dur="3s" repeatCount="indefinite" />
          </line>
          <line x1="80%" y1="30%" x2="25%" y2="60%" stroke="url(#lineGradient2)" strokeWidth="1" opacity="0.3">
            <animate attributeName="opacity" values="0.1;0.5;0.1" dur="4s" repeatCount="indefinite" />
          </line>
          <line x1="70%" y1="50%" x2="90%" y2="80%" stroke="url(#lineGradient1)" strokeWidth="1" opacity="0.3">
            <animate attributeName="opacity" values="0.2;0.6;0.2" dur="2.5s" repeatCount="indefinite" />
          </line>
          <line x1="10%" y1="70%" x2="30%" y2="40%" stroke="url(#lineGradient2)" strokeWidth="1" opacity="0.4">
            <animate attributeName="opacity" values="0.1;0.7;0.1" dur="3.5s" repeatCount="indefinite" />
          </line>
          <line x1="60%" y1="20%" x2="80%" y2="70%" stroke="url(#lineGradient1)" strokeWidth="1" opacity="0.2">
            <animate attributeName="opacity" values="0.1;0.4;0.1" dur="4.5s" repeatCount="indefinite" />
          </line>
        </svg>

        {/* Moving particles */}
        <div className="absolute top-1/4 left-0 w-1 h-1 bg-cyan-400 rounded-full animate-float-horizontal opacity-50"></div>
        <div className="absolute top-3/4 right-0 w-1 h-1 bg-blue-400 rounded-full animate-float-horizontal-reverse opacity-40"></div>
        <div className="absolute bottom-1/4 left-1/2 w-1 h-1 bg-purple-400 rounded-full animate-float-vertical opacity-60"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 flex items-center justify-center min-h-[80vh] px-2 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 md:gap-12 lg:gap-16 items-center w-full">

          {/* Left Content */}
          <div className="text-center lg:text-left animate-fade-in order-2 lg:order-1" data-aos="fade-up" data-aos-delay="100">
            <div className="mb-4 sm:mb-6" data-aos="fade-up" data-aos-delay="150">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
                <span className="text-slate-300 text-2xl sm:text-2xl md:text-3xl lg:text-4xl font-playwrite">Hello.. I am</span>
              </h1>
              <h1 className="text-5xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight whitespace-nowrap">
                <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent font-cursive">Suseendiran R</span>
              </h1>
            </div>

            <p className="text-lg sm:text-xl md:text-2xl text-cyan-400 mb-4 sm:mb-6 font-medium min-h-[2rem] sm:min-h-[2.5rem] flex items-center justify-center lg:justify-start" data-aos="fade-up" data-aos-delay="200">
              <span className="typing-text">
                {currentTitle}
                <span className="animate-pulse">|</span>
              </span>
            </p>

            <p className="text-sm sm:text-base lg:text-lg text-slate-400 mb-6 sm:mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0" data-aos="fade-up" data-aos-delay="250">
              Passionate full-stack developer specializing in building scalable web applications with modern technologies.
              Experienced in creating seamless user experiences and robust backend architectures.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mb-6 sm:mb-8 justify-center lg:justify-start" data-aos="fade-up" data-aos-delay="300">
              <button
                onClick={onGetInTouch}
                className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 text-sm sm:text-base font-medium cursor-pointer"
              >
                <Mail size={16} className="sm:w-5 sm:h-5" />
                Get in Touch
              </button>
              <a href="https://github.com/Suseendiran001" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-slate-700 rounded-lg hover:bg-slate-600 transition-all duration-300 text-sm sm:text-base font-medium">
                <Github size={16} className="sm:w-5 sm:h-5" />
                GitHub
              </a>
              <a href="https://linkedin.com/in/suseendiran-r" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-slate-700 rounded-lg hover:bg-slate-600 transition-all duration-300 text-sm sm:text-base font-medium">
                <Linkedin size={16} className="sm:w-5 sm:h-5" />
                LinkedIn
              </a>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 text-slate-400 text-sm justify-center lg:justify-start mb-6 sm:mb-8 px-4 sm:px-0" data-aos="fade-up" data-aos-delay="350">
              <div className="flex items-center justify-center lg:justify-start gap-2 break-all">
                <Mail size={16} className="flex-shrink-0" />
                <span className="text-xs sm:text-sm break-all">suseendiran001@gmail.com</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <Phone size={16} className="flex-shrink-0" />
                <span className="text-xs sm:text-sm">+91 8525964455</span>
              </div>
            </div>
          </div>

          {/* Right Content - Profile Picture */}
          <div className="flex justify-center relative order-1 lg:order-2 mb-6 lg:mb-0" data-aos="fade-up" data-aos-delay="125">
            {/* Neon Cyberpunk Profile Container */}
            <div className="relative group">

              {/* Cyberpunk Background Grid */}
              <div className="absolute inset-0 w-80 h-80 sm:w-96 sm:h-96 md:w-[28rem] md:h-[28rem] lg:w-[32rem] lg:h-[32rem] xl:w-[36rem] xl:h-[36rem]">
                {/* Circuit grid pattern */}
                <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 400 400">
                  <defs>
                    <pattern id="circuitGrid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                      <rect x="0" y="0" width="40" height="40" fill="none" stroke="rgba(34, 197, 94, 0.1)" strokeWidth="0.5"/>
                      <line x1="20" y1="0" x2="20" y2="40" stroke="rgba(34, 197, 94, 0.15)" strokeWidth="0.5"/>
                      <line x1="0" y1="20" x2="40" y2="20" stroke="rgba(34, 197, 94, 0.15)" strokeWidth="0.5"/>
                      <circle cx="20" cy="20" r="1" fill="rgba(34, 197, 94, 0.3)" className="animate-pulse"/>
                    </pattern>
                  </defs>
                  <rect width="400" height="400" fill="url(#circuitGrid)" />
                </svg>

                {/* Neon circuit paths */}
                <div className="absolute top-12 left-8 w-24 h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent opacity-60"></div>
                <div className="absolute top-12 left-32 w-px h-16 bg-gradient-to-b from-transparent via-emerald-400 to-transparent opacity-60"></div>
                <div className="absolute top-28 left-32 w-20 h-px bg-gradient-to-r from-emerald-400 via-cyan-400 to-transparent opacity-60"></div>

                <div className="absolute bottom-16 right-12 w-20 h-px bg-gradient-to-l from-transparent via-cyan-400 to-transparent opacity-60"></div>
                <div className="absolute bottom-16 right-32 w-px h-12 bg-gradient-to-t from-transparent via-cyan-400 to-transparent opacity-60"></div>
                <div className="absolute bottom-28 right-32 w-16 h-px bg-gradient-to-l from-cyan-400 via-blue-400 to-transparent opacity-60"></div>

                {/* Glowing nodes */}
                <div className="absolute top-12 left-8 w-2 h-2 bg-emerald-400 rounded-full shadow-lg shadow-emerald-400/50 animate-pulse"></div>
                <div className="absolute top-28 left-52 w-1.5 h-1.5 bg-cyan-400 rounded-full shadow-md shadow-cyan-400/50 animate-ping"></div>
                <div className="absolute bottom-16 right-12 w-2 h-2 bg-blue-400 rounded-full shadow-lg shadow-blue-400/50 animate-pulse"></div>
                <div className="absolute bottom-28 right-48 w-1.5 h-1.5 bg-purple-400 rounded-full shadow-md shadow-purple-400/50 animate-bounce"></div>

                {/* Data streams */}
                <div className="absolute top-1/4 left-1/5 w-px h-8 bg-gradient-to-b from-emerald-400/80 via-cyan-400/60 to-transparent animate-pulse opacity-70"></div>
                <div className="absolute top-2/3 right-1/4 w-px h-6 bg-gradient-to-t from-blue-400/80 via-purple-400/60 to-transparent animate-ping opacity-70"></div>
                <div className="absolute bottom-1/3 left-1/3 w-px h-10 bg-gradient-to-b from-cyan-400/80 via-emerald-400/60 to-transparent animate-bounce opacity-70"></div>
              </div>

              {/* Neon Frame Base */}
              <div className="absolute inset-16 sm:inset-20 md:inset-24 lg:inset-28 xl:inset-32 bg-gradient-to-br from-slate-900/95 via-slate-800/90 to-slate-900/95 backdrop-blur-xl rounded-2xl border-2 border-emerald-400/30 shadow-2xl shadow-emerald-400/20">
                {/* Inner neon borders */}
                <div className="absolute inset-2 border border-cyan-400/25 rounded-xl"></div>
                <div className="absolute inset-4 border border-blue-400/20 rounded-lg"></div>

                {/* Corner circuit nodes */}
                <div className="absolute top-3 left-3 w-3 h-3 bg-emerald-400 rounded-full shadow-sm shadow-emerald-400/60 animate-pulse"></div>
                <div className="absolute top-3 right-3 w-3 h-3 bg-cyan-400 rounded-full shadow-sm shadow-cyan-400/60 animate-ping"></div>
                <div className="absolute bottom-3 left-3 w-3 h-3 bg-blue-400 rounded-full shadow-sm shadow-blue-400/60 animate-bounce"></div>
                <div className="absolute bottom-3 right-3 w-3 h-3 bg-purple-400 rounded-full shadow-sm shadow-purple-400/60 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              </div>

              {/* Main Profile Container with Cyberpunk Frame */}
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[28rem] lg:h-[28rem] xl:w-[32rem] xl:h-[32rem] flex items-center justify-center">

                {/* Layered neon glow effects */}
                <div className="absolute inset-20 sm:inset-24 md:inset-28 lg:inset-32 xl:inset-36 bg-gradient-to-br from-emerald-400/20 to-cyan-400/20 rounded-full blur-3xl transform translate-x-1 translate-y-1 shadow-2xl shadow-emerald-400/30"></div>
                <div className="absolute inset-16 sm:inset-20 md:inset-24 lg:inset-28 xl:inset-32 bg-gradient-to-br from-cyan-400/15 to-blue-500/15 rounded-full blur-2xl transform translate-x-0.5 translate-y-0.5 shadow-xl shadow-cyan-400/20"></div>
                <div className="absolute inset-12 sm:inset-16 md:inset-20 lg:inset-24 xl:inset-28 bg-gradient-to-br from-blue-500/10 to-purple-600/10 rounded-full blur-xl shadow-lg shadow-blue-400/15"></div>

                {/* Cyberpunk Master Frame */}
                <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 xl:w-96 xl:h-96">

                  {/* Outer neon frame */}
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/30 via-cyan-400/25 to-blue-500/30 rounded-full p-2 shadow-2xl shadow-emerald-400/40 border-2 border-emerald-400/50">
                    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-800 rounded-full relative overflow-hidden border border-slate-700/80">

                      {/* Circuit pattern overlay */}
                      <div className="absolute inset-0 opacity-30">
                        <svg className="w-full h-full" viewBox="0 0 100 100">
                          <defs>
                            <pattern id="cyberCircuit" x="0" y="0" width="15" height="15" patternUnits="userSpaceOnUse">
                              <path d="M5,0 L5,10 M0,5 L10,5" stroke="rgba(34, 197, 94, 0.2)" strokeWidth="0.3" fill="none"/>
                              <circle cx="5" cy="5" r="0.8" fill="none" stroke="rgba(6, 182, 212, 0.25)" strokeWidth="0.3"/>
                            </pattern>
                          </defs>
                          <rect width="100" height="100" fill="url(#cyberCircuit)" />
                        </svg>
                      </div>

                      {/* Profile Image Container */}
                      <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-gradient-to-r from-emerald-400/50 via-cyan-400/40 to-blue-500/50">
                        <img
                          src={profileImage}
                          alt="Suseendiran R"
                          className="w-full h-full object-cover transition-all duration-700 group-hover:brightness-110"
                        />

                        {/* Cyberpunk overlay effects */}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-emerald-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                        {/* Neon scan line */}
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-400/30 to-transparent h-8 animate-scan-slow opacity-60"></div>

                        {/* Corner circuit connections */}
                        <div className="absolute top-2 left-2 w-3 h-3 border-l border-t border-emerald-400/80"></div>
                        <div className="absolute top-2 right-2 w-3 h-3 border-r border-t border-cyan-400/80"></div>
                        <div className="absolute bottom-2 left-2 w-3 h-3 border-l border-b border-blue-400/80"></div>
                        <div className="absolute bottom-2 right-2 w-3 h-3 border-r border-b border-purple-400/80"></div>

                        {/* Floating data particles */}
                        <div className="absolute top-4 left-4 w-1.5 h-1.5 bg-emerald-400/70 rounded-full animate-pulse opacity-90"></div>
                        <div className="absolute top-6 right-6 w-1 h-1 bg-cyan-400/80 rounded-full animate-ping opacity-80"></div>
                        <div className="absolute bottom-6 left-6 w-1.5 h-1.5 bg-blue-400/70 rounded-full animate-bounce opacity-70"></div>
                        <div className="absolute bottom-4 right-4 w-1 h-1 bg-purple-400/80 rounded-full animate-pulse opacity-85" style={{ animationDelay: '0.5s' }}></div>
                      </div>

                      {/* Cyberpunk floating elements */}
                      <div className="absolute top-6 left-6 w-2 h-2 bg-emerald-300/50 rounded-full blur-sm animate-float-slow opacity-80"></div>
                      <div className="absolute top-8 right-8 w-1.5 h-1.5 bg-cyan-300/60 rounded-full blur-sm animate-pulse opacity-70"></div>
                      <div className="absolute bottom-8 left-8 w-2 h-2 bg-blue-300/50 rounded-full blur-sm animate-bounce opacity-60"></div>
                      <div className="absolute bottom-6 right-6 w-1.5 h-1.5 bg-purple-300/60 rounded-full blur-sm animate-ping opacity-75"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ambient Cyberpunk Particles */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute w-2 h-2 bg-emerald-400/30 rounded-full top-20 left-20 animate-float-slow opacity-70 blur-sm"></div>
                <div className="absolute w-1.5 h-1.5 bg-cyan-400/30 rounded-full bottom-24 right-24 animate-float-reverse-slow opacity-60 blur-sm"></div>
                <div className="absolute w-2 h-2 bg-blue-400/30 rounded-full top-1/3 right-16 animate-ping opacity-80 blur-sm"></div>
                <div className="absolute w-1.5 h-1.5 bg-purple-400/30 rounded-full bottom-1/3 left-16 animate-bounce opacity-65 blur-sm"></div>
                <div className="absolute w-1 h-1 bg-emerald-300/25 rounded-full top-1/2 left-1/4 animate-pulse opacity-90 blur-sm"></div>
                <div className="absolute w-1.5 h-1.5 bg-cyan-300/25 rounded-full top-3/4 right-1/4 animate-float-slow opacity-75 blur-sm"></div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
