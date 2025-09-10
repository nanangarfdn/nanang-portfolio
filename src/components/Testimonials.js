import React, { useState } from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Product Manager',
      company: 'TechStart Inc.',
      image: null, // Using initials instead
      content: 'Nanang delivered an exceptional Android application that exceeded our expectations. His attention to detail and clean code architecture made the project a huge success. Highly recommended!',
      rating: 5,
      project: 'E-commerce Mobile App'
    },
    {
      id: 2,
      name: 'Ahmad Wijaya',
      role: 'Startup Founder',
      company: 'Digital Solutions',
      image: null,
      content: 'Bekerja dengan Nanang sangat menyenangkan. Dia tidak hanya memahami requirement dengan baik, tapi juga memberikan saran yang valuable untuk meningkatkan user experience aplikasi kami.',
      rating: 5,
      project: 'Restaurant Management System'
    },
    {
      id: 3,
      name: 'Michael Chen',
      role: 'CTO',
      company: 'InnovateLab',
      image: null,
      content: 'Outstanding work on our React.js dashboard. Nanang demonstrated excellent problem-solving skills and delivered the project on time with pixel-perfect design implementation.',
      rating: 5,
      project: 'Analytics Dashboard'
    },
    {
      id: 4,
      name: 'Rina Sari',
      role: 'Business Owner',
      company: 'Local Business',
      image: null,
      content: 'Aplikasi mobile yang dibuat Nanang sangat membantu bisnis saya. Interface-nya mudah digunakan dan performa aplikasinya sangat baik. Terima kasih atas kerja keras dan dedikasi yang luar biasa!',
      rating: 5,
      project: 'Business Management App'
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index) => {
    setCurrentTestimonial(index);
  };

  const getInitials = (name) => {
    return name.split(' ').map(word => word[0]).join('').toUpperCase();
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <svg
        key={i}
        className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  const [headerRef, headerVisible] = useScrollAnimation();
  const [testimonialRef, testimonialVisible] = useScrollAnimation();
  const [statsRef, statsVisible] = useScrollAnimation();
  const [ctaRef, ctaVisible] = useScrollAnimation();

  return (
    <section id="testimonials" className="section-padding bg-gray-50 dark:bg-dark-800/50">
      <div className="container-custom">
        {/* Section Header */}
        <div 
          ref={headerRef}
          className={`text-center mb-16 scroll-slide-up ${headerVisible ? 'animate' : ''}`}
        >
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Testimoni dari klien yang telah mempercayakan proyek mereka kepada saya
          </p>
        </div>

        {/* Main Testimonial Display */}
        <div 
          ref={testimonialRef}
          className={`max-w-4xl mx-auto scroll-scale ${testimonialVisible ? 'animate' : ''}`}
        >
          <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-xl p-8 md:p-12 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full text-primary-600">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
              </svg>
            </div>

            {/* Testimonial Content */}
            <div className="relative z-10">
              <div className="flex items-center justify-center mb-8">
                {renderStars(testimonials[currentTestimonial].rating)}
              </div>

              <blockquote className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 text-center leading-relaxed mb-8 italic">
                "{testimonials[currentTestimonial].content}"
              </blockquote>

              {/* Client Info */}
              <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                {/* Avatar */}
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white text-lg font-bold">
                  {getInitials(testimonials[currentTestimonial].name)}
                </div>

                {/* Client Details */}
                <div className="text-center md:text-left">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {testimonials[currentTestimonial].name}
                  </h4>
                  <p className="text-primary-600 font-medium">
                    {testimonials[currentTestimonial].role}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">
                    {testimonials[currentTestimonial].company}
                  </p>
                  <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    Project: {testimonials[currentTestimonial].project}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center mt-8 gap-4">
            {/* Previous Button */}
            <button
              onClick={prevTestimonial}
              className="p-3 rounded-full bg-white dark:bg-dark-800 shadow-lg hover:shadow-xl transition-all duration-200 text-gray-600 dark:text-gray-300 hover:text-primary-600"
              aria-label="Previous testimonial"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Dots Indicator */}
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    index === currentTestimonial
                      ? 'bg-primary-600 w-8'
                      : 'bg-gray-300 dark:bg-gray-600 hover:bg-primary-400'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            {/* Next Button */}
            <button
              onClick={nextTestimonial}
              className="p-3 rounded-full bg-white dark:bg-dark-800 shadow-lg hover:shadow-xl transition-all duration-200 text-gray-600 dark:text-gray-300 hover:text-primary-600"
              aria-label="Next testimonial"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Stats Section */}
        <div 
          ref={statsRef}
          className={`mt-16 scroll-slide-up ${statsVisible ? 'animate' : ''}`}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">5+</div>
              <div className="text-gray-600 dark:text-gray-400 text-sm">Happy Clients</div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">8+</div>
              <div className="text-gray-600 dark:text-gray-400 text-sm">Projects Completed</div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">100%</div>
              <div className="text-gray-600 dark:text-gray-400 text-sm">Client Satisfaction</div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">2+</div>
              <div className="text-gray-600 dark:text-gray-400 text-sm">Years Experience</div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div 
          ref={ctaRef}
          className={`text-center mt-16 scroll-slide-up ${ctaVisible ? 'animate' : ''}`}
        >
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
            Siap menjadi klien berikutnya yang puas dengan hasil kerja saya?
          </p>
          <a href="#contact" className="btn-primary">
            Mulai Proyek Anda
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;