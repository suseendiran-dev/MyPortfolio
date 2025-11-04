import React, { useState } from 'react';
import { Briefcase, MapPin, Calendar, Code, Award, Building2, Users, TrendingUp } from 'lucide-react';

export default function Experience({ onGetInTouch }) {
  const [selectedExp, setSelectedExp] = useState(0);

  const experiences = [
    {
      id: 1,
      company: "CEITCS",
      role: "MERN Stack Developer Intern",
      period: "March 2025 – October 2025",
      duration: "7 months",
      location: "Chennai, Tamil Nadu",
      type: "Full-time Internship",
      technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "JavaScript", "Git", "JWT Authentication"],
      responsibilities: [
        "Developed scalable full-stack web applications using MERN stack with focus on responsive design and user experience",
        "Built an Employee Management System (EMS) automating HR workflows including employee onboarding, document verification, and role-based access control",
        "Created static websites and product showcase platform with interactive demos and cross-device responsive design"
      ],
      achievements: [
        "Successfully built EMS with automated HR workflows",
        "Successfully completed multiple website development projects"
      ]
    },
    {
      id: 2,
      company: "SHIASH INFO SOLUTIONS",
      role: "Python Full Stack Intern",
      period: "December 2024 – February 2025",
      duration: "3 months",
      location: "Chennai, Tamil Nadu",
      type: "Full-time Internship",
      technologies: ["Python", "Django", "MySQL", "HTML5", "CSS3", "JavaScript", "Bootstrap"],
      responsibilities: [
        "Built responsive web applications using Django framework",
        "Designed and implemented MySQL database schemas",
        "Created dynamic user interfaces with modern web technologies",
        "Optimized database queries for better application performance"
      ],
      achievements: [
        "Successfully completed assigned project",
        "Assisted with various tasks across the development process"
      ]
    }
  ];

  const totalProjects = 3;
  const totalExperience = 10;

  return (
    <section className="min-h-screen py-6 sm:py-8 px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 bg-slate-900">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12" data-aos="fade-up">
          <div className="flex items-center justify-center gap-3 mb-1">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent leading-tight pb-2">
              Work Experience
            </h2>
          </div>
          {/* Stylish Underline */}
          <div className="flex justify-center mb-4">
            <div className="relative">
              <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></div>
              <div className="absolute -left-2 -right-2 -top-1 -bottom-1 bg-gradient-to-r from-cyan-400/20 to-blue-500/20 rounded-full blur-sm"></div>
            </div>
          </div>
          <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto px-4">
            {totalExperience} months of hands-on experience building scalable web applications and working with modern technologies.
          </p>
          
          {/* Summary Stats */}
          <div className="flex justify-center gap-6 sm:gap-8 mt-6 sm:mt-8" data-aos="fade-up" data-aos-delay="100">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-cyan-400">{totalExperience}</div>
              <div className="text-xs sm:text-sm text-slate-500">Months</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-cyan-400">{experiences.length}</div>
              <div className="text-xs sm:text-sm text-slate-500">Companies</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-cyan-400">{totalProjects}</div>
              <div className="text-xs sm:text-sm text-slate-500">Projects</div>
            </div>
          </div>
        </div>

        {/* Experience Cards */}
        <div className="space-y-6 sm:space-y-8">
          {experiences.map((exp, idx) => (
            <div key={exp.id} className="bg-slate-800/50 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 border border-slate-700 hover:border-cyan-500/50 transition-all duration-300" data-aos="fade-up" data-aos-delay={150 + (idx * 100)}>
              
              {/* Company Header */}
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6 sm:mb-8">
                <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-4 lg:mb-0">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-slate-700 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                    <Building2 className="text-cyan-400" size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-cyan-400 mb-1 break-words">{exp.role}</h3>
                    <p className="text-base sm:text-lg lg:text-xl text-slate-200 font-semibold mb-2">{exp.company}</p>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-slate-400 text-xs sm:text-sm">
                      <div className="flex items-center gap-1">
                        <MapPin size={14} className="sm:w-4 sm:h-4" />
                        <span className="truncate">{exp.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar size={14} className="sm:w-4 sm:h-4" />
                        <span>{exp.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-left lg:text-right">
                  <div className="text-sm sm:text-base text-cyan-400 font-medium mb-1">{exp.period}</div>
                  <div className="text-xs sm:text-sm text-slate-400">{exp.type}</div>
                </div>
              </div>

              {/* Technologies */}
              <div className="mb-6 sm:mb-8">
                <div className="flex items-center gap-2 mb-3 sm:mb-4">
                  <Code className="text-cyan-400" size={18} />
                  <h4 className="text-base sm:text-lg font-semibold text-slate-200">Technologies Used</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, i) => (
                    <span key={i} className="px-2.5 sm:px-3 py-1 bg-slate-700 text-slate-300 rounded-md sm:rounded-lg text-xs sm:text-sm border border-slate-600">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Responsibilities and Achievements */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                {/* Responsibilities - Left Side */}
                <div>
                  <div className="flex items-center gap-2 mb-3 sm:mb-4">
                    <Users className="text-cyan-400" size={18} />
                    <h4 className="text-base sm:text-lg font-semibold text-slate-200">Key Responsibilities</h4>
                  </div>
                  <ul className="space-y-2.5 sm:space-y-3">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-start gap-2.5 sm:gap-3 text-slate-300">
                        <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-1.5 sm:mt-2 flex-shrink-0"></div>
                        <span className="text-sm sm:text-base leading-relaxed">{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Achievements - Right Side */}
                <div>
                  <div className="flex items-center gap-2 mb-3 sm:mb-4">
                    <Award className="text-cyan-400" size={18} />
                    <h4 className="text-base sm:text-lg font-semibold text-slate-200">Key Achievements</h4>
                  </div>
                  <div className="space-y-2.5 sm:space-y-3">
                    {exp.achievements.map((achievement, i) => (
                      <div key={i} className="flex items-start gap-2.5 sm:gap-3 p-2.5 sm:p-3 bg-slate-700/30 rounded-lg">
                        <TrendingUp className="text-green-400 mt-0.5 flex-shrink-0" size={14} />
                        <span className="text-slate-300 text-xs sm:text-sm leading-relaxed">{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-8 sm:mt-12">
          <div className="bg-slate-800/30 rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-slate-700">
            <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-slate-200">
              Interested in Working Together?
            </h3>
            <p className="text-sm sm:text-base text-slate-400 mb-4 sm:mb-6 max-w-lg mx-auto px-2">
              I'm always open to discussing new opportunities and challenging projects.
            </p>
            <button 
              onClick={onGetInTouch}
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-2.5 sm:py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-300 font-medium text-sm sm:text-base"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
