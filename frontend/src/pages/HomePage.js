import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Code, Palette, TrendingUp, Smartphone, ArrowRight, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const HomePage = ({ language }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      image: 'https://images.unsplash.com/photo-1643324896137-f0928e76202a?crop=entropy&cs=srgb&fm=jpg&q=85',
      title: language === 'en' ? 'We Design Experiences, Not Just Websites' : 'आम्ही अनुभव डिझाइन करतो, फक्त वेबसाइट नाही',
      subtitle: language === 'en' ? 'Transform your digital presence with stunning designs' : 'आश्चर्यकारक डिझाइनसह आपली डिजिटल उपस्थिती बदला'
    },
    {
      image: 'https://images.unsplash.com/photo-1750841896972-7e78c4ba21d2?crop=entropy&cs=srgb&fm=jpg&q=85',
      title: language === 'en' ? 'Premium Web Solutions for Your Business' : 'आपल्या व्यवसायासाठी प्रीमियम वेब सोल्यूशन्स',
      subtitle: language === 'en' ? 'Fast, responsive, and SEO-optimized websites' : 'जलद, रिस्पॉन्सिव्ह आणि SEO-ऑप्टिमाइझ वेबसाइट्स'
    },
    {
      image: 'https://images.unsplash.com/photo-1700313084615-a6110cc4f6a3?crop=entropy&cs=srgb&fm=jpg&q=85',
      title: language === 'en' ? 'Elevate Your Brand Online' : 'आपला ब्रँड ऑनलाइन उन्नत करा',
      subtitle: language === 'en' ? 'Creative designs that convert visitors to customers' : 'रचनात्मक डिझाइन जे अभ्यागतांना ग्राहकांमध्ये रूपांतरित करतात'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const services = [
    {
      icon: <Code className="w-8 h-8" />,
      title: language === 'en' ? 'Web Design' : 'वेब डिझाइन',
      description: language === 'en' ? 'Custom responsive websites that captivate your audience' : 'कस्टम रिस्पॉन्सिव्ह वेबसाइट्स जी आपल्या प्रेक्षकांना आकर्षित करतात',
      image: 'https://images.unsplash.com/photo-1648500847390-7792256bb95a?crop=entropy&cs=srgb&fm=jpg&q=85'
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: language === 'en' ? 'UI/UX Design' : 'UI/UX डिझाइन',
      description: language === 'en' ? 'Beautiful interfaces with seamless user experiences' : 'अखंड वापरकर्ता अनुभवांसह सुंदर इंटरफेस',
      image: 'https://images.unsplash.com/photo-1714548474564-44012ae413c9?crop=entropy&cs=srgb&fm=jpg&q=85'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: language === 'en' ? 'SEO & Marketing' : 'SEO आणि मार्केटिंग',
      description: language === 'en' ? 'Boost your visibility and reach more customers' : 'आपली दृश्यमानता वाढवा आणि अधिक ग्राहकांपर्यंत पोहोचा',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=srgb&fm=jpg&q=85'
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: language === 'en' ? 'Branding' : 'ब्रँडिंग',
      description: language === 'en' ? 'Create a memorable brand identity that stands out' : 'एक यादगार ब्रँड ओळख तयार करा जी उठून दिसते',
      image: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?crop=entropy&cs=srgb&fm=jpg&q=85'
    }
  ];

  const testimonials = [
    {
      name: 'Rajesh Sharma',
      role: 'CEO, TechStart',
      image: 'https://images.unsplash.com/photo-1659353221237-6a1cfb73fd90?crop=entropy&cs=srgb&fm=jpg&q=85',
      text: language === 'en' ? 'Swami Web Design transformed our online presence. Highly recommended!' : 'स्वामी वेब डिझाइनने आमची ऑनलाइन उपस्थिती बदलली. अत्यंत शिफारस!'
    },
    {
      name: 'Priya Patel',
      role: 'Founder, StyleHub',
      image: 'https://images.unsplash.com/photo-1758518731468-98e90ffd7430?crop=entropy&cs=srgb&fm=jpg&q=85',
      text: language === 'en' ? 'Professional, creative, and delivered on time. Best decision ever!' : 'व्यावसायिक, सर्जनशील आणि वेळेवर वितरित. सर्वोत्तम निर्णय!'
    },
    {
      name: 'Amit Kumar',
      role: 'Director, GrowthCo',
      image: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?crop=entropy&cs=srgb&fm=jpg&q=85',
      text: language === 'en' ? 'Outstanding quality and customer service. Our sales increased by 200%!' : 'उत्कृष्ट गुणवत्ता आणि ग्राहक सेवा. आमची विक्री 200% वाढली!'
    }
  ];

  const technologies = [
    { name: 'HTML', icon: '📄' },
    { name: 'CSS', icon: '🎨' },
    { name: 'JavaScript', icon: '⚡' },
    { name: 'React', icon: '⚛️' },
    { name: 'WordPress', icon: '📝' },
    { name: 'Shopify', icon: '🛍️' }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <div className="min-h-screen">
      <div className="relative h-screen overflow-hidden" data-testid="hero-section">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-[#050505]" />
            <img
              src={slide.image}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="max-w-4xl mx-auto text-center px-4">
                <h1 className="font-['Playfair_Display'] text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                  {slide.title}
                </h1>
                <p className="text-xl sm:text-2xl text-[#A1A1AA] mb-8">
                  {slide.subtitle}
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center bg-[#FFD700] text-black hover:bg-[#FFE44D] font-bold rounded-full px-8 py-4 transition-all shadow-[0_0_15px_rgba(255,215,0,0.3)] hover:shadow-[0_0_25px_rgba(255,215,0,0.5)]"
                  data-testid="hero-cta"
                >
                  {language === 'en' ? 'Start Your Project' : 'आपला प्रकल्प सुरू करा'}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        ))}
        
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-3 rounded-full transition-all"
          data-testid="prev-slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-3 rounded-full transition-all"
          data-testid="next-slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentSlide ? 'bg-[#FFD700] w-8' : 'bg-white/50'
              }`}
              data-testid={`slide-indicator-${index}`}
            />
          ))}
        </div>
      </div>

      <section className="py-20 md:py-32 bg-[#050505]" data-testid="services-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-['Playfair_Display'] text-4xl sm:text-5xl font-bold text-white mb-4">
              {language === 'en' ? 'Our Services' : 'आमच्या सेवा'}
            </h2>
            <p className="text-[#A1A1AA] text-lg">
              {language === 'en' ? 'Comprehensive solutions for your digital needs' : 'आपल्या डिजिटल गरजांसाठी सर्वसमावेशक उपाय'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden hover:border-[#FFD700]/30 transition-all duration-300"
                data-testid={`service-card-${index}`}
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="text-[#FFD700] mb-4">{service.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-[#A1A1AA] text-sm">{service.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center border border-[#51ccc4] text-[#51ccc4] hover:bg-[#51ccc4] hover:text-black rounded-full px-8 py-3 transition-all"
              data-testid="view-all-services"
            >
              {language === 'en' ? 'View All Services' : 'सर्व सेवा पहा'}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-[#0a0a0a]" data-testid="testimonials-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-['Playfair_Display'] text-4xl sm:text-5xl font-bold text-white mb-4">
              {language === 'en' ? 'What Our Clients Say' : 'आमचे ग्राहक काय म्हणतात'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6"
                data-testid={`testimonial-${index}`}
              >
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-[#FFD700] fill-[#FFD700]" />
                  ))}
                </div>
                <p className="text-[#A1A1AA] mb-6">{testimonial.text}</p>
                <div className="flex items-center">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <p className="text-white font-semibold">{testimonial.name}</p>
                    <p className="text-[#A1A1AA] text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-[#050505]" data-testid="technology-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-['Playfair_Display'] text-4xl sm:text-5xl font-bold text-white mb-4">
              {language === 'en' ? 'Our Technology Stack' : 'आमचे तंत्रज्ञान स्टॅक'}
            </h2>
            <p className="text-[#A1A1AA] text-lg">
              {language === 'en' ? 'Building with the latest and most reliable technologies' : 'नवीनतम आणि सर्वात विश्वासार्ह तंत्रज्ञानासह तयार करणे'}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {technologies.map((tech, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 text-center hover:border-[#51ccc4]/30 transition-all duration-300 hover:scale-105"
                data-testid={`tech-${index}`}
              >
                <div className="text-4xl mb-2">{tech.icon}</div>
                <p className="text-white font-semibold">{tech.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-gradient-to-br from-[#FFD700]/10 to-[#51ccc4]/10" data-testid="cta-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-['Playfair_Display'] text-4xl sm:text-5xl font-bold text-white mb-6">
            {language === 'en' ? 'Ready to Start Your Project?' : 'आपला प्रकल्प सुरू करण्यास तयार आहात?'}
          </h2>
          <p className="text-[#A1A1AA] text-lg mb-8">
            {language === 'en' 
              ? 'Let\'s create something amazing together. Contact us today!' 
              : 'चला एकत्र काहीतरी अद्भुत तयार करूया. आजच आमच्याशी संपर्क साधा!'}
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center bg-[#FFD700] text-black hover:bg-[#FFE44D] font-bold rounded-full px-8 py-4 transition-all shadow-[0_0_15px_rgba(255,215,0,0.3)] hover:shadow-[0_0_25px_rgba(255,215,0,0.5)]"
            data-testid="bottom-cta"
          >
            {language === 'en' ? 'Get in Touch' : 'संपर्कात रहा'}
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
