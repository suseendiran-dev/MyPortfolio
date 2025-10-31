import React, { useState } from 'react';
import { Code, ExternalLink, Github, Calendar, Users, Award, Filter, Globe, Shield, ShoppingCart, GraduationCap } from 'lucide-react';


export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');


  const categories = ['All', 'Healthcare', 'E-commerce', 'Education'];


  const projects = [
    {
      id: 1,
      title: "Healthcare Management System",
      category: "Healthcare",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Twilio", "Nodemailer", "Multer", "bcrypt"],
      company: "Personal Project",
      duration: "2 months",
      status: "Completed",
      demoLink: "https://healthcare-management-system-hms.vercel.app",
      image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      description: "Healthcare platform with patient management, appointment booking and medical record management for doctors and patients.",
      features: [
        "Built JWT-based authentication for Admin, Doctor, and Patient role management",
        "Automated appointment SMS and email notifications using Twilio and Nodemailer",
        "Secure medical records with encrypted file uploads and RESTful API integration"
      ],
      icon: Shield
    },
    {
      id: 2,
      title: "Cartify – Online Shopping System",
      category: "E-commerce",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Redux", "Stripe"],
      company: "Personal Project",
      duration: "4 months",
      status: "Completed",
      demoLink: "https://cartify-ecommerce-store.vercel.app",
      image: "https://images.unsplash.com/photo-1556742111-a301076d9d18?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      description: "E-commerce platform with multi-category product catalog, secure authentication, shopping cart and secure online payments.",
      features: [
        "Multi-category product catalog with advanced search and filtering features",
        "Redux state management for cart, wishlist, and order tracking workflows",
        "Integrated Stripe payment gateway and admin dashboard for order management"
      ],
      icon: ShoppingCart
    },
    {
      id: 3,
      title: "Student - Alumni Network Portal",
      category: "Education",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io", "Multer"],
      company: "Personal Project",
      duration: "6 months",
      status: "Completed",
      demoLink: "https://studentdiary-frontend.vercel.app",
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      description: "Academic portal that connects students, teachers and alumni with secure authentication, academic resources, and community forum.",
      features: [
        "Role-based system with authentication for students, faculty, and alumni access",
        "Assignment submissions with automated GPA calculations and grade tracking",
        "Real-time community forum using Socket.io and task management board"
      ],
      icon: GraduationCap
    }
  ];


  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);


  const getStatusColor = (status) => {
    switch(status) {
      case 'Completed': return 'bg-green-100 text-green-700 border-green-200';
      case 'In Progress': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };


  return (
    <section className="min-h-screen py-6 sm:py-8 px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 bg-slate-900">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-1 leading-tight pb-2">
            Projects
          </h2>
          {/* Stylish Underline */}
          <div className="flex justify-center mb-4">
            <div className="relative">
              <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></div>
              <div className="absolute -left-2 -right-2 -top-1 -bottom-1 bg-gradient-to-r from-cyan-400/20 to-blue-500/20 rounded-full blur-sm"></div>
            </div>
          </div>
          <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto px-4">
            Full-stack applications built with modern technologies and deployed to production environments.
          </p>
        </div>


        {/* Filter Categories */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-6 sm:mb-8 px-2" data-aos="fade-up" data-aos-delay="100">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 sm:px-4 lg:px-6 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/30'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-300'
              }`}
            >
              {category}
            </button>
          ))}
        </div>


        {/* Projects Grid - Modern Card Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {filteredProjects.map((project, idx) => {
            const IconComponent = project.icon;
            return (
              <div 
                key={project.id}
                className="group relative overflow-hidden rounded-2xl bg-slate-800/50 border border-slate-700 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20"
                data-aos="fade-up" 
                data-aos-delay={150 + (idx * 50)}
              >
                {/* Background Image */}
                <div className="relative h-80 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/95 via-slate-900/70 to-slate-900/30"></div>
                  
                  {/* Content Overlay */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    
                    {/* Category Badge - Top Left, visible before hover */}
                    <div className="flex justify-start items-start mb-4 opacity-100 group-hover:opacity-0 transition-opacity duration-300">
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-900/80 backdrop-blur-sm rounded-full border border-slate-600/50">
                        <IconComponent className="w-4 h-4 text-cyan-400" />
                        <span className="text-xs font-medium text-white" style={{textShadow: '0 1px 2px rgba(0,0,0,0.8)'}}>{project.category}</span>
                      </div>
                    </div>


                    {/* Project Title - Below category, visible before hover */}
                    <div className="mb-3 opacity-100 group-hover:opacity-0 transition-opacity duration-300">
                      <h3 className="text-lg font-bold text-white leading-tight" style={{textShadow: '0 2px 4px rgba(0,0,0,0.9)'}}>
                        {project.title}
                      </h3>
                    </div>


                    {/* Short Description - Below title, visible before hover */}
                    <div className="mb-4 opacity-100 group-hover:opacity-0 transition-opacity duration-300">
                      <p className="text-slate-300 text-sm leading-relaxed" style={{textShadow: '0 1px 2px rgba(0,0,0,0.8)'}}>
                        {project.description}
                      </p>
                    </div>


                    {/* Technologies */}
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.slice(0, 5).map((tech, i) => (
                          <span key={i} className="px-2 py-1 bg-slate-700/60 text-slate-300 rounded text-xs border border-slate-600/50 backdrop-blur-sm">
                            {tech}
                          </span>
                        ))}
                        {project.tech.length > 5 && (
                          <span className="px-2 py-1 bg-slate-700/60 text-slate-400 rounded text-xs border border-slate-600/50 backdrop-blur-sm">
                            +{project.tech.length - 5}
                          </span>
                        )}
                      </div>
                    </div>



                  </div>
                </div>


                {/* Hover Details Panel */}
                <div className="absolute inset-0 bg-slate-900/98 backdrop-blur-sm p-6 opacity-0 group-hover:opacity-100 transition-all duration-400 ease-out flex flex-col justify-center transform scale-75 blur-sm group-hover:scale-100 group-hover:blur-none">
                  
                  {/* Key Features */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-slate-200 mb-3" style={{textShadow: '0 1px 2px rgba(0,0,0,0.8)'}}>
                      Key Features
                    </h4>
                    <div className="space-y-2">
                      {project.features.map((feature, i) => (
                        <div key={i} className="flex items-start gap-2 text-sm text-slate-300">
                          <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-1.5 flex-shrink-0"></div>
                          <span className="leading-relaxed" style={{textShadow: '0 1px 2px rgba(0,0,0,0.8)'}}>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>


                  {/* Live Demo Button */}
                  <a
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white rounded-lg text-sm font-medium transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/30"
                    style={{textShadow: '0 1px 2px rgba(0,0,0,0.5)'}}
                  >
                    <ExternalLink className="w-4 h-4" /> Live Demo
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
