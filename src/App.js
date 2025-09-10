import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import About from './components/About';
import Footer from './components/Footer';
import GalaxyClickEffect from './components/GalaxyClickEffect';

function App() {
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-950 via-dark-900 to-galaxy-900 text-white relative overflow-hidden">
      {/* Galaxy Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/10 via-galaxy-900/20 to-cosmic-900/10"></div>
        
        {/* Floating particles */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-galaxy-400 rounded-full animate-twinkle opacity-60"></div>
        <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-primary-300 rounded-full animate-twinkle delay-500 opacity-50"></div>
        <div className="absolute top-2/3 left-1/3 w-1 h-1 bg-cosmic-400 rounded-full animate-twinkle delay-1000 opacity-40"></div>
        <div className="absolute top-1/2 right-1/3 w-3 h-3 bg-galaxy-300 rounded-full animate-twinkle delay-700 opacity-30"></div>
        <div className="absolute top-3/4 left-1/2 w-1.5 h-1.5 bg-primary-400 rounded-full animate-twinkle delay-300 opacity-60"></div>
        <div className="absolute top-1/5 right-1/2 w-2 h-2 bg-cosmic-300 rounded-full animate-twinkle delay-1500 opacity-45"></div>
        
        {/* Subtle nebula effects */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-radial from-galaxy-500/5 to-transparent rounded-full animate-float"></div>
        <div className="absolute top-1/2 right-0 w-80 h-80 bg-gradient-radial from-primary-500/5 to-transparent rounded-full animate-float delay-1000"></div>
        <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-gradient-radial from-cosmic-500/5 to-transparent rounded-full animate-float delay-500"></div>
      </div>

      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <Projects />
          <Skills />
          <About />
        </main>
        <Footer />
        <GalaxyClickEffect />
      </div>
    </div>
  );
}

export default App;
