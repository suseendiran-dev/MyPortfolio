import React, { useState } from 'react';
import { SiReact, SiNodedotjs, SiMongodb, SiJavascript, SiPython, SiGit, SiHtml5, SiCss3, SiTailwindcss, SiDjango, SiMysql, SiPostman, SiVercel, SiRender, SiExpress } from 'react-icons/si';
import { Code, Database, Globe, Terminal, Zap, Users } from 'lucide-react';

export default function Skills() {
  const [hoveredCategory, setHoveredCategory] = useState(null);

  const skillCategories = [
    {
      id: 'frontend',
      title: 'Frontend Development',
      icon: <Globe size={24} />,
      skills: [
        { name: 'React.js', level: 'Advanced', color: 'from-green-500 to-green-600' },
        { name: 'JavaScript', level: 'Advanced', color: 'from-green-500 to-green-600' },
        { name: 'HTML5', level: 'Advanced', color: 'from-green-500 to-green-600' },
        { name: 'CSS3', level: 'Advanced', color: 'from-green-500 to-green-600' },
        { name: 'Tailwind CSS', level: 'Intermediate', color: 'from-yellow-500 to-yellow-600', percentage: 80 }
      ]
    },
    {
      id: 'backend',
      title: 'Backend Development',
      icon: <Terminal size={24} />,
      skills: [
        { name: 'Node.js', level: 'Intermediate', color: 'from-yellow-500 to-yellow-600', percentage: 80 },
        { name: 'Express.js', level: 'Intermediate', color: 'from-yellow-500 to-yellow-600', percentage: 80 },
        { name: 'Python', level: 'Intermediate', color: 'from-yellow-500 to-yellow-600', percentage: 80 },
        { name: 'Django', level: 'Intermediate', color: 'from-yellow-500 to-yellow-600' }
      ]
    },
    {
      id: 'database',
      title: 'Database and Tools',
      icon: <Database size={24} />,
      skills: [
        { name: 'MongoDB', level: 'Intermediate', color: 'from-yellow-500 to-yellow-600', percentage: 80 },
        { name: 'MySQL', level: 'Intermediate', color: 'from-yellow-500 to-yellow-600', percentage: 80 },
        { name: 'Git & GitHub', level: 'Advanced', color: 'from-green-500 to-green-600' },
        { name: 'VS Code', level: 'Advanced', color: 'from-green-500 to-green-600' }
      ]
    },
    {
      id: 'deployment',
      title: 'Deployment and Testing',
      icon: <Zap size={24} />,
      skills: [
        { name: 'Vercel', level: 'Advanced', color: 'from-green-500 to-green-600' },
        { name: 'Render', level: 'Advanced', color: 'from-green-500 to-green-600' },
        { name: 'Postman', level: 'Intermediate', color: 'from-yellow-500 to-yellow-600' },
        { name: 'JWT Auth', level: 'Intermediate', color: 'from-yellow-500 to-yellow-600' }
      ]
    }
  ];

  const softSkills = [
    'Problem Solving',
    'Team Collaboration', 
    'Communication',
    'Adaptability',
    'Time Management',
    'Self-Learning'
  ];

  const getLevelColor = (level) => {
    switch(level) {
      case 'Advanced': return 'text-green-400 bg-green-400/20';
      case 'Intermediate': return 'text-yellow-400 bg-yellow-400/20';
      case 'Beginner': return 'text-red-400 bg-red-400/20';
      default: return 'text-gray-400 bg-gray-400/20';
    }
  };

  return (
    <section className="min-h-screen py-6 sm:py-8 px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 bg-slate-900">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-1 leading-tight pb-2">
            Skills and Expertise
          </h2>
          {/* Stylish Underline */}
          <div className="flex justify-center mb-4">
            <div className="relative">
              <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></div>
              <div className="absolute -left-2 -right-2 -top-1 -bottom-1 bg-gradient-to-r from-cyan-400/20 to-blue-500/20 rounded-full blur-sm"></div>
            </div>
          </div>
          <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto px-4">
            Technical skills and technologies I've learned and applied in real-world projects during my development journey.
          </p>
        </div>

        {/* Tech Stack Scrolling Logos */}
        <div className="mb-8 sm:mb-12" data-aos="fade-up" data-aos-delay="100">
          {/* Section Title */}
          <div className="text-center mb-6 sm:mb-8">
            <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
              Tech Stack
            </h3>
          </div>

          <div className="relative overflow-hidden bg-gradient-to-r from-slate-800/30 via-slate-900/50 to-slate-800/30 backdrop-blur-sm border border-slate-700/40 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl shadow-cyan-500/5">
            {/* Scrolling container */}
            <div className="relative flex overflow-hidden py-4">
              <div className="flex animate-scroll">
                {/* First set of logos */}
                <div className="flex items-center gap-6 sm:gap-10 lg:gap-14 mr-6 sm:mr-10 lg:mr-14">
                  {/* HTML5 */}
                  <div className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-24 lg:h-24 flex items-center justify-center bg-slate-800/60 rounded-2xl border border-orange-400/40 group-hover:border-orange-400/80 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-orange-400/25 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-orange-400/10 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <SiHtml5 className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-orange-400 relative z-10" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 group-hover:text-orange-400 transition-colors font-medium">HTML5</span>
                  </div>

                  {/* CSS3 */}
                  <div className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-24 lg:h-24 flex items-center justify-center bg-slate-800/60 rounded-2xl border border-blue-400/40 group-hover:border-blue-400/80 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-blue-400/25 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <SiCss3 className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-blue-400 relative z-10" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 group-hover:text-blue-400 transition-colors font-medium">CSS3</span>
                  </div>

                  {/* Tailwind CSS */}
                  <div className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-24 lg:h-24 flex items-center justify-center bg-slate-800/60 rounded-2xl border border-cyan-400/40 group-hover:border-cyan-400/80 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-cyan-400/25 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <SiTailwindcss className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-cyan-400 relative z-10" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 group-hover:text-cyan-400 transition-colors font-medium whitespace-nowrap">Tailwind CSS</span>
                  </div>

                  {/* JavaScript */}
                  <div className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-24 lg:h-24 flex items-center justify-center bg-slate-800/60 rounded-2xl border border-yellow-400/40 group-hover:border-yellow-400/80 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-yellow-400/25 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 to-yellow-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <SiJavascript className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-yellow-400 relative z-10" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 group-hover:text-yellow-400 transition-colors font-medium">JavaScript</span>
                  </div>

                  {/* Python */}
                  <div className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-24 lg:h-24 flex items-center justify-center bg-slate-800/60 rounded-2xl border border-blue-400/40 group-hover:border-blue-400/80 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-blue-400/25 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <SiPython className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-blue-400 relative z-10" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 group-hover:text-blue-400 transition-colors font-medium">Python</span>
                  </div>

                  {/* Django */}
                  <div className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-24 lg:h-24 flex items-center justify-center bg-slate-800/60 rounded-2xl border border-green-400/40 group-hover:border-green-400/80 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-green-400/25 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-green-400/10 to-green-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <SiDjango className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-green-400 relative z-10" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 group-hover:text-green-400 transition-colors font-medium">Django</span>
                  </div>

                  {/* React */}
                  <div className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-24 lg:h-24 flex items-center justify-center bg-slate-800/60 rounded-2xl border border-cyan-400/40 group-hover:border-cyan-400/80 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-cyan-400/25 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <SiReact className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-cyan-400 relative z-10" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 group-hover:text-cyan-400 transition-colors font-medium">React</span>
                  </div>

                  {/* Node.js */}
                  <div className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-24 lg:h-24 flex items-center justify-center bg-slate-800/60 rounded-2xl border border-green-400/40 group-hover:border-green-400/80 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-green-400/25 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-green-400/10 to-green-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <SiNodedotjs className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-green-400 relative z-10" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 group-hover:text-green-400 transition-colors font-medium">Node.js</span>
                  </div>

                  {/* Express */}
                  <div className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-24 lg:h-24 flex items-center justify-center bg-slate-800/60 rounded-2xl border border-slate-400/40 group-hover:border-slate-400/80 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-slate-400/25 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-slate-400/10 to-slate-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <SiExpress className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-slate-400 relative z-10" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 group-hover:text-slate-300 transition-colors font-medium">Express</span>
                  </div>

                  {/* MongoDB */}
                  <div className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-24 lg:h-24 flex items-center justify-center bg-slate-800/60 rounded-2xl border border-green-400/40 group-hover:border-green-400/80 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-green-400/25 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-green-400/10 to-green-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <SiMongodb className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-green-400 relative z-10" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 group-hover:text-green-400 transition-colors font-medium">MongoDB</span>
                  </div>

                  {/* MySQL */}
                  <div className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-24 lg:h-24 flex items-center justify-center bg-slate-800/60 rounded-2xl border border-blue-400/40 group-hover:border-blue-400/80 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-blue-400/25 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <SiMysql className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-blue-400 relative z-10" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 group-hover:text-blue-400 transition-colors font-medium">MySQL</span>
                  </div>

                  {/* Git */}
                  <div className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-24 lg:h-24 flex items-center justify-center bg-slate-800/60 rounded-2xl border border-orange-400/40 group-hover:border-orange-400/80 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-orange-400/25 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-orange-400/10 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <SiGit className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-orange-400 relative z-10" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 group-hover:text-orange-400 transition-colors font-medium">Git</span>
                  </div>

                  {/* Postman */}
                  <div className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-24 lg:h-24 flex items-center justify-center bg-slate-800/60 rounded-2xl border border-orange-400/40 group-hover:border-orange-400/80 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-orange-400/25 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-orange-400/10 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <SiPostman className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-orange-400 relative z-10" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 group-hover:text-orange-400 transition-colors font-medium">Postman</span>
                  </div>

                  {/* Vercel */}
                  <div className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-24 lg:h-24 flex items-center justify-center bg-slate-800/60 rounded-2xl border border-slate-400/40 group-hover:border-slate-400/80 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-slate-400/25 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-slate-400/10 to-slate-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <SiVercel className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-slate-400 relative z-10" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 group-hover:text-slate-300 transition-colors font-medium">Vercel</span>
                  </div>

                  {/* Render */}
                  <div className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-24 lg:h-24 flex items-center justify-center bg-slate-800/60 rounded-2xl border border-blue-400/40 group-hover:border-blue-400/80 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-blue-400/25 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <SiRender className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-blue-400 relative z-10" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 group-hover:text-blue-400 transition-colors font-medium">Render</span>
                  </div>
                </div>

                {/* Duplicate set for seamless scrolling */}
                <div className="flex items-center gap-6 sm:gap-10 lg:gap-14 mr-6 sm:mr-10 lg:mr-14">
                  {/* HTML5 */}
                  <div className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-24 lg:h-24 flex items-center justify-center bg-slate-800/60 rounded-2xl border border-orange-400/40 group-hover:border-orange-400/80 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-orange-400/25 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-orange-400/10 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <SiHtml5 className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-orange-400 relative z-10" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 group-hover:text-orange-400 transition-colors font-medium">HTML5</span>
                  </div>

                  {/* CSS3 */}
                  <div className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-24 lg:h-24 flex items-center justify-center bg-slate-800/60 rounded-2xl border border-blue-400/40 group-hover:border-blue-400/80 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-blue-400/25 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <SiCss3 className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-blue-400 relative z-10" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 group-hover:text-blue-400 transition-colors font-medium">CSS3</span>
                  </div>

                  {/* Tailwind CSS */}
                  <div className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-24 lg:h-24 flex items-center justify-center bg-slate-800/60 rounded-2xl border border-cyan-400/40 group-hover:border-cyan-400/80 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-cyan-400/25 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <SiTailwindcss className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-cyan-400 relative z-10" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 group-hover:text-cyan-400 transition-colors font-medium whitespace-nowrap">Tailwind CSS</span>
                  </div>

                  {/* JavaScript */}
                  <div className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-24 lg:h-24 flex items-center justify-center bg-slate-800/60 rounded-2xl border border-yellow-400/40 group-hover:border-yellow-400/80 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-yellow-400/25 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 to-yellow-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <SiJavascript className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-yellow-400 relative z-10" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 group-hover:text-yellow-400 transition-colors font-medium">JavaScript</span>
                  </div>

                  {/* Python */}
                  <div className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-24 lg:h-24 flex items-center justify-center bg-slate-800/60 rounded-2xl border border-blue-400/40 group-hover:border-blue-400/80 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-blue-400/25 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <SiPython className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-blue-400 relative z-10" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 group-hover:text-blue-400 transition-colors font-medium">Python</span>
                  </div>

                  {/* Django */}
                  <div className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-24 lg:h-24 flex items-center justify-center bg-slate-800/60 rounded-2xl border border-green-400/40 group-hover:border-green-400/80 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-green-400/25 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-green-400/10 to-green-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <SiDjango className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-green-400 relative z-10" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 group-hover:text-green-400 transition-colors font-medium">Django</span>
                  </div>

                  {/* React */}
                  <div className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-24 lg:h-24 flex items-center justify-center bg-slate-800/60 rounded-2xl border border-cyan-400/40 group-hover:border-cyan-400/80 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-cyan-400/25 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <SiReact className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-cyan-400 relative z-10" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 group-hover:text-cyan-400 transition-colors font-medium">React</span>
                  </div>

                  {/* Node.js */}
                  <div className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-24 lg:h-24 flex items-center justify-center bg-slate-800/60 rounded-2xl border border-green-400/40 group-hover:border-green-400/80 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-green-400/25 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-green-400/10 to-green-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <SiNodedotjs className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-green-400 relative z-10" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 group-hover:text-green-400 transition-colors font-medium">Node.js</span>
                  </div>

                  {/* Express */}
                  <div className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-24 lg:h-24 flex items-center justify-center bg-slate-800/60 rounded-2xl border border-slate-400/40 group-hover:border-slate-400/80 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-slate-400/25 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-slate-400/10 to-slate-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <SiExpress className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-slate-400 relative z-10" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 group-hover:text-slate-300 transition-colors font-medium">Express</span>
                  </div>

                  {/* MongoDB */}
                  <div className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-24 lg:h-24 flex items-center justify-center bg-slate-800/60 rounded-2xl border border-green-400/40 group-hover:border-green-400/80 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-green-400/25 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-green-400/10 to-green-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <SiMongodb className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-green-400 relative z-10" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 group-hover:text-green-400 transition-colors font-medium">MongoDB</span>
                  </div>

                  {/* MySQL */}
                  <div className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-24 lg:h-24 flex items-center justify-center bg-slate-800/60 rounded-2xl border border-blue-400/40 group-hover:border-blue-400/80 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-blue-400/25 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <SiMysql className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-blue-400 relative z-10" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 group-hover:text-blue-400 transition-colors font-medium">MySQL</span>
                  </div>

                  {/* Git */}
                  <div className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-24 lg:h-24 flex items-center justify-center bg-slate-800/60 rounded-2xl border border-orange-400/40 group-hover:border-orange-400/80 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-orange-400/25 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-orange-400/10 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <SiGit className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-orange-400 relative z-10" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 group-hover:text-orange-400 transition-colors font-medium">Git</span>
                  </div>

                  {/* Postman */}
                  <div className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-24 lg:h-24 flex items-center justify-center bg-slate-800/60 rounded-2xl border border-orange-400/40 group-hover:border-orange-400/80 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-orange-400/25 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-orange-400/10 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <SiPostman className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-orange-400 relative z-10" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 group-hover:text-orange-400 transition-colors font-medium">Postman</span>
                  </div>

                  {/* Vercel */}
                  <div className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-24 lg:h-24 flex items-center justify-center bg-slate-800/60 rounded-2xl border border-slate-400/40 group-hover:border-slate-400/80 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-slate-400/25 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-slate-400/10 to-slate-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <SiVercel className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-slate-400 relative z-10" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 group-hover:text-slate-300 transition-colors font-medium">Vercel</span>
                  </div>

                  {/* Render */}
                  <div className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-24 lg:h-24 flex items-center justify-center bg-slate-800/60 rounded-2xl border border-blue-400/40 group-hover:border-blue-400/80 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-blue-400/25 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <SiRender className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-blue-400 relative z-10" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 group-hover:text-blue-400 transition-colors font-medium">Render</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Gradient overlays for smooth fade */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-slate-900 to-transparent z-10"></div>
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-slate-900 to-transparent z-10"></div>
          </div>
        </div>

        {/* Technical Skills */}
        <div className="mb-8 sm:mb-12">
          <h3 className="text-xl sm:text-2xl font-bold text-slate-200 mb-6 sm:mb-8 text-center" data-aos="fade-up" data-aos-delay="150">Technical Skills</h3>
          
          {/* Categorized Skills Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
            {skillCategories.map((category, categoryIdx) => (
              <div
                key={category.id}
                className="group relative bg-gradient-to-br from-slate-800/40 to-slate-900/60 backdrop-blur-sm border border-slate-700/50 rounded-2xl sm:rounded-3xl p-4 sm:p-6 hover:border-cyan-400/30 transition-all duration-500 hover:shadow-xl hover:shadow-cyan-500/10"
                onMouseEnter={() => setHoveredCategory(category.id)}
                onMouseLeave={() => setHoveredCategory(null)}
                data-aos="fade-up" 
                data-aos-delay={200 + (categoryIdx * 100)}
              >
                {/* Category Header with Icon */}
                <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-slate-700/50">
                  <div className="relative">
                    <div className="p-2 sm:p-3 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-xl sm:rounded-2xl border border-cyan-500/30">
                      <div className="text-cyan-400">{category.icon}</div>
                    </div>
                    {/* Icon glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-xl sm:rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md"></div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-lg sm:text-xl font-bold text-slate-200 group-hover:text-white transition-colors break-words">
                      {category.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-500">
                      {category.skills.length} skills
                    </p>
                  </div>
                </div>

                {/* Skills Grid for Category */}
                <div className="grid grid-cols-1 gap-3 sm:gap-4">
                  {category.skills.map((skill, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3 sm:p-4 bg-slate-800/30 rounded-xl sm:rounded-2xl border border-slate-700/30 hover:bg-slate-700/40 hover:border-slate-600/50 transition-all duration-300 group/skill hover:shadow-lg hover:shadow-cyan-500/10"
                    >
                      <div className="flex items-center gap-2 sm:gap-4 flex-1 min-w-0">
                        {/* Skill Icon/Indicator */}
                        <div className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full flex-shrink-0 ${
                          skill.level === 'Advanced' ? 'bg-green-400' :
                          skill.level === 'Intermediate' ? 'bg-yellow-400' : 'bg-red-400'
                        } shadow-lg ${
                          skill.level === 'Advanced' ? 'shadow-green-400/50' :
                          skill.level === 'Intermediate' ? 'shadow-yellow-400/50' : 'shadow-red-400/50'
                        } group-hover/skill:animate-pulse`}></div>
                        
                        {/* Skill Name */}
                        <div className="flex-1 min-w-0">
                          <h5 className="font-semibold text-slate-300 group-hover/skill:text-white transition-colors text-sm sm:text-base break-words">
                            {skill.name}
                          </h5>
                        </div>
                      </div>

                      {/* Progress Section */}
                      <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
                        {/* Circular Progress - Always visible with responsive sizing */}
                        <div className="relative w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14">
                          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                            {/* Background circle */}
                            <path
                              d="M18 2.0845a 15.9155 15.9155 0 0 1 0 31.831a 15.9155 15.9155 0 0 1 0 -31.831"
                              fill="none"
                              stroke="rgb(51 65 85)"
                              strokeWidth="2.5"
                              className="opacity-30"
                            />
                            {/* Progress circle with animation */}
                            <path
                              d="M18 2.0845a 15.9155 15.9155 0 0 1 0 31.831a 15.9155 15.9155 0 0 1 0 -31.831"
                              fill="none"
                              stroke={
                                skill.level === 'Advanced' ? 'url(#gradient-advanced)' :
                                skill.level === 'Intermediate' ? 'url(#gradient-intermediate)' : 
                                'url(#gradient-beginner)'
                              }
                              strokeWidth="2.5"
                              strokeDasharray={`${
                                skill.percentage || (
                                skill.level === 'Advanced' ? 90 :
                                skill.level === 'Intermediate' ? 70 : 50
                              )
                              }, 100`}
                              className="transition-all duration-1000 ease-out drop-shadow-sm"
                              strokeLinecap="round"
                            />
                            {/* Gradient definitions */}
                            <defs>
                              <linearGradient id="gradient-advanced" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="rgb(34 197 94)" />
                                <stop offset="100%" stopColor="rgb(16 185 129)" />
                              </linearGradient>
                              <linearGradient id="gradient-intermediate" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="rgb(234 179 8)" />
                                <stop offset="100%" stopColor="rgb(245 158 11)" />
                              </linearGradient>
                              <linearGradient id="gradient-beginner" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="rgb(239 68 68)" />
                                <stop offset="100%" stopColor="rgb(220 38 38)" />
                              </linearGradient>
                            </defs>
                          </svg>
                          
                          {/* Center content */}
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="flex items-baseline justify-center">
                              {/* Percentage number */}
                              <span className={`text-xs sm:text-sm lg:text-base font-bold leading-none ${
                                skill.level === 'Advanced' ? 'text-green-400' :
                                skill.level === 'Intermediate' ? 'text-yellow-400' : 'text-red-400'
                              }`}>
                                {skill.percentage || (skill.level === 'Advanced' ? 90 : skill.level === 'Intermediate' ? 70 : 50)}
                              </span>
                              {/* Percentage symbol */}
                              <span className={`text-xs sm:text-sm lg:text-base font-bold leading-none ${
                                skill.level === 'Advanced' ? 'text-green-400/70' :
                                skill.level === 'Intermediate' ? 'text-yellow-400/70' : 'text-red-400/70'
                              }`}>
                                %
                              </span>
                            </div>
                          </div>
                          
                          {/* Animated pulse ring */}
                          <div className={`absolute inset-0 rounded-full opacity-0 group-hover/skill:opacity-100 transition-opacity duration-300 ${
                            skill.level === 'Advanced' ? 'bg-green-400/10' :
                            skill.level === 'Intermediate' ? 'bg-yellow-400/10' : 'bg-red-400/10'
                          } animate-ping`}></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Professional Skills */}
        <div className="mb-6 sm:mb-8" data-aos="fade-up" data-aos-delay="200">
          <h3 className="text-xl sm:text-2xl font-bold text-slate-200 mb-4 sm:mb-6 text-center">Professional Skills</h3>
          <div className="max-w-md mx-auto px-4 sm:max-w-none">
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:justify-center gap-3 sm:gap-3">
              {softSkills.map((skill, idx) => (
                <div 
                  key={idx} 
                  className="group relative bg-gradient-to-r from-slate-800/80 to-slate-700/80 backdrop-blur-sm border border-slate-600 rounded-full px-3 sm:px-4 lg:px-6 py-3 sm:py-3 hover:from-cyan-500/20 hover:to-blue-500/20 hover:border-cyan-400/50 transition-all duration-300 text-center"
                  data-aos="fade-up" 
                  data-aos-delay={250 + (idx * 25)}
                >
                  <span className="text-slate-300 text-xs sm:text-sm font-medium group-hover:text-white transition-colors block">
                    {skill}
                  </span>
                  {/* Subtle glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
