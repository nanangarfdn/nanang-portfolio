import React, { useState } from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';

const About = () => {
  const [activeTab, setActiveTab] = useState('experience');

  const tabs = [
    { id: 'experience', label: 'Experience', icon: '💼' },
    { id: 'education', label: 'Education', icon: '🎓' },
    { id: 'awards', label: 'Awards', icon: '🏆' }
  ];

  const experiences = [
    {
      title: 'Junior Mobile Developer',
      company: 'Kementerian Agraria dan Tata Ruang/Badan Pertanahan Nasional',
      period: 'Feb 2025 - Present',
      description: 'Developing key features for the Sentuh Tanahku mobile application, focusing on cross-platform development using Flutter and BLoC state management.',
      achievements: [
        'Developed PIN authentication, office calendar integration, and land value survey tools',
        'Fixed critical bugs across both Android and iOS platforms',
        'Contributed to app surpassing 1 million downloads',
        'Improved Google Play rating from 4.1 to 4.4 through enhanced functionality'
      ]
    },
    {
      title: 'Software Engineering Android',
      company: 'Tokopedia (part of Bytedance)',
      period: 'Jan - Aug 2024',
      description: 'Developed and tested critical features for the Tokopedia Seller application, enhancing functionality used by thousands of merchants.',
      achievements: [
        'Developed Top Ads, Power Merchant, and Promos features',
        'Implemented UI designs using clean architecture principles',
        'Utilized GraphQL, MVVM, and Dependency Injection for scalable applications',
        'Conducted regular code reviews and maintained clean codebases'
      ]
    },
    {
      title: 'Android Developer',
      company: 'PT. Jasa Kelola Asia (Jatis Services)',
      period: 'May 2022 - Apr 2023',
      description: 'Maintained and enhanced four key Play Store applications, ensuring optimal user experiences and seamless functionality.',
      achievements: [
        'Maintained Seru Auditor, Seru Hunter, Seru Juragan, and Seru Driver apps',
        'Integrated UI/UX designs with backend JSON API services',
        'Utilized MVP design pattern for maintainable architecture',
        'Collaborated closely with designers and backend teams'
      ]
    },
    {
      title: 'Freelance Mobile Developer',
      company: 'Independent Projects',
      period: 'Nov 2024 - Jan 2025',
      description: 'Built and maintained POS System and GSPI ProTrack using Kotlin Multiplatform (KMP) for cross-platform development.',
      achievements: [
        'Developed cross-platform apps targeting Android and iOS',
        'Translated Figma designs into responsive UI using Jetpack Compose and SwiftUI',
        'Implemented RESTful API integrations with SSOT architecture',
        'Ensured data consistency and maintainable code structure'
      ]
    }
  ];

  const education = [
    {
      degree: 'Diploma in Software Engineer Technology',
      institution: 'Universitas Gadjah Mada',
      period: 'Aug 2019 - Dec 2023',
      gpa: '3.77/4.00',
      description: 'Specialized program in software engineering technology with focus on practical development skills and industry-relevant technologies.'
    }
  ];

  const certifications = [
    {
      title: 'Junior Mobile Programmer',
      issuer: 'Badan Nasional Sertifikasi Profesi',
      date: 'October 2021',
      credential: '723000411200323692021'
    },
    {
      title: 'Learn Android Jetpack Pro',
      issuer: 'Dicoding Indonesia',
      date: 'July 2021',
      credential: 'NVP71YG8O'
    }
  ];

  const awards = [
    {
      title: '[Finalis Top 5] Android Mobile Application Development Competition',
      description: 'Developed Android mobile application for Qubisa, Juara Coding',
      organizer: 'Indonesia Career Center Network',
      date: 'Mar 2021'
    },
    {
      title: '[Finalis] Software Development Competition Techcomfest 2021',
      description: 'Software development competition finalist',
      organizer: 'Politeknik Negeri Semarang',
      date: 'Jan 2021'
    },
    {
      title: '[3rd place] Mobile App Development Information Technology Creative Competition 2020',
      description: 'Mobile application development competition',
      organizer: 'Universitas Udayana',
      date: 'Nov 2020'
    },
    {
      title: '[1st place] Web Design Mockup Contest TrawlBens',
      description: 'Web design mockup competition winner',
      organizer: 'TrawlBens Indonesia',
      date: 'Feb 2020'
    },
    {
      title: '[2nd place] Ki Hajar Mobile Application Contest',
      description: 'Mobile application development competition - Team (Rais Ilham Nustara, Nanang Arifudin)',
      organizer: 'Balai Pengembangan Multimedia Pendidikan dan Kebudayaan Kementerian Pendidikan dan Kebudayaan',
      date: 'Okt 2018'
    },
    {
      title: '[FINALIS] LOMBA DESAIN WEB DAN POSTER',
      description: 'Web design and poster design competition finalist',
      organizer: 'Universitas Respati Yogyakarta',
      date: 'Mar 2018'
    }
  ];

  const [headerRef, headerVisible] = useScrollAnimation();
  const [contentRef, contentVisible] = useScrollAnimation();

  return (
    <section id="about" className="section-padding bg-gray-50 dark:bg-dark-800/50">
      <div className="container-custom">
        {/* Section Header */}
        <div 
          ref={headerRef}
          className={`text-center mb-16 scroll-slide-up ${headerVisible ? 'animate' : ''}`}
        >
          <h2 className="heading-lg mb-4">
            <span className="text-gradient">About Me</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Pengembang yang bersemangat dengan cinta untuk menciptakan solusi inovatif dan pengalaman pengguna yang indah.
          </p>
        </div>

        <div 
          ref={contentRef}
          className={`grid grid-cols-1 lg:grid-cols-3 gap-12 scroll-slide-up ${contentVisible ? 'animate' : ''}`}
        >
          {/* Profile Image and Quick Info */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-white/90 via-galaxy-50/50 to-primary-50/50 dark:from-dark-800/90 dark:via-galaxy-900/40 dark:to-primary-900/30 rounded-2xl shadow-2xl hover:shadow-3xl hover:shadow-galaxy-500/20 p-8 text-center border border-galaxy-200/40 dark:border-galaxy-700/40 relative overflow-hidden backdrop-blur-sm transition-all duration-500 hover:-translate-y-1">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500 rounded-full transform translate-x-16 -translate-y-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-500 rounded-full transform -translate-x-12 translate-y-12"></div>
              </div>
              
              {/* Profile Avatar */}
              <div className="relative z-10 group/avatar">
                <div className="w-40 h-40 mx-auto mb-8 relative">
                  {/* Outer ring with animation */}
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-400 via-galaxy-500 to-cosmic-500 rounded-full animate-spin-slow opacity-75"></div>
                  <div className="absolute inset-1 rounded-full overflow-hidden shadow-2xl group-hover/avatar:scale-110 transition-transform duration-500">
                    <img 
                      src="/nanang.jpeg" 
                      alt="Nanang Arifudin" 
                      className="w-full h-full object-cover"
                    />
                    {/* Overlay effects */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-white/20"></div>
                    {/* Shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-transparent opacity-0 group-hover/avatar:opacity-100 transition-opacity duration-500"></div>
                  </div>
                  {/* Status indicator */}
                  <div className="absolute bottom-2 right-2 w-8 h-8 bg-green-500 border-4 border-white dark:border-dark-800 rounded-full flex items-center justify-center shadow-lg">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>
              
              <div className="relative z-10">
                <h3 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-primary-700 dark:from-white dark:to-primary-300 bg-clip-text text-transparent mb-3">
                  Nanang Arifudin
                </h3>
                <div className="inline-flex items-center gap-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 px-4 py-2 rounded-full font-semibold mb-6 shadow-sm">
                  <span className="text-lg">👨‍💻</span>
                  Software Developer
                </div>
              </div>
              
              {/* Quick Stats */}
              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-400">📍 Location</span>
                  <span className="text-gray-900 dark:text-white font-medium">Yogyakarta, Indonesia</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-400">💼 Experience</span>
                  <span className="text-gray-900 dark:text-white font-medium">3 Years</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-400">📧 Email</span>
                  <a href="mailto:nanangarif404@gmail.com" className="text-primary-600 dark:text-primary-400 font-medium hover:underline">nanangarif404@gmail.com</a>
                </div>
              </div>

              {/* Contact Info */}
              <div className="relative z-10 space-y-3">
                <a 
                  href="mailto:nanangarif404@gmail.com" 
                  className="inline-flex items-center gap-3 bg-white dark:bg-dark-700 text-primary-600 hover:text-primary-700 dark:hover:text-primary-400 px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="font-medium">Contact Me</span>
                </a>
                
                {/* Social Links */}
                <div className="flex justify-center gap-4 pt-2">
                  <a href="https://www.linkedin.com/in/nanangarifudin/" className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                  <a href="https://github.com/nngarfdn" className="w-12 h-12 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full flex items-center justify-center hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </a>
                  <a href="https://instagram.com/nanangarifudin_" className="w-12 h-12 bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 rounded-full flex items-center justify-center hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Content Tabs */}
          <div className="lg:col-span-2">
            {/* Tab Navigation */}
            <div className="flex flex-wrap gap-3 mb-8 justify-center">
              <div className="bg-gradient-to-r from-white/80 via-galaxy-50/20 to-primary-50/20 dark:from-dark-800/80 dark:via-galaxy-900/20 dark:to-primary-900/20 p-1 rounded-2xl shadow-lg border border-galaxy-200/30 dark:border-galaxy-700/30 w-full backdrop-blur-sm">
                <div className="flex flex-row gap-1 overflow-x-auto justify-center">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-3 sm:px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 whitespace-nowrap flex-shrink-0 ${
                        activeTab === tab.id
                          ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/25'
                          : 'text-gray-600 dark:text-gray-300 hover:bg-gradient-to-r hover:from-primary-100/20 hover:to-galaxy-100/20 dark:hover:bg-gradient-to-r dark:hover:from-primary-900/20 dark:hover:to-galaxy-900/20 hover:text-primary-600 dark:hover:text-primary-400'
                      }`}
                    >
                      <span className="mr-2 text-lg">{tab.icon}</span>
                      <span className="hidden sm:inline text-sm font-medium">{tab.label}</span>
                      <span className="sm:hidden text-xs font-medium">{tab.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Tab Content */}
            <div className="bg-gradient-to-br from-white/90 via-galaxy-50/30 to-primary-50/30 dark:from-dark-800/90 dark:via-galaxy-900/30 dark:to-primary-900/20 rounded-2xl shadow-2xl p-8 border border-galaxy-200/30 dark:border-galaxy-700/30 relative overflow-hidden backdrop-blur-sm">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-3">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-radial from-galaxy-400/50 to-transparent rounded-full transform translate-x-20 -translate-y-20"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-radial from-primary-400/50 to-transparent rounded-full transform -translate-x-16 translate-y-16"></div>
              </div>
              
              <div className="relative z-10">
              {/* Experience Tab */}
              {activeTab === 'experience' && (
                <div className="animate-fade-in">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Professional Experience</h3>
                  
                  <div className="space-y-8">
                    {experiences.map((exp, index) => (
                      <div key={index} className="border-l-4 border-primary-600 pl-6">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                          <h4 className="text-xl font-semibold text-gray-900 dark:text-white">{exp.title}</h4>
                          <span className="text-primary-600 font-medium">{exp.period}</span>
                        </div>
                        <p className="text-primary-700 dark:text-primary-400 font-medium mb-3">{exp.company}</p>
                        <p className="text-gray-600 dark:text-gray-300 mb-4">{exp.description}</p>
                        
                        <div>
                          <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Key Achievements:</h5>
                          <ul className="space-y-1">
                            {exp.achievements.map((achievement, i) => (
                              <li key={i} className="flex items-start gap-2 text-gray-600 dark:text-gray-300">
                                <span className="text-primary-600 mt-1">•</span>
                                {achievement}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Education Tab */}
              {activeTab === 'education' && (
                <div className="animate-fade-in">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Education & Learning</h3>
                  
                  <div className="space-y-8">
                    {education.map((edu, index) => (
                      <div key={index} className="border-l-4 border-primary-600 pl-6">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                          <h4 className="text-xl font-semibold text-gray-900 dark:text-white">{edu.degree}</h4>
                          <span className="text-primary-600 font-medium">{edu.period}</span>
                        </div>
                        <p className="text-primary-700 dark:text-primary-400 font-medium mb-1">{edu.institution}</p>
                        {edu.gpa && (
                          <p className="text-green-600 dark:text-green-400 font-medium mb-3">GPA: {edu.gpa}</p>
                        )}
                        <p className="text-gray-600 dark:text-gray-300 mb-4">{edu.description}</p>
                      </div>
                    ))}
                  </div>

                  {/* Certifications */}
                  <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-blue-700 dark:text-blue-300 mb-4">
                      🏆 Professional Certifications
                    </h4>
                    <div className="space-y-4">
                      {certifications.map((cert, index) => (
                        <div key={index} className="flex flex-col md:flex-row md:items-center md:justify-between">
                          <div>
                            <h5 className="font-semibold text-gray-900 dark:text-white">{cert.title}</h5>
                            <p className="text-blue-600 dark:text-blue-400">{cert.issuer}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-gray-600 dark:text-gray-300">{cert.date}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">ID: {cert.credential}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              )}

              {/* Awards Tab */}
              {activeTab === 'awards' && (
                <div className="animate-fade-in">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Competition Awards & Honors</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {awards.map((award, index) => (
                      <div key={index} className="group bg-gradient-to-br from-white to-gray-50 dark:from-dark-700 dark:to-dark-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 dark:border-gray-600 hover:border-primary-300 dark:hover:border-primary-600 transform hover:-translate-y-1 relative overflow-hidden">
                        {/* Gradient Background Effect */}
                        <div className="absolute inset-0 bg-gradient-to-br from-yellow-50/50 to-orange-50/50 dark:from-yellow-900/10 dark:to-orange-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
                        
                        <div className="relative z-10">
                          <div className="flex items-center gap-4 mb-4">
                            <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-xl flex items-center justify-center text-white text-2xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                              🏆
                            </div>
                            <div className="flex-1">
                              <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 mb-2">
                                📅 {award.date}
                              </div>
                            </div>
                          </div>
                          
                          <h4 className="font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300 leading-tight">
                            {award.title}
                          </h4>
                          
                          <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 leading-relaxed">
                            {award.description}
                          </p>
                          
                          <div className="flex items-center gap-2">
                            <svg className="w-4 h-4 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                            </svg>
                            <p className="text-primary-700 dark:text-primary-300 font-medium text-sm">
                              {award.organizer}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Achievement Statistics */}
                  <div className="mt-8 bg-gradient-to-br from-white via-gray-50 to-blue-50 dark:from-dark-700 dark:via-dark-800 dark:to-dark-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-600 shadow-lg">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 text-center">
                      🎯 Achievement Highlights
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      <div className="text-center group">
                        <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center text-white text-2xl font-bold mb-3 mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300">
                          6
                        </div>
                        <div className="text-gray-600 dark:text-gray-400 text-sm font-medium">Total Awards</div>
                      </div>
                      <div className="text-center group">
                        <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center text-white text-2xl font-bold mb-3 mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300">
                          4
                        </div>
                        <div className="text-gray-600 dark:text-gray-400 text-sm font-medium">Years Active</div>
                      </div>
                      <div className="text-center group">
                        <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center text-white text-sm font-bold mb-3 mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300">
                          1st
                        </div>
                        <div className="text-gray-600 dark:text-gray-400 text-sm font-medium">Place Winner</div>
                      </div>
                      <div className="text-center group">
                        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white text-2xl font-bold mb-3 mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300">
                          3
                        </div>
                        <div className="text-gray-600 dark:text-gray-400 text-sm font-medium">Finalists</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;