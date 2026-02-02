import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Youtube, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const Footer = ({ language }) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await axios.post(`${BACKEND_URL}/api/newsletter`, { email });
      setMessage(language === 'en' ? 'Subscribed successfully!' : 'यशस्वीरित्या सबस्क्राइब केले!');
      setEmail('');
    } catch (error) {
      setMessage(language === 'en' ? 'Already subscribed or invalid email' : 'आधीच सबस्क्राइब केलेले किंवा अवैध ईमेल');
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FFD700] to-[#CCAC00] flex items-center justify-center">
                <span className="text-black font-bold text-xl">S</span>
              </div>
              <span className="text-xl font-['Playfair_Display'] font-bold text-white">
                Swami<span className="text-[#FFD700]"> Web</span>
              </span>
            </div>
            <p className="text-[#A1A1AA] text-sm mb-4">
              {language === 'en' 
                ? 'Creating stunning digital experiences for your brand.' 
                : 'आपल्या ब्रँडसाठी आश्चर्यकारक डिजिटल अनुभव तयार करणे.'}
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-[#A1A1AA] hover:text-[#FFD700] transition-colors" data-testid="social-facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-[#A1A1AA] hover:text-[#FFD700] transition-colors" data-testid="social-instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-[#A1A1AA] hover:text-[#FFD700] transition-colors" data-testid="social-youtube">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-[#A1A1AA] hover:text-[#FFD700] transition-colors" data-testid="social-linkedin">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">{language === 'en' ? 'Quick Links' : 'द्रुत दुवे'}</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-[#A1A1AA] hover:text-[#51ccc4] transition-colors text-sm" data-testid="footer-home">{language === 'en' ? 'Home' : 'मुख्यपृष्ठ'}</Link></li>
              <li><Link to="/services" className="text-[#A1A1AA] hover:text-[#51ccc4] transition-colors text-sm" data-testid="footer-services">{language === 'en' ? 'Services' : 'सेवा'}</Link></li>
              <li><Link to="/portfolio" className="text-[#A1A1AA] hover:text-[#51ccc4] transition-colors text-sm" data-testid="footer-portfolio">{language === 'en' ? 'Portfolio' : 'पोर्टफोलिओ'}</Link></li>
              <li><Link to="/about" className="text-[#A1A1AA] hover:text-[#51ccc4] transition-colors text-sm" data-testid="footer-about">{language === 'en' ? 'About Us' : 'आमच्याबद्दल'}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">{language === 'en' ? 'Support' : 'समर्थन'}</h3>
            <ul className="space-y-2">
              <li><Link to="/contact" className="text-[#A1A1AA] hover:text-[#51ccc4] transition-colors text-sm" data-testid="footer-contact">{language === 'en' ? 'Contact' : 'संपर्क'}</Link></li>
              <li><Link to="/blog" className="text-[#A1A1AA] hover:text-[#51ccc4] transition-colors text-sm" data-testid="footer-blog">{language === 'en' ? 'Blog' : 'ब्लॉग'}</Link></li>
              <li><a href="#faq" className="text-[#A1A1AA] hover:text-[#51ccc4] transition-colors text-sm">FAQ</a></li>
            </ul>
            <div className="mt-4 space-y-2">
              <div className="flex items-center text-[#A1A1AA] text-sm">
                <Phone className="w-4 h-4 mr-2 text-[#51ccc4]" />
                <span>+91 9699369117</span>
              </div>
              <div className="flex items-center text-[#A1A1AA] text-sm">
                <Mail className="w-4 h-4 mr-2 text-[#51ccc4]" />
                <span>info@swamiwebdesign.com</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">{language === 'en' ? 'Newsletter' : 'वृत्तपत्र'}</h3>
            <p className="text-[#A1A1AA] text-sm mb-4">
              {language === 'en' 
                ? 'Subscribe to get the latest updates and offers.' 
                : 'नवीनतम अपडेट आणि ऑफर मिळवण्यासाठी सबस्क्राइब करा.'}
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={language === 'en' ? 'Your email' : 'तुमचा ईमेल'}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-[#FFD700] text-sm"
                required
                data-testid="newsletter-input"
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#51ccc4] text-black hover:bg-[#3aaea7] font-bold rounded-lg px-4 py-2 transition-all text-sm"
                data-testid="newsletter-submit"
              >
                {loading ? (language === 'en' ? 'Subscribing...' : 'सबस्क्राइब करत आहे...') : (language === 'en' ? 'Subscribe' : 'सबस्क्राइब करा')}
              </button>
            </form>
            {message && (
              <p className={`text-sm mt-2 ${message.includes('success') || message.includes('यशस्वीरित्या') ? 'text-green-400' : 'text-red-400'}`}>
                {message}
              </p>
            )}
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <p className="text-center text-[#A1A1AA] text-sm">
            © 2025 Swami Web Design. {language === 'en' ? 'All rights reserved.' : 'सर्व हक्क राखीव.'}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
