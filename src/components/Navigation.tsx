import React, { useState, useEffect } from 'react';

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      isScrolled ? 'backdrop-blur-md' : 'bg-transparent'
    }`} style={{
      background: isScrolled ? 'linear-gradient(135deg, rgba(0, 0, 0, 0.95) 0%, rgba(26, 26, 46, 0.95) 50%, rgba(0, 0, 0, 0.95) 100%)' : 'transparent',
      borderBottom: isScrolled ? '1px solid rgba(192, 192, 192, 0.15)' : 'none',
      boxShadow: isScrolled ? '0 4px 20px rgba(0, 0, 0, 0.5)' : 'none'
    }}>
      <div className="max-w-7xl mx-auto px-8 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Company Name - Top Left */}
          <div className="flex-shrink-0">
            <div className="flex items-center space-x-3">
              <img
                src="https://j7ptrdd2q7.ufs.sh/f/O28pM5hUrXW3sJAAyFxKm27liFfVwjke4ESc3zd5qNHo1RMn"
                alt="RG Auto Detailing Logo"
                className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover border-2 border-white/20"
              />
              <h1 className="text-white text-xl md:text-2xl font-bold tracking-tight" style={{ fontFamily: 'Arial, sans-serif' }}>
                RG Auto Detailing
              </h1>
            </div>
          </div>

          {/* Desktop Navigation - Center */}
          <div className="hidden md:flex items-center justify-center space-x-8 flex-1">
            <button onClick={() => scrollToSection('home')} className="text-white hover:text-gray-300 transition-colors duration-300 text-sm font-medium">
              Home
            </button>
            <button onClick={() => scrollToSection('services')} className="text-gray-300 hover:text-white transition-colors duration-300 text-sm font-medium">
              Services
            </button>
            <button onClick={() => scrollToSection('about')} className="text-gray-300 hover:text-white transition-colors duration-300 text-sm font-medium">
              About Us
            </button>
            <button onClick={() => scrollToSection('pricing')} className="text-gray-300 hover:text-white transition-colors duration-300 text-sm font-medium">
              Pricing
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-300 hover:text-white transition-colors duration-300 text-sm font-medium">
              Contact Us
            </button>
          </div>

          {/* Phone Number and CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <a href="tel:+18327382184" className="text-gray-300 hover:text-white transition-colors duration-300 text-sm font-medium">
              +1 832-738-2184
            </a>
            <button onClick={() => scrollToSection('contact')} className="px-6 py-3 text-sm font-medium transition-all duration-300 text-white" style={{
              background: 'linear-gradient(135deg, #c0c0c0 0%, #1e40af 50%, #808080 100%)',
              boxShadow: '0 4px 15px rgba(192, 192, 192, 0.3)'
            }} onMouseEnter={(e) => {
              e.currentTarget.style.background = 'linear-gradient(135deg, #e8e8e8 0%, #2563eb 50%, #a8a8a8 100%)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(192, 192, 192, 0.5), 0 0 15px rgba(30, 64, 175, 0.3)';
              e.currentTarget.style.transform = 'translateY(-1px)';
            }} onMouseLeave={(e) => {
              e.currentTarget.style.background = 'linear-gradient(135deg, #c0c0c0 0%, #1e40af 50%, #808080 100%)';
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(192, 192, 192, 0.3)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}>
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button className="text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;