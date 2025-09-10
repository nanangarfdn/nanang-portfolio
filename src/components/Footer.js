import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-900 text-white">
      {/* Simple Footer */}
      <div className="py-8">
        <div className="container-custom">
          <div className="text-center">
            <p className="text-gray-400 text-sm">
              © {currentYear} Nanang Arifudin. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;