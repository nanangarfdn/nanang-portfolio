import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center section-padding relative overflow-hidden">
      {/* Enhanced Background */}
      <div className="absolute inset-0">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900"></div>
        
        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M0 0h60v1H0zM0 59h60v1H0z'/%3E%3Cpath d='M0 0h1v60H0zM59 0h1v60h-1z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px',
          }}></div>
        </div>

        {/* Enhanced Galaxy Orbs */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-radial from-primary-500/15 to-transparent rounded-full blur-3xl animate-pulse-glow"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-radial from-galaxy-500/15 to-transparent rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-radial from-cosmic-500/15 to-transparent rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '4s' }}></div>

        {/* Enhanced Galaxy Particles */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-gradient-to-r from-primary-400 to-galaxy-400 rounded-full animate-drift shadow-lg shadow-primary-500/25"></div>
          <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-gradient-to-r from-galaxy-400 to-cosmic-400 rounded-full animate-drift" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-1/4 left-1/3 w-4 h-4 bg-gradient-to-r from-cosmic-400 to-primary-400 rounded-full animate-drift opacity-80" style={{ animationDelay: '3s' }}></div>
          <div className="absolute top-2/3 right-1/4 w-2.5 h-2.5 bg-gradient-to-r from-primary-300 to-galaxy-300 rounded-full animate-drift" style={{ animationDelay: '2.5s' }}></div>
          
          {/* Subtle constellation lines */}
          <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 100 100" preserveAspectRatio="none">
            <line x1="25" y1="25" x2="45" y2="35" stroke="url(#galaxyGradient)" strokeWidth="0.2" className="animate-twinkle"/>
            <line x1="45" y1="35" x2="65" y2="25" stroke="url(#galaxyGradient)" strokeWidth="0.2" className="animate-twinkle"/>
            <line x1="75" y1="65" x2="55" y2="75" stroke="url(#galaxyGradient)" strokeWidth="0.2" className="animate-twinkle"/>
            <defs>
              <linearGradient id="galaxyGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgb(168, 85, 247)" stopOpacity="0.6"/>
                <stop offset="50%" stopColor="rgb(59, 130, 246)" stopOpacity="0.8"/>
                <stop offset="100%" stopColor="rgb(14, 165, 233)" stopOpacity="0.6"/>
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Subtle Galaxy Effects */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Galaxy Twinkling Stars */}
          <div className="absolute top-16 left-16 w-1 h-1 bg-galaxy-300 rounded-full animate-twinkle shadow-sm shadow-galaxy-300/50"></div>
          <div className="absolute top-32 right-24 w-0.5 h-0.5 bg-primary-300 rounded-full animate-twinkle shadow-sm shadow-primary-300/50" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-48 left-1/3 w-1.5 h-1.5 bg-cosmic-300 rounded-full animate-twinkle shadow-sm shadow-cosmic-300/50" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-32 right-32 w-1 h-1 bg-galaxy-400 rounded-full animate-twinkle shadow-sm shadow-galaxy-400/50" style={{ animationDelay: '0.5s' }}></div>
          <div className="absolute top-1/4 right-1/5 w-0.5 h-0.5 bg-primary-400 rounded-full animate-twinkle shadow-sm shadow-primary-400/50" style={{ animationDelay: '1.5s' }}></div>
          <div className="absolute bottom-1/3 left-1/5 w-1 h-1 bg-cosmic-400 rounded-full animate-twinkle shadow-sm shadow-cosmic-400/50" style={{ animationDelay: '2.5s' }}></div>
          <div className="absolute top-2/3 left-2/3 w-0.5 h-0.5 bg-galaxy-200 rounded-full animate-twinkle shadow-sm shadow-galaxy-200/50" style={{ animationDelay: '3s' }}></div>

          {/* Distant Nebula Effect */}
          <div className="absolute top-20 right-20 w-48 h-48 opacity-5">
            <div className="w-full h-full bg-gradient-to-r from-purple-600 via-blue-600 to-primary-600 rounded-full blur-3xl animate-nebula"></div>
          </div>
          <div className="absolute bottom-20 left-20 w-36 h-36 opacity-5">
            <div className="w-full h-full bg-gradient-to-r from-primary-600 via-purple-600 to-blue-600 rounded-full blur-2xl animate-nebula" style={{ animationDelay: '5s' }}></div>
          </div>

          {/* Subtle Stardust */}
          <div className="absolute top-0 left-1/4 w-0.5 h-0.5 bg-white/30 rounded-full animate-stardust" style={{ animationDelay: '0s' }}></div>
          <div className="absolute top-0 left-1/2 w-0.5 h-0.5 bg-blue-200/30 rounded-full animate-stardust" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-0 left-3/4 w-0.5 h-0.5 bg-purple-200/30 rounded-full animate-stardust" style={{ animationDelay: '4s' }}></div>
        </div>
      </div>

      <div className="container-custom relative">
        <div className="max-w-4xl">
          {/* Greeting */}
          <div className="animate-fade-in">
            <p className="text-primary-600 font-medium text-lg mb-4">
              👋 Hello, I'm
            </p>
          </div>

          {/* Name and Title */}
          <div className="animate-slide-up">
            <h1 className="heading-xl mb-6">
              <span className="block hero-name">
                <span className="letter">N</span>
                <span className="letter">a</span>
                <span className="letter">n</span>
                <span className="letter">a</span>
                <span className="letter">n</span>
                <span className="letter">g</span>
                <span className="letter">&nbsp;</span>
                <span className="letter">A</span>
                <span className="letter">r</span>
                <span className="letter">i</span>
                <span className="letter">f</span>
                <span className="letter">u</span>
                <span className="letter">d</span>
                <span className="letter">i</span>
                <span className="letter">n</span>
              </span>
              <span className="block hero-title mt-2">
                Software Developer
              </span>
            </h1>
          </div>



          {/* CTA Buttons */}
          <div className="animate-slide-up flex flex-row gap-3 sm:gap-6 justify-center sm:justify-start mt-8" style={{ animationDelay: '0.4s' }}>
            <a 
              href="#projects" 
              className="btn-primary group"
            >
              <span className="relative z-10">View My Work</span>
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            
            <a 
              href="/assets/CV-NANANG-ARIFUDIN-05.25.pdf" 
              download="CV-Nanang-Arifudin.pdf"
              className="btn-secondary group"
            >
              <span className="relative z-10">Download CV</span>
              <svg className="w-5 h-5 group-hover:translate-y-1 transition-transform duration-200 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </a>
          </div>

        </div>

      </div>

      {/* Scroll Indicator */}
     
    </section>
  );
};

export default Hero;