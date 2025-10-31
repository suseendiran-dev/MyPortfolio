import React, { useState } from 'react';
import { GraduationCap, Calendar, MapPin, Award, BookOpen, CheckCircle } from 'lucide-react';

export default function Education() {
  const [hoveredCard, setHoveredCard] = useState(null);

  const education = [
    {
      id: 1,
      degree: "M.Sc. in Computer Science",
      shortDegree: "M.Sc. Computer Science",
      institution: "SRM University",
      period: "2023 - 2025",
      graduationDate: "May 2025",
      location: "Chennai, Tamil Nadu",
      cgpa: "9.5",
      maxCgpa: "10.0",
      status: "Completed",
      type: "Masters",
      highlights: [
        "Specialized in Full-Stack Development",
        "Advanced Data Structures & Algorithms",
        "Machine Learning & AI Fundamentals",
        "Software Engineering Principles"
      ],
      color: "from-cyan-500 to-blue-600"
    },
    {
      id: 2,
      degree: "B.Sc. in Physics",
      shortDegree: "B.Sc. Physics",
      institution: "Sri Sankara Arts & Science College",
      period: "2020 - 2023",
      graduationDate: "May 2023",
      location: "Kanchipuram, Tamil Nadu",
      cgpa: "8.11",
      maxCgpa: "10.0",
      status: "Completed",
      type: "Bachelors",
      highlights: [
        "Strong Mathematical Foundation",
        "Analytical & Problem-Solving Skills",
        "Research Methodology",
        "Scientific Computing"
      ],
      color: "from-purple-500 to-pink-600"
    }
  ];

  const certifications = [
    {
      title: "MERN Stack Development",
      provider: "Error Makes Clever",
      year: "2024",
      type: "Full-Stack Development",
      skills: ["MongoDB", "Express.js", "React.js", "Node.js"],
      icon: <BookOpen size={20} />,
      color: "from-green-500 to-emerald-600"
    },
    {
      title: "Real World Analytics",
      provider: "Power BI Workshop",
      year: "2024",
      type: "Data Analytics",
      skills: ["Data Visualization", "Business Intelligence"],
      icon: <Award size={20} />,
      color: "from-orange-500 to-red-600"
    }
  ];

  return (
    <section className="min-h-screen py-6 sm:py-8 px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 bg-slate-900">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-1 leading-tight pb-2">
            Education and Learning
          </h2>
          {/* Stylish Underline */}
          <div className="flex justify-center mb-4">
            <div className="relative">
              <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></div>
              <div className="absolute -left-2 -right-2 -top-1 -bottom-1 bg-gradient-to-r from-cyan-400/20 to-blue-500/20 rounded-full blur-sm"></div>
            </div>
          </div>
          <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto px-4">
            Academic journey and continuous learning through formal education and professional certifications
          </p>
        </div>

        {/* Education Timeline */}
        <div className="mb-8 sm:mb-12">
          <h3 className="text-xl sm:text-2xl font-bold text-slate-200 mb-6 sm:mb-8 text-center" data-aos="fade-up" data-aos-delay="100">Academic Background</h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {education.map((edu, idx) => (
              <div
                key={edu.id}
                className="group bg-gradient-to-br from-slate-800/40 to-slate-900/60 backdrop-blur-sm border border-slate-700/50 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 hover:border-cyan-400/30 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10"
                onMouseEnter={() => setHoveredCard(edu.id)}
                onMouseLeave={() => setHoveredCard(null)}
                data-aos="fade-up" 
                data-aos-delay={150 + (idx * 100)}
              >
                {/* Status Badge */}
                <div className="absolute top-4 sm:top-6 right-4 sm:right-6">
                  <span className="bg-green-500/20 text-green-400 border border-green-500/30 px-2 sm:px-4 py-1 sm:py-2 rounded-full text-xs sm:text-sm font-semibold">
                    {edu.status}
                  </span>
                </div>

                {/* Main Content */}
                <div className="space-y-6">
                  {/* Degree Info Section */}
                  <div>
                    <div className="mb-2 sm:mb-3">
                      <span className="text-xs sm:text-sm font-medium text-slate-400 uppercase tracking-wider">
                        {edu.type} Degree
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-2 break-words">
                      {edu.degree}
                    </h3>
                    <p className="text-base sm:text-lg text-cyan-400 font-semibold mb-3 sm:mb-4 break-words">{edu.institution}</p>
                    
                    <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-4 text-slate-400 text-xs sm:text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar size={14} className="sm:w-4 sm:h-4" />
                        <span>{edu.period}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={14} className="sm:w-4 sm:h-4" />
                        <span className="break-words">{edu.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* CGPA Progress Bar - Bottom Section */}
                  <div className="border-t border-slate-700/50 pt-6">
                    <div className="w-full max-w-sm mx-auto">
                      {/* CGPA Progress Bar */}
                      <div className="mb-3">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium text-slate-300">CGPA</span>
                          <span className="text-sm font-bold text-white">{edu.cgpa}/{edu.maxCgpa}</span>
                        </div>
                        <div className="w-full bg-slate-700/50 rounded-full h-4 overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-1000 ease-out relative"
                            style={{ width: `${(parseFloat(edu.cgpa) / parseFloat(edu.maxCgpa)) * 100}%` }}
                          >
                            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/50 to-blue-400/50 rounded-full animate-pulse"></div>
                          </div>
                        </div>
                        <div className="flex justify-between text-xs text-slate-500 mt-1">
                          <span>0</span>
                          <span>{edu.maxCgpa}</span>
                        </div>
                      </div>
                      
                      <div className="text-center">
                        <p className="text-slate-400 text-xs sm:text-sm">Graduated</p>
                        <p className="text-cyan-400 font-semibold text-sm sm:text-base">{edu.graduationDate}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications Section */}
        <div data-aos="fade-up" data-aos-delay="300">
          <h3 className="text-xl sm:text-2xl font-bold text-slate-200 mb-8 sm:mb-12 text-center">Professional Certifications</h3>
          
          <div className="grid md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
            {certifications.map((cert, idx) => (
              <div
                key={idx}
                className="group bg-gradient-to-br from-slate-800/40 to-slate-900/60 backdrop-blur-sm border border-slate-700/50 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:border-cyan-400/30 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10"
                data-aos="fade-up" 
                data-aos-delay={400 + (idx * 100)}
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-3 gap-2">
                      <div className="flex-1 min-w-0">
                        <h4 className="text-lg sm:text-xl font-bold text-white break-words">
                          {cert.title}
                        </h4>
                        <p className="text-cyan-400 font-medium text-sm sm:text-base break-words">{cert.provider}</p>
                        <p className="text-xs sm:text-sm text-slate-500">{cert.type} • {cert.year}</p>
                      </div>
                      <CheckCircle className="text-slate-500 group-hover:text-cyan-400 transition-colors flex-shrink-0" size={18} />
                    </div>
                    
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {cert.skills.map((skill, sidx) => (
                        <span
                          key={sidx}
                          className="px-2 sm:px-3 py-1 bg-slate-700/50 text-slate-300 text-xs rounded-full border border-slate-600 group-hover:border-slate-500 transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
