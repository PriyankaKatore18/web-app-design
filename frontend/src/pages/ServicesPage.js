import React, { useState } from 'react';
import { Code, Palette, TrendingUp, Smartphone, Globe, ShoppingCart, ChevronDown, ChevronUp } from 'lucide-react';

const ServicesPage = ({ language }) => {
  const [expandedService, setExpandedService] = useState(null);

  const getServiceData = () => {
    if (language === 'en') {
      return [
        {
          title: 'Web Design & Development',
          shortDesc: 'Custom responsive websites that captivate your audience',
          fullDesc: 'We create stunning, responsive websites tailored to your brand. From landing pages to complex web applications, we handle everything with precision and creativity.',
          features: ['Responsive Design', 'Fast Loading', 'SEO Optimized', 'Cross-browser Compatible'],
          image: 'https://images.unsplash.com/photo-1648500847390-7792256bb95a?crop=entropy&cs=srgb&fm=jpg&q=85',
          iconType: 'code'
        },
        {
          title: 'UI/UX Design',
          shortDesc: 'Beautiful interfaces with seamless user experiences',
          fullDesc: 'Our UI/UX design services focus on creating intuitive and engaging digital experiences. We conduct thorough user research and create prototypes.',
          features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
          image: 'https://images.unsplash.com/photo-1714548474564-44012ae413c9?crop=entropy&cs=srgb&fm=jpg&q=85',
          iconType: 'palette'
        },
        {
          title: 'SEO & Digital Marketing',
          shortDesc: 'Boost your visibility and reach more customers',
          fullDesc: 'Get found online with our comprehensive SEO and digital marketing services. We optimize your website for search engines.',
          features: ['On-page SEO', 'Content Marketing', 'Social Media Marketing', 'Analytics'],
          image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=srgb&fm=jpg&q=85',
          iconType: 'trending'
        },
        {
          title: 'Branding & Identity',
          shortDesc: 'Create a memorable brand identity that stands out',
          fullDesc: 'Build a strong brand identity that resonates with your target audience. We create logos, brand guidelines, and marketing materials.',
          features: ['Logo Design', 'Brand Guidelines', 'Marketing Materials', 'Brand Strategy'],
          image: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?crop=entropy&cs=srgb&fm=jpg&q=85',
          iconType: 'smartphone'
        },
        {
          title: 'Web Hosting & Maintenance',
          shortDesc: 'Reliable hosting and ongoing support for your website',
          fullDesc: 'Keep your website running smoothly with our hosting and maintenance services. We provide secure, fast hosting and 24/7 support.',
          features: ['Secure Hosting', 'Regular Backups', 'Software Updates', '24/7 Support'],
          image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?crop=entropy&cs=srgb&fm=jpg&q=85',
          iconType: 'globe'
        },
        {
          title: 'E-commerce Solutions',
          shortDesc: 'Build powerful online stores that drive sales',
          fullDesc: 'Launch your online store with our e-commerce solutions. We build secure, scalable online shops with payment integration.',
          features: ['Shopping Cart', 'Payment Gateway', 'Inventory Management', 'Order Tracking'],
          image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?crop=entropy&cs=srgb&fm=jpg&q=85',
          iconType: 'cart'
        }
      ];
    } else {
      return [
        {
          title: 'वेब डिझाइन आणि डेव्हलपमेंट',
          shortDesc: 'कस्टम रिस्पॉन्सिव्ह वेबसाइट्स',
          fullDesc: 'आम्ही आपल्या ब्रँडसाठी आश्चर्यकारक वेबसाइट्स तयार करतो.',
          features: ['रिस्पॉन्सिव्ह डिझाइन', 'जलद लोडिंग', 'SEO', 'सुसंगत'],
          image: 'https://images.unsplash.com/photo-1648500847390-7792256bb95a?crop=entropy&cs=srgb&fm=jpg&q=85',
          iconType: 'code'
        },
        {
          title: 'UI/UX डिझाइन',
          shortDesc: 'सुंदर इंटरफेस',
          fullDesc: 'आमच्या UI/UX डिझाइन सेवा.',
          features: ['संशोधन', 'वायरफ्रेमिंग', 'प्रोटोटाइपिंग', 'सिस्टम'],
          image: 'https://images.unsplash.com/photo-1714548474564-44012ae413c9?crop=entropy&cs=srgb&fm=jpg&q=85',
          iconType: 'palette'
        },
        {
          title: 'SEO आणि डिजिटल मार्केटिंग',
          shortDesc: 'आपली दृश्यमानता वाढवा',
          fullDesc: 'SEO सेवा.',
          features: ['SEO', 'विपणन', 'मीडिया', 'अहवाल'],
          image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=srgb&fm=jpg&q=85',
          iconType: 'trending'
        },
        {
          title: 'ब्रँडिंग आणि ओळख',
          shortDesc: 'ब्रँड ओळख',
          fullDesc: 'ब्रँड ओळख तयार करा.',
          features: ['लोगो', 'मार्गदर्शक', 'साहित्य', 'धोरण'],
          image: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?crop=entropy&cs=srgb&fm=jpg&q=85',
          iconType: 'smartphone'
        },
        {
          title: 'वेब होस्टिंग आणि देखभाल',
          shortDesc: 'विश्वासार्ह होस्टिंग',
          fullDesc: 'होस्टिंग सेवा.',
          features: ['होस्टिंग', 'बॅकअप', 'अपडेट', 'समर्थन'],
          image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?crop=entropy&cs=srgb&fm=jpg&q=85',
          iconType: 'globe'
        },
        {
          title: 'ई-कॉमर्स सोल्यूशन्स',
          shortDesc: 'ऑनलाइन स्टोअर',
          fullDesc: 'ई-कॉमर्स सोल्यूशन्स.',
          features: ['कार्ट', 'गेटवे', 'व्यवस्थापन', 'ट्रॅकिंग'],
          image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?crop=entropy&cs=srgb&fm=jpg&q=85',
          iconType: 'cart'
        }
      ];
    }
  };

  const services = getServiceData();

  const getIcon = (iconType) => {
    switch (iconType) {
      case 'code':
        return <Code className="w-12 h-12" />;
      case 'palette':
        return <Palette className="w-12 h-12" />;
      case 'trending':
        return <TrendingUp className="w-12 h-12" />;
      case 'smartphone':
        return <Smartphone className="w-12 h-12" />;
      case 'globe':
        return <Globe className="w-12 h-12" />;
      case 'cart':
        return <ShoppingCart className="w-12 h-12" />;
      default:
        return <Code className="w-12 h-12" />;
    }
  };

  const toggleService = (index) => {
    setExpandedService(expandedService === index ? null : index);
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
              : 'आपल्या व्यवसायाला ऑनलाइन वाढण्यास मदत करण्यासाठी सर्वसमावेशक डिजिटल उपाय'}
          </p>
        </div>

        <div className="space-y-6">
          {services.map((service, index) => {
            const serviceIcon = getIcon(service.iconType);
            return (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden hover:border-[#FFD700]/30 transition-all duration-300"
                data-testid={`service-${index}`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
                  <div className="lg:col-span-1">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  </div>
                  
                  <div className="lg:col-span-2">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="text-[#FFD700]">{serviceIcon}</div>
                        <h2 className="text-2xl font-bold text-white">{service.title}</h2>
                      </div>
                      <button
                        onClick={() => toggleService(index)}
                        className="text-[#51ccc4] hover:text-[#3aaea7] transition-colors"
                        data-testid={`expand-service-${index}`}
                      >
                        {expandedService === index ? (
                          <ChevronUp className="w-6 h-6" />
                        ) : (
                          <ChevronDown className="w-6 h-6" />
                        )}
                      </button>
                    </div>
                    
                    <p className="text-[#A1A1AA] mb-4">{service.shortDesc}</p>
                    
                    {expandedService === index && (
                      <div className="mt-6 space-y-4">
                        <p className="text-white">{service.fullDesc}</p>
                        <div>
                          <h3 className="text-white font-semibold mb-2">
                            {language === 'en' ? 'Key Features:' : 'मुख्य वैशिष्ट्ये:'}
                          </h3>
                          <div className="grid grid-cols-2 gap-2">
                            {service.features.map((feature, fIndex) => (
                              <div key={fIndex} className="flex items-center text-[#A1A1AA]">
                                <span className="text-[#51ccc4] mr-2">✓</span>
                                {feature}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center bg-gradient-to-br from-[#FFD700]/10 to-[#51ccc4]/10 rounded-xl p-12">
          <h2 className="font-['Playfair_Display'] text-3xl font-bold text-white mb-4">
            {language === 'en' ? 'Need a Custom Solution?' : 'कस्टम सोल्यूशन हवे आहे?'}
          </h2>
          <p className="text-[#A1A1AA] mb-6">
            {language === 'en' 
              ? 'We offer tailored solutions for unique business needs.' 
              : 'आम्ही अद्वितीय व्यवसाय गरजांसाठी अनुकूलित उपाय ऑफर करतो.'}
          </p>
          <a
            href="/contact"
            className="inline-block bg-[#FFD700] text-black hover:bg-[#FFE44D] font-bold rounded-full px-8 py-3 transition-all shadow-[0_0_15px_rgba(255,215,0,0.3)] hover:shadow-[0_0_25px_rgba(255,215,0,0.5)]"
            data-testid="contact-cta"
          >
            {language === 'en' ? 'Contact Us' : 'आमच्याशी संपर्क साधा'}
          </a>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
