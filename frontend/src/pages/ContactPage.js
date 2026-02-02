import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const ContactPage = ({ language }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = language === 'en' ? 'Name is required' : 'नाव आवश्यक आहे';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = language === 'en' ? 'Email is required' : 'ईमेल आवश्यक आहे';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = language === 'en' ? 'Email is invalid' : 'ईमेल अवैध आहे';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = language === 'en' ? 'Phone is required' : 'फोन आवश्यक आहे';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = language === 'en' ? 'Phone must be 10 digits' : 'फोन 10 अंकांचा असावा';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = language === 'en' ? 'Message is required' : 'संदेश आवश्यक आहे';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setSubmitMessage('');

    try {
      await axios.post(`${BACKEND_URL}/api/contact`, formData);
      setSubmitMessage(language === 'en' 
        ? 'Thank you! We will contact you soon.' 
        : 'धन्यवाद! आम्ही लवकरच तुमच्याशी संपर्क साधू.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: ''
      });
    } catch (error) {
      setSubmitMessage(language === 'en' 
        ? 'Something went wrong. Please try again.' 
        : 'काहीतरी चूक झाली. कृपया पुन्हा प्रयत्न करा.');
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: language === 'en' ? 'Phone' : 'फोन',
      value: '+91 9699369117',
      link: 'tel:+919699369117'
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: language === 'en' ? 'Email' : 'ईमेल',
      value: 'info@swamiwebdesign.com',
      link: 'mailto:info@swamiwebdesign.com'
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: language === 'en' ? 'Location' : 'स्थान',
      value: language === 'en' ? 'Mumbai, Maharashtra, India' : 'मुंबई, महाराष्ट्र, भारत',
      link: null
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16" data-testid="contact-header">
          <h1 className="font-['Playfair_Display'] text-5xl sm:text-6xl font-bold text-white mb-6">
            {language === 'en' ? 'Get in Touch' : 'संपर्कात रहा'}
          </h1>
          <p className="text-[#A1A1AA] text-lg max-w-2xl mx-auto">
            {language === 'en' 
              ? 'Have a project in mind? Let\'s discuss how we can help you achieve your goals.' 
              : 'मनात प्रकल्प आहे? आम्ही आपल्या उद्दिष्टांना कसे साध्य करण्यास मदत करू शकतो याविषयी चर्चा करूया.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {contactInfo.map((info, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 text-center hover:border-[#FFD700]/30 transition-all duration-300"
              data-testid={`contact-info-${index}`}
            >
              <div className="text-[#FFD700] flex justify-center mb-4">{info.icon}</div>
              <h3 className="text-white font-semibold mb-2">{info.title}</h3>
              {info.link ? (
                <a
                  href={info.link}
                  className="text-[#A1A1AA] hover:text-[#51ccc4] transition-colors"
                >
                  {info.value}
                </a>
              ) : (
                <p className="text-[#A1A1AA]">{info.value}</p>
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8" data-testid="contact-form">
            <h2 className="font-['Playfair_Display'] text-3xl font-bold text-white mb-6">
              {language === 'en' ? 'Send us a Message' : 'आम्हाला संदेश पाठवा'}
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-white font-medium mb-2">
                  {language === 'en' ? 'Name' : 'नाव'}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full bg-white/5 border ${errors.name ? 'border-red-500' : 'border-white/10'} rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-[#FFD700]`}
                  placeholder={language === 'en' ? 'Your name' : 'तुमचे नाव'}
                  data-testid="name-input"
                />
                {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-white font-medium mb-2">
                  {language === 'en' ? 'Email' : 'ईमेल'}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full bg-white/5 border ${errors.email ? 'border-red-500' : 'border-white/10'} rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-[#FFD700]`}
                  placeholder={language === 'en' ? 'your@email.com' : 'तुमचा@ईमेल.com'}
                  data-testid="email-input"
                />
                {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="phone" className="block text-white font-medium mb-2">
                  {language === 'en' ? 'Phone' : 'फोन'}
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`w-full bg-white/5 border ${errors.phone ? 'border-red-500' : 'border-white/10'} rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-[#FFD700]`}
                  placeholder={language === 'en' ? '+91 XXXXXXXXXX' : '+91 XXXXXXXXXX'}
                  data-testid="phone-input"
                />
                {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="message" className="block text-white font-medium mb-2">
                  {language === 'en' ? 'Message' : 'संदेश'}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  className={`w-full bg-white/5 border ${errors.message ? 'border-red-500' : 'border-white/10'} rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-[#FFD700] resize-none`}
                  placeholder={language === 'en' ? 'Tell us about your project...' : 'आपल्या प्रकल्पाबद्दल आम्हाला सांगा...'}
                  data-testid="message-input"
                />
                {errors.message && <p className="text-red-400 text-sm mt-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#FFD700] text-black hover:bg-[#FFE44D] font-bold rounded-full px-8 py-4 transition-all shadow-[0_0_15px_rgba(255,215,0,0.3)] hover:shadow-[0_0_25px_rgba(255,215,0,0.5)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                data-testid="submit-button"
              >
                {loading ? (
                  language === 'en' ? 'Sending...' : 'पाठवत आहे...'
                ) : (
                  <>
                    {language === 'en' ? 'Send Message' : 'संदेश पाठवा'}
                    <Send className="ml-2 w-5 h-5" />
                  </>
                )}
              </button>

              {submitMessage && (
                <p className={`text-center ${submitMessage.includes('Thank') || submitMessage.includes('धन्यवाद') ? 'text-green-400' : 'text-red-400'}`}>
                  {submitMessage}
                </p>
              )}
            </form>
          </div>

          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden" data-testid="map-section">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609823277!2d72.74109995709658!3d19.082177514618146!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1640000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px' }}
              allowFullScreen=""
              loading="lazy"
              title="Swami Web Design Location"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
