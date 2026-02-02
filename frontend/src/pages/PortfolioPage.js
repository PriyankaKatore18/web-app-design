import React, { useState } from 'react';

const PortfolioPage = ({ language }) => {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      title: 'TechStart Landing Page',
      category: 'web',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=srgb&fm=jpg&q=85',
      description: language === 'en' ? 'Modern tech startup website' : 'आधुनिक टेक स्टार्टअप वेबसाइट'
    },
    {
      title: 'StyleHub E-commerce',
      category: 'web',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?crop=entropy&cs=srgb&fm=jpg&q=85',
      description: language === 'en' ? 'Fashion e-commerce platform' : 'फॅशन ई-कॉमर्स प्लॅटफॉर्म'
    },
    {
      title: 'FitApp Mobile Design',
      category: 'uiux',
      image: 'https://images.unsplash.com/photo-1714548474564-44012ae413c9?crop=entropy&cs=srgb&fm=jpg&q=85',
      description: language === 'en' ? 'Fitness tracking app UI' : 'फिटनेस ट्रॅकिंग अॅप UI'
    },
    {
      title: 'GrowthCo Branding',
      category: 'branding',
      image: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?crop=entropy&cs=srgb&fm=jpg&q=85',
      description: language === 'en' ? 'Complete brand identity' : 'संपूर्ण ब्रँड ओळख'
    },
    {
      title: 'FoodDelight Website',
      category: 'web',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?crop=entropy&cs=srgb&fm=jpg&q=85',
      description: language === 'en' ? 'Restaurant website design' : 'रेस्टॉरंट वेबसाइट डिझाइन'
    },
    {
      title: 'FinTech Dashboard',
      category: 'uiux',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&q=85',
      description: language === 'en' ? 'Financial analytics dashboard' : 'आर्थिक विश्लेषण डॅशबोर्ड'
    },
    {
      title: 'EcoStore Branding',
      category: 'branding',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?crop=entropy&cs=srgb&fm=jpg&q=85',
      description: language === 'en' ? 'Sustainable brand identity' : 'शाश्वत ब्रँड ओळख'
    },
    {
      title: 'TravelHub Portal',
      category: 'web',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?crop=entropy&cs=srgb&fm=jpg&q=85',
      description: language === 'en' ? 'Travel booking website' : 'प्रवास बुकिंग वेबसाइट'
    },
    {
      title: 'MediCare App',
      category: 'uiux',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?crop=entropy&cs=srgb&fm=jpg&q=85',
      description: language === 'en' ? 'Healthcare mobile app' : 'हेल्थकेअर मोबाईल अॅप'
    }
  ];

  const categories = [
    { id: 'all', name: language === 'en' ? 'All' : 'सर्व' },
    { id: 'web', name: language === 'en' ? 'Web Design' : 'वेब डिझाइन' },
    { id: 'uiux', name: 'UI/UX' },
    { id: 'branding', name: language === 'en' ? 'Branding' : 'ब्रँडिंग' }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <div className="min-h-screen pt-32 pb-20 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12" data-testid="portfolio-header">
          <h1 className="font-['Playfair_Display'] text-5xl sm:text-6xl font-bold text-white mb-6">
            {language === 'en' ? 'Our Portfolio' : 'आमचे पोर्टफोलिओ'}
          </h1>
          <p className="text-[#A1A1AA] text-lg max-w-2xl mx-auto">
            {language === 'en' 
              ? 'Explore our recent projects and see how we transform ideas into reality' 
              : 'आमचे अलीकडील प्रकल्प एक्सप्लोर करा आणि आम्ही कल्पना वास्तवात कशा रूपांतरित करतो ते पहा'}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12" data-testid="portfolio-filters">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setFilter(category.id)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                filter === category.id
                  ? 'bg-[#FFD700] text-black'
                  : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
              }`}
              data-testid={`filter-${category.id}`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden hover:border-[#FFD700]/30 transition-all duration-300"
              data-testid={`portfolio-item-${index}`}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div>
                    <h3 className="text-white font-bold text-xl mb-2">{project.title}</h3>
                    <p className="text-[#A1A1AA] text-sm">{project.description}</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <span className="inline-block bg-[#51ccc4]/20 text-[#51ccc4] text-xs font-semibold px-3 py-1 rounded-full">
                  {categories.find(cat => cat.id === project.category)?.name || project.category}
                </span>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-[#A1A1AA] text-lg">
              {language === 'en' ? 'No projects found in this category' : 'या श्रेणीमध्ये कोणतेही प्रकल्प आढळले नाहीत'}
            </p>
          </div>
        )}

        <div className="mt-16 text-center bg-gradient-to-br from-[#FFD700]/10 to-[#51ccc4]/10 rounded-xl p-12">
          <h2 className="font-['Playfair_Display'] text-3xl font-bold text-white mb-4">
            {language === 'en' ? 'Want to See Your Project Here?' : 'आपला प्रकल्प येथे पाहू इच्छिता?'}
          </h2>
          <p className="text-[#A1A1AA] mb-6">
            {language === 'en' 
              ? 'Let\'s create something amazing together!' 
              : 'चला एकत्र काहीतरी अद्भुत तयार करूया!'}
          </p>
          <a
            href="/contact"
            className="inline-block bg-[#FFD700] text-black hover:bg-[#FFE44D] font-bold rounded-full px-8 py-3 transition-all shadow-[0_0_15px_rgba(255,215,0,0.3)] hover:shadow-[0_0_25px_rgba(255,215,0,0.5)]"
            data-testid="portfolio-cta"
          >
            {language === 'en' ? 'Start Your Project' : 'आपला प्रकल्प सुरू करा'}
          </a>
        </div>
      </div>
    </div>
  );
};

export default PortfolioPage;
