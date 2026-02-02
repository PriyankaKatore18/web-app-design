import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Menu, X, Globe } from 'lucide-react';

const Header = ({ language, setLanguage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: language === 'en' ? 'Home' : 'मुख्यपृष्ठ', path: '/' },
    { name: language === 'en' ? 'Services' : 'सेवा', path: '/services' },
    { name: language === 'en' ? 'Portfolio' : 'पोर्टफोलिओ', path: '/portfolio' },
    { name: language === 'en' ? 'About' : 'आमच्याबद्दल', path: '/about' },
    { name: language === 'en' ? 'Blog' : 'ब्लॉग', path: '/blog' },
    { name: language === 'en' ? 'Contact' : 'संपर्क', path: '/contact' }
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-2" data-testid="logo-link">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FFD700] to-[#CCAC00] flex items-center justify-center">
              <span className="text-black font-bold text-xl">S</span>
            </div>
            <span className="text-xl font-['Playfair_Display'] font-bold text-white">
              Swami<span className="text-[#FFD700]"> Web</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                data-testid={`nav-${item.path.slice(1) || 'home'}`}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? 'text-[#FFD700]'
                    : 'text-white hover:text-[#FFD700]'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="text-white hover:text-[#FFD700] transition-colors"
              data-testid="search-toggle"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              onClick={() => setLanguage(language === 'en' ? 'mr' : 'en')}
              className="text-white hover:text-[#51ccc4] transition-colors flex items-center space-x-1"
              data-testid="language-toggle"
            >
              <Globe className="w-5 h-5" />
              <span className="text-xs">{language === 'en' ? 'MR' : 'EN'}</span>
            </button>

            <Link
              to="/contact"
              className="hidden md:block bg-[#FFD700] text-black hover:bg-[#FFE44D] font-bold rounded-full px-6 py-2 transition-all shadow-[0_0_15px_rgba(255,215,0,0.3)] hover:shadow-[0_0_25px_rgba(255,215,0,0.5)]"
              data-testid="contact-btn"
            >
              {language === 'en' ? 'Get Started' : 'सुरू करा'}
            </Link>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white"
              data-testid="mobile-menu-toggle"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isSearchOpen && (
          <div className="py-4 border-t border-white/10">
            <input
              type="text"
              placeholder={language === 'en' ? 'Search...' : 'शोधा...'}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-[#FFD700]"
              data-testid="search-input"
            />
          </div>
        )}
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-lg border-t border-white/10">
          <nav className="flex flex-col space-y-4 p-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                data-testid={`mobile-nav-${item.path.slice(1) || 'home'}`}
                className={`text-base font-medium transition-colors ${
                  location.pathname === item.path
                    ? 'text-[#FFD700]'
                    : 'text-white hover:text-[#FFD700]'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="bg-[#FFD700] text-black hover:bg-[#FFE44D] font-bold rounded-full px-6 py-2 text-center transition-all"
              data-testid="mobile-contact-btn"
            >
              {language === 'en' ? 'Get Started' : 'सुरू करा'}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
