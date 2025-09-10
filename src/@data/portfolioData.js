// Mobile Portfolio Data
export const mobileProjects = [
  {
    id: 1,
    title: 'Bacayuk - Reading App',
    description: 'A comprehensive reading application built with modern Android architecture, featuring book discovery, reading progress tracking, and social features.',
    category: 'mobile',
    image: 'bacayuk1.JPG',
    technologies: ['Android Native', 'Kotlin', 'MVVM', 'Room DB', 'Retrofit'],
    features: [
      'Book discovery and search functionality',
      'Reading progress tracking with analytics',
      'Social features for book recommendations',
      'Offline reading capabilities',
      'Modern Material Design UI'
    ],
    githubUrl: '#',
    liveUrl: '#',
    type: 'Mobile Application'
  },
  {
    id: 2,
    title: 'MAOS - Mobile Ordering System',
    description: 'Mobile ordering system for restaurants and cafes, featuring real-time order tracking and payment integration.',
    category: 'mobile',
    image: 'maos1.JPG',
    technologies: ['Android Native', 'Java', 'Firebase', 'Payment Gateway'],
    features: [
      'Menu browsing with category filters',
      'Real-time order tracking',
      'Multiple payment options integration',
      'Push notifications for order updates',
      'Customer feedback and rating system'
    ],
    githubUrl: '#',
    liveUrl: '#',
    type: 'Mobile Application'
  },
  {
    id: 3,
    title: 'NutriNote - Nutrition Tracker',
    description: 'Health and nutrition tracking application with meal planning, calorie counting, and progress visualization features.',
    category: 'mobile',
    image: 'nutrinote1.JPG',
    technologies: ['Flutter', 'Dart', 'Firebase', 'Charts Library'],
    features: [
      'Comprehensive food database with nutrition info',
      'Daily calorie and macro tracking',
      'Meal planning and recipe suggestions',
      'Progress visualization with charts',
      'Health goals setting and monitoring'
    ],
    githubUrl: '#',
    liveUrl: '#',
    type: 'Cross-Platform Mobile App'
  },
  {
    id: 4,
    title: 'GSPI - Management System',
    description: 'Mobile management system for organizational processes, built with clean architecture and modern mobile development practices.',
    category: 'mobile',
    image: 'gspi1.JPG',
    technologies: ['React Native', 'JavaScript', 'Redux', 'REST API'],
    features: [
      'Comprehensive dashboard with analytics',
      'User role management and permissions',
      'Real-time notifications system',
      'Data export and reporting features',
      'Mobile-optimized design for all devices'
    ],
    githubUrl: '#',
    liveUrl: '#',
    type: 'Mobile Application'
  },
  {
    id: 5,
    title: 'POS System - Retail Solution',
    description: 'Mobile point of sale system for retail businesses, featuring inventory management, sales tracking, and reporting.',
    category: 'mobile',
    image: 'pos1.JPG',
    technologies: ['React Native', 'Node.js', 'SQLite', 'Chart.js'],
    features: [
      'Product catalog and inventory management',
      'Sales processing with multiple payment methods',
      'Comprehensive sales and inventory reports',
      'Multi-user support with role-based access',
      'Real-time sales dashboard and analytics'
    ],
    githubUrl: '#',
    liveUrl: '#',
    type: 'Mobile Application'
  }
];

// Web Portfolio Data
export const webProjects = [
  {
    id: 6,
    title: 'Laskar Jaya Farm - Agricultural Platform',
    description: 'Modern agricultural platform for farm management, crop monitoring, and marketplace integration with real-time analytics.',
    category: 'web',
    image: 'laskarjayafarm.png',
    technologies: ['React.js', 'Tailwind CSS', 'JavaScript', 'Chart.js', 'API Integration'],
    features: [
      'Crop monitoring and management system',
      'Real-time weather and soil analytics',
      'Marketplace integration for produce sales',
      'Farm planning and scheduling tools',
      'Responsive design for mobile and desktop'
    ],
    githubUrl: '#',
    liveUrl: 'https://laskar-jaya-farm.vercel.app/',
    type: 'Web Application'
  },
  {
    id: 7,
    title: 'Wiiver - Interactive Platform',
    description: 'Interactive web platform featuring modern UI/UX design, user engagement tools, and comprehensive dashboard functionality.',
    category: 'web',
    image: 'wiiver.png',
    technologies: ['Vue.js', 'CSS3', 'JavaScript', 'REST API', 'WebSocket'],
    features: [
      'Interactive user interface design',
      'Real-time communication features',
      'Comprehensive dashboard analytics',
      'User engagement tracking',
      'Cross-platform compatibility'
    ],
    githubUrl: '#',
    liveUrl: 'http://dev.wiiver.id/',
    type: 'Web Platform'
  },
  {
    id: 8,
    title: 'YesYou - Personal Development Platform',
    description: 'Personal development and coaching platform with goal tracking, progress monitoring, and community features.',
    category: 'web',
    image: 'yesyou.png',
    technologies: ['React.js', 'Node.js', 'MongoDB', 'Socket.io', 'Payment Integration'],
    features: [
      'Goal setting and progress tracking',
      'Personal coaching appointment system',
      'Community features and peer support',
      'Progress visualization and reporting',
      'Secure payment processing for services'
    ],
    githubUrl: '#',
    liveUrl: 'https://yesyousite.com/',
    type: 'Web Application'
  }
];

// Combined portfolio data
export const allProjects = [...mobileProjects, ...webProjects];

// Categories configuration
export const categories = [
  { id: 'all', label: 'All Projects', icon: '🚀' },
  { id: 'mobile', label: 'Mobile Apps', icon: '📱' },
  { id: 'web', label: 'Web Apps', icon: '🌐' }
];