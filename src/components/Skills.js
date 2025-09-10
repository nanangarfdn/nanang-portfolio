import React, { useState } from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('mobile');

  const skillCategories = {
    mobile: {
      title: 'Mobile Development',
      icon: '📱',
      color: 'primary',
      skills: [
        { name: 'Android Native', icon: '🤖', description: 'Kotlin, Java, XML layouts' },
        { name: 'Jetpack Compose', icon: '🎨', description: 'Modern Android UI toolkit' },
        { name: 'Flutter', icon: '🎯', description: 'Dart, Cross-platform development' },
        { name: 'MVVM & MVP', icon: '🏗️', description: 'Design patterns & Clean Architecture' },
        { name: 'Firebase', icon: '🔥', description: 'Backend services & real-time database' },
        { name: 'REST & GraphQL', icon: '🔌', description: 'API integration & data fetching' },
        { name: 'Room & SQLite', icon: '🗄️', description: 'Local storage & data persistence' },
        { name: 'SQLDelight', icon: '⚡', description: 'Type-safe SQL for mobile apps' },
        { name: 'Retrofit', icon: '🌐', description: 'HTTP client & API networking' },
        { name: 'BLoC & GetX', icon: '🎛️', description: 'State management patterns' },
        { name: 'Unit & UI Testing', icon: '🧪', description: 'Testing frameworks & automation' },
        { name: 'UI Design Slicing', icon: '🎨', description: 'Design to code implementation' }
      ]
    },
    web: {
      title: 'Web Development',
      icon: '🌐',
      color: 'blue',
      skills: [
        { name: 'React.js', icon: '⚛️', description: 'Hooks, Context, State management' },
        { name: 'JavaScript (ES6+)', icon: '📝', description: 'Modern JS, Async/await' },
        { name: 'HTML5 & CSS3', icon: '🎨', description: 'Semantic HTML, Modern CSS' },
        { name: 'Tailwind CSS', icon: '🎨', description: 'Utility-first CSS framework' },
        { name: 'Bootstrap', icon: '🅱️', description: 'Responsive framework & components' },
        { name: 'Responsive Design', icon: '📱', description: 'Mobile-first approach' },
        { name: 'REST APIs', icon: '🔌', description: 'API design & integration' }
      ]
    },
    tools: {
      title: 'Tools & Technologies',
      icon: '🛠️',
      color: 'green',
      skills: [
        { name: 'Postman', icon: '📮', description: 'API testing & development' },
        { name: 'Git & GitHub', icon: '📂', description: 'Version control & collaboration' },
        { name: 'GitLab', icon: '🦊', description: 'DevOps & CI/CD pipeline' },
        { name: 'Google Play Console', icon: '🏪', description: 'App publishing & analytics' },
        { name: 'Android Studio', icon: '🤖', description: 'Primary IDE for Android dev' },
        { name: 'VS Code', icon: '💻', description: 'Web development environment' },
        { name: 'Figma', icon: '🎨', description: 'UI/UX design & prototyping' }
      ]
    }
  };

  const categories = Object.keys(skillCategories);

  const getColorClasses = (color) => {
    const colors = {
      primary: 'from-primary-500 to-galaxy-500 bg-gradient-to-r from-primary-100/80 to-galaxy-100/80 text-primary-700 border-primary-300/50',
      blue: 'from-primary-500 to-cosmic-500 bg-gradient-to-r from-primary-100/80 to-cosmic-100/80 text-primary-700 border-cosmic-300/50',
      green: 'from-galaxy-500 to-cosmic-500 bg-gradient-to-r from-galaxy-100/80 to-cosmic-100/80 text-galaxy-700 border-galaxy-300/50'
    };
    return colors[color] || colors.primary;
  };

  const SkillCard = ({ skill }) => {
    return (
      <div className="group bg-gradient-to-br from-white/80 via-galaxy-50/30 to-primary-50/30 dark:from-dark-700/90 dark:via-dark-800/90 dark:to-galaxy-900/30 rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:shadow-galaxy-500/20 transition-all duration-500 border border-galaxy-200/30 dark:border-galaxy-700/30 hover:border-galaxy-400/50 dark:hover:border-galaxy-500/50 transform hover:-translate-y-2 relative overflow-hidden backdrop-blur-sm">
        {/* Enhanced Galaxy Background Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-galaxy-100/20 via-primary-50/20 to-cosmic-50/20 dark:from-galaxy-900/20 dark:via-primary-900/10 dark:to-cosmic-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
        
        {/* Subtle twinkling effect */}
        <div className="absolute top-2 right-2 w-1 h-1 bg-galaxy-400 rounded-full animate-twinkle opacity-0 group-hover:opacity-60"></div>
        <div className="absolute bottom-3 left-3 w-0.5 h-0.5 bg-cosmic-400 rounded-full animate-twinkle opacity-0 group-hover:opacity-50" style={{animationDelay: '1s'}}></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-slate-600 to-slate-700 dark:from-slate-700 dark:to-slate-800 rounded-xl flex items-center justify-center text-white text-2xl shadow-lg shadow-slate-500/20 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 animate-float group-hover:from-primary-500 group-hover:to-primary-600 group-hover:shadow-primary-500/25">
              {skill.icon}
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-gray-900 dark:text-white mb-1 group-hover:text-galaxy-600 dark:group-hover:text-galaxy-400 transition-colors duration-300">
                {skill.name}
              </h4>
            </div>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed group-hover:text-gray-700 dark:group-hover:text-gray-300 transition-colors duration-300">
            {skill.description}
          </p>
          
          {/* Enhanced Decorative Element */}
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-galaxy-200/30 via-primary-100/20 to-transparent dark:from-galaxy-900/40 dark:via-primary-900/20 rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          {/* Glow effect */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-galaxy-500/5 to-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </div>
      </div>
    );
  };

  const [headerRef, headerVisible] = useScrollAnimation();
  const [tabsRef, tabsVisible] = useScrollAnimation();
  const [contentRef, contentVisible] = useScrollAnimation();
  const [philosophyRef, philosophyVisible] = useScrollAnimation();

  return (
    <section id="skills" className="section-padding bg-gray-50 dark:bg-dark-800/50">
      <div className="container-custom">
        {/* Section Header */}
        <div 
          ref={headerRef}
          className={`text-center mb-20 scroll-slide-up ${headerVisible ? 'animate' : ''}`}
        >
          <div className="inline-flex items-center gap-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 px-4 py-2 rounded-full font-medium mb-4">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
            Technical Expertise
          </div>
          <h2 className="heading-lg mb-6">
            <span className="text-gradient">Skills & Technologies</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Keahlian saya mencakup pengembangan mobile dan web, dengan fokus kuat pada 
            pembuatan aplikasi yang scalable, maintainable, dan user-friendly.
          </p>
        </div>

        {/* Category Tabs */}
        <div 
          ref={tabsRef}
          className={`flex flex-wrap justify-center gap-3 mb-16 scroll-scale ${tabsVisible ? 'animate' : ''}`}
        >
          <div className="bg-gradient-to-r from-white/80 via-galaxy-50/30 to-primary-50/30 dark:from-dark-800/80 dark:via-galaxy-900/30 dark:to-primary-900/20 p-1 rounded-2xl shadow-lg border border-galaxy-200/30 dark:border-galaxy-700/30 backdrop-blur-sm">
            <div className="flex flex-row gap-1 overflow-x-auto">
              {categories.map((category) => {
                const categoryData = skillCategories[category];
                const isActive = activeCategory === category;
                
                return (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3 sm:px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 whitespace-nowrap flex-shrink-0 ${
                      isActive
                        ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/25'
                        : 'text-gray-600 dark:text-gray-300 hover:bg-gradient-to-r hover:from-primary-100/30 hover:to-galaxy-100/30 dark:hover:bg-gradient-to-r dark:hover:from-primary-900/30 dark:hover:to-galaxy-900/30 hover:text-primary-600 dark:hover:text-primary-400'
                    }`}
                  >
                    <span className="mr-2 text-lg">{categoryData.icon}</span>
                    <span className="hidden sm:inline">{categoryData.title}</span>
                    <span className="sm:hidden text-sm">{categoryData.title.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Skills Content */}
        <div 
          ref={contentRef}
          className={`max-w-6xl mx-auto scroll-slide-up ${contentVisible ? 'animate' : ''}`}
        >
          <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 p-8 md:p-12">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-blue-600 rounded-xl flex items-center justify-center text-white text-2xl shadow-lg">
                  {skillCategories[activeCategory].icon}
                </div>
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                  {skillCategories[activeCategory].title}
                </h3>
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                Specialized skills and technologies I work with
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skillCategories[activeCategory].skills.map((skill, index) => (
                <div key={skill.name} className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <SkillCard skill={skill} />
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;