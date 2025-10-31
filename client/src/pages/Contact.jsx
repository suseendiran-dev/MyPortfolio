import React, { useState, useEffect } from 'react';
import {
  FaLinkedinIn,
  FaGithub,
  FaPaperPlane,
  FaArrowLeft,
  FaCheckCircle,
  FaInstagram,
  FaTwitter
} from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

export default function Contact({ onBack }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [activeInput, setActiveInput] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Mouse tracking for parallax effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setIsTyping(true);

    // Clear typing indicator after 1 second
    const timer = setTimeout(() => setIsTyping(false), 1000);
    return () => clearTimeout(timer);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailBody = `Hi Suseendiran,

Name: ${formData.name}
Email: ${formData.email}
Subject: ${formData.subject}

Message:
${formData.message}

Best regards,
${formData.name}`;

    const mailtoLink = `mailto:suseendiran001@gmail.com?subject=${encodeURIComponent(formData.subject || 'Contact from Portfolio')}&body=${encodeURIComponent(emailBody)}`;
    window.location.href = mailtoLink;

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const socialLinks = [
    { icon: FaLinkedinIn, url: 'https://linkedin.com/in/suseendiran-r', label: 'LinkedIn', color: 'hover:bg-blue-600' },
    { icon: FaGithub, url: 'https://github.com/Suseendiran001', label: 'GitHub', color: 'hover:bg-slate-700' },
    { icon: FaInstagram, url: 'https://instagram.com', label: 'Instagram', color: 'hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600' },
    { icon: SiLeetcode, url: 'https://leetcode.com', label: 'LeetCode', color: 'hover:bg-orange-600' }
  ];

  return (
    <section className="bg-slate-950 relative overflow-hidden">
      {/* Enhanced Grid Pattern with Animation */}
      <div
        className="absolute inset-0 opacity-[0.03] transition-transform duration-700 ease-out"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
          transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`
        }}
      ></div>

      {/* Animated Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      {/* Enhanced Back Button with Tooltip */}
      {onBack && (
        <div className="fixed top-4 left-4 z-50 group">
          <button
            onClick={onBack}
            className="flex items-center px-3 py-2 bg-white text-slate-950 rounded-full font-medium transition-all duration-300 hover:shadow-2xl hover:shadow-white/20 hover:scale-105"
          >
            <FaArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          </button>
          {/* Tooltip */}
          <div className="absolute top-full mt-2 left-0 px-3 py-1.5 bg-slate-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
            Return to portfolio
          </div>
        </div>
      )}

      {/* Available for Work Status - Opposite to Back Button */}
      <div className="fixed top-4 right-4 z-50">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full backdrop-blur-sm">
          <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
          <span className="text-sm font-medium text-emerald-400">Available for work</span>
        </div>
      </div>

      {/* Single Column Layout */}
      <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2">
        {/* Left Side - Contact Info with Enhanced Animations */}
        <div className="relative flex flex-col justify-center px-6 md:px-6 lg:px-12 py-8 md:py-8 lg:py-12 bg-slate-950">
          <div className="max-w-xl">
            {/* Header with Gradient Text */}
            <div className="mb-8" data-aos="fade-up">
              <h1 className="text-4xl md:text-4xl lg:text-6xl font-bold text-white mt-8 md:mt-4 lg:mt-0 mb-2 leading-tight">
                Let's talk..
              </h1>
              <p className="text-base text-slate-400 leading-relaxed">
                Have a project in mind or just want to say hello? I'd love to hear from you and discuss how we can work together.
              </p>
            </div>

            {/* Contact Methods with Enhanced Hover Effects */}
            <div className="space-y-1 mb-8" data-aos="fade-up" data-aos-delay="100">
              {/* Email */}
              <a
                href="mailto:suseendiran001@gmail.com"
                className="flex items-start gap-4 p-3 rounded-xl"
              >
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-medium mb-1">
                    Email
                  </p>
                  <p className="text-white font-medium text-base">
                    suseendiran001@gmail.com
                  </p>
                  <p className="text-slate-500 text-sm mt-0.5">Response within 24 hours</p>
                </div>
              </a>

              {/* Phone */}
              <a
                href="tel:+918525964455"
                className="flex items-start gap-4 p-3 rounded-xl"
              >
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-medium mb-1">Phone</p>
                  <p className="text-white font-medium text-base">
                    +91 8525964455
                  </p>
                  <p className="text-slate-500 text-sm mt-0.5">Mon - Fri, 9 AM - 6 PM IST</p>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-start gap-4 p-3 rounded-xl">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-medium mb-1">Location</p>
                  <p className="text-white font-medium text-base">Chennai, Tamil Nadu</p>
                  <p className="text-slate-500 text-sm mt-0.5">Open to remote opportunities</p>
                </div>
              </div>
            </div>

            {/* Enhanced Social Links with Tooltips */}
            <div className="pt-6 border-t border-slate-800" data-aos="fade-up" data-aos-delay="150">
              <p className="text-xs text-slate-500 uppercase tracking-widest font-medium mb-4 flex items-center gap-2">
                Connect
                <span className="h-px flex-1 bg-gradient-to-r from-slate-800 to-transparent"></span>
              </p>
              <div className="flex gap-3 flex-wrap">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <div key={index} className="group relative">
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center text-slate-400 hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-lg ${social.color}`}
                      >
                        <IconComponent className="w-4 h-4" />
                      </a>
                      {/* Tooltip */}
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-slate-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
                        {social.label}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Enhanced Contact Form */}
        <div className="relative flex items-center justify-center px-6 md:px-6 lg:px-12 py-8 md:py-8 lg:py-12 bg-gradient-to-br from-slate-900 to-slate-950">
          {/* Accent Shapes with Parallax */}
          <div
            className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl transition-transform duration-700"
            style={{ transform: `translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px)` }}
          ></div>
          <div
            className="absolute bottom-0 left-0 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl transition-transform duration-700"
            style={{ transform: `translate(${-mousePosition.x * 0.5}px, ${-mousePosition.y * 0.5}px)` }}
          ></div>

          <div className="relative w-full max-w-xl">
            {/* Form Header */}
            <div className="text-center mb-6" data-aos="fade-up" data-aos-delay="200">
              <h2 className="text-2xl font-bold text-white mb-2">Send a message</h2>
              <p className="text-slate-400 text-sm">I'll get back to you as soon as possible</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5" data-aos="fade-up" data-aos-delay="250">
              {/* Name - Enhanced Floating Label */}
              <div className="relative group">
                <label
                  htmlFor="name"
                  className={`absolute left-0 transition-all duration-300 pointer-events-none ${activeInput === 'name' || formData.name
                    ? '-top-3 text-xs text-cyan-400 font-medium'
                    : 'top-3 text-sm text-slate-500'
                    }`}
                >
                  Full Name {activeInput === 'name' && <span className="text-cyan-400">*</span>}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  onFocus={() => setActiveInput('name')}
                  onBlur={() => setActiveInput('')}
                  required
                  className="w-full pb-2 pt-5 bg-transparent border-b-2 border-slate-800 text-white focus:border-cyan-500 focus:outline-none transition-all duration-300 group-hover:border-slate-700"
                />
                {/* Progress indicator */}
                <div className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-300 ${activeInput === 'name' ? 'w-full' : 'w-0'}`}></div>
              </div>

              {/* Email - Enhanced Floating Label */}
              <div className="relative group">
                <label
                  htmlFor="email"
                  className={`absolute left-0 transition-all duration-300 pointer-events-none ${activeInput === 'email' || formData.email
                    ? '-top-3 text-xs text-cyan-400 font-medium'
                    : 'top-3 text-sm text-slate-500'
                    }`}
                >
                  Email Address {activeInput === 'email' && <span className="text-cyan-400">*</span>}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  onFocus={() => setActiveInput('email')}
                  onBlur={() => setActiveInput('')}
                  required
                  className="w-full pb-2 pt-5 bg-transparent border-b-2 border-slate-800 text-white focus:border-cyan-500 focus:outline-none transition-all duration-300 group-hover:border-slate-700"
                />
                <div className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-300 ${activeInput === 'email' ? 'w-full' : 'w-0'}`}></div>
              </div>

              {/* Subject - Enhanced Floating Label */}
              <div className="relative group">
                <label
                  htmlFor="subject"
                  className={`absolute left-0 transition-all duration-300 pointer-events-none ${activeInput === 'subject' || formData.subject
                    ? '-top-3 text-xs text-cyan-400 font-medium'
                    : 'top-3 text-sm text-slate-500'
                    }`}
                >
                  Subject {activeInput === 'subject' && <span className="text-cyan-400">*</span>}
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  onFocus={() => setActiveInput('subject')}
                  onBlur={() => setActiveInput('')}
                  required
                  className="w-full pb-2 pt-5 bg-transparent border-b-2 border-slate-800 text-white focus:border-cyan-500 focus:outline-none transition-all duration-300 group-hover:border-slate-700"
                />
                <div className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-300 ${activeInput === 'subject' ? 'w-full' : 'w-0'}`}></div>
              </div>

              {/* Message - Enhanced Floating Label with Character Counter */}
              <div className="relative group">
                <label
                  htmlFor="message"
                  className={`absolute left-0 transition-all duration-300 pointer-events-none ${activeInput === 'message' || formData.message
                    ? '-top-3 text-xs text-cyan-400 font-medium'
                    : 'top-3 text-sm text-slate-500'
                    }`}
                >
                  Your Message {activeInput === 'message' && <span className="text-cyan-400">*</span>}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  onFocus={() => setActiveInput('message')}
                  onBlur={() => setActiveInput('')}
                  required
                  rows="4"
                  className="w-full pb-2 pt-5 bg-transparent border-b-2 border-slate-800 text-white focus:border-cyan-500 focus:outline-none transition-all duration-300 resize-none group-hover:border-slate-700 overflow-auto"
                  style={{
                    scrollbarWidth: 'none', /* Firefox */
                    msOverflowStyle: 'none', /* IE and Edge */
                  }}
                ></textarea>
                {formData.message && (
                  <p className="text-xs text-slate-500 text-right">
                    {formData.message.length} characters
                  </p>
                )}
              </div>

              {/* Enhanced Submit Button with Loading State */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={submitted}
                  className={`group relative w-full sm:w-auto px-8 py-3 rounded-full font-semibold transition-all duration-300 overflow-hidden ${submitted
                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/50'
                    : 'bg-white text-slate-950 hover:bg-cyan-500/90 hover:text-white hover:shadow-md'
                    }`}
                >
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>

                  <span className={`relative z-10 flex items-center justify-center gap-3 transition-all duration-300 ${submitted ? 'opacity-0' : 'opacity-100'}`}>
                    Send Message
                    <FaPaperPlane className="w-4 h-4" />
                  </span>

                  <span className={`absolute inset-0 flex items-center justify-center gap-3 transition-all duration-300 ${submitted ? 'opacity-100' : 'opacity-0'}`}>
                    <FaCheckCircle className="w-5 h-5 animate-bounce" />
                    Message Sent!
                  </span>
                </button>
              </div>

              {/* Privacy Notice */}
              <p className="text-xs text-slate-500 text-center mt-4">
                Your information is secure and will never be shared with third parties.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
