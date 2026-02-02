import React from 'react';
import { Code, Palette, TrendingUp, Smartphone, Globe, ShoppingCart } from 'lucide-react';

const ServicesPageSimple = ({ language }) => {
  const servicesEn = [
    {
      title: 'Web Design & Development',
      desc: 'Custom responsive websites that captivate your audience',
      image: 'https://images.unsplash.com/photo-1648500847390-7792256bb95a?crop=entropy&cs=srgb&fm=jpg&q=85',
      icon: 'code'
    },
    {
      title: 'UI/UX Design',
      desc: 'Beautiful interfaces with seamless user experiences',
      image: 'https://images.unsplash.com/photo-1714548474564-44012ae413c9?crop=entropy&cs=srgb&fm=jpg&q=85',
      icon: 'palette'
    },
    {
      title: 'SEO & Digital Marketing',
      desc: 'Boost your visibility and reach more customers',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=srgb&fm=jpg&q=85',
      icon: 'trending'
    },
    {
      title: 'Branding & Identity',
      desc: 'Create a memorable brand identity that stands out',
      image: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?crop=entropy&cs=srgb&fm=jpg&q=85',
      icon: 'smartphone'
    },
    {
      title: 'Web Hosting & Maintenance',
      desc: 'Reliable hosting and ongoing support for your website',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?crop=entropy&cs=srgb&fm=jpg&q=85',
      icon: 'globe'
    },
    {
      title: 'E-commerce Solutions',
      desc: 'Build powerful online stores that drive sales',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?crop=entropy&cs=srgb&fm=jpg&q=85',
      icon: 'cart'
    }
  ];

  const servicesMr = [
    {
      title: 'वेब डिझाइन आणि डेव्हलपमेंट',
      desc: 'कस्टम रिस्पॉन्सिव्ह वेबसाइट्स',
      image: 'https://images.unsplash.com/photo-1648500847390-7792256bb95a?crop=entropy&cs=srgb&fm=jpg&q=85',
      icon: 'code'
    },
    {
      title: 'UI/UX डिझाइन',
      desc: 'सुंदर इंटरफेस',
      image: 'https://images.unsplash.com/photo-1714548474564-44012ae413c9?crop=entropy&cs=srgb&fm=jpg&q=85',
      icon: 'palette'
    },
    {
      title: 'SEO आणि डिजिटल मार्केटिंग',
      desc: 'आपली दृश्यमानता वाढवा',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=srgb&fm=jpg&q=85',
      icon: 'trending'
    },
    {
      title: 'ब्रँडिंग आणि ओळख',
      desc: 'ब्रँड ओळख तयार करा',
      image: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?crop=entropy&cs=srgb&fm=jpg&q=85',
      icon: 'smartphone'
    },
    {
      title: 'वेब होस्टिंग आणि देखभाल',
      desc: 'विश्वासार्ह होस्टिंग',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?crop=entropy&cs=srgb&fm=jpg&q=85',
      icon: 'globe'
    },
    {
      title: 'ई-कॉमर्स सोल्यूशन्स',
      desc: 'ऑनलाइन स्टोअर',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?crop=entropy&cs=srgb&fm=jpg&q=85',
      icon: 'cart'
    }
  ];

  const services = language === 'en' ? servicesEn : servicesMr;
  
  const renderIcon = (iconType) => {
    if (iconType === 'code') return <Code className="w-12 h-12" />;
    if (iconType === 'palette') return <Palette className="w-12 h-12" />;
    if (iconType === 'trending') return <TrendingUp className="w-12 h-12" />;
    if (iconType === 'smartphone') return <Smartphone className="w-12 h-12" />;
    if (iconType === 'globe') return <Globe className="w-12 h-12" />;
    if (iconType === 'cart') return <ShoppingCart className="w-12 h-12" />;
    return <Code className="w-12 h-12" />;
  };

  return (
    <div className="min-h-screen pt-32 pb-20 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16" data-testid="services-header">
          <h1 className="font-['Playfair_Display'] text-5xl sm:text-6xl font-bold text-white mb-6">
            {language === 'en' ? 'Our Services' : 'आमच्या सेवा'}
          </h1>
          <p className="text-[#A1A1AA] text-lg max-w-2xl mx-auto">
            {language === 'en' 
              ? 'Comprehensive digital solutions to help your business grow online' 
              : 'सर्वसमावेशक डिजिटल उपाय'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden hover:border-[#FFD700]/30 transition-all duration-300 group"
              data-testid={`service-${index}`}
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="text-[#FFD700] mb-4">{renderIcon(service.icon)}</div>
                <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                <p className="text-[#A1A1AA] text-sm">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center bg-gradient-to-br from-[#FFD700]/10 to-[#51ccc4]/10 rounded-xl p-12">
          <h2 className="font-['Playfair_Display'] text-3xl font-bold text-white mb-4">
            {language === 'en' ? 'Need a Custom Solution?' : 'कस्टम सोल्यूशन?'}
          </h2>
          <p className="text-[#A1A1AA] mb-6">
            {language === 'en' 
              ? 'We offer tailored solutions for unique business needs.' 
              : 'अनुकूलित उपाय.'}
          </p>
          <a
            href="/contact"
            className="inline-block bg-[#FFD700] text-black hover:bg-[#FFE44D] font-bold rounded-full px-8 py-3 transition-all shadow-[0_0_15px_rgba(255,215,0,0.3)] hover:shadow-[0_0_25px_rgba(255,215,0,0.5)]"
            data-testid="contact-cta"
          >
            {language === 'en' ? 'Contact Us' : 'संपर्क साधा'}
          </a>
        </div>
      </div>
    </div>
  );
};

export default ServicesPageSimple;
