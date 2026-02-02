import React, { useState, useEffect } from 'react';
import { Users, Award, Briefcase, Heart } from 'lucide-react';

const AboutPage = ({ language }) => {
  const [counters, setCounters] = useState({
    projects: 0,
    clients: 0,
    experience: 0,
    satisfaction: 0
  });

  useEffect(() => {
    const targets = {
      projects: 150,
      clients: 100,
      experience: 2,
      satisfaction: 100
    };

    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    const timer = setInterval(() => {
      setCounters(prev => {
        const newCounters = { ...prev };
        let allReached = true;

        Object.keys(targets).forEach(key => {
          if (prev[key] < targets[key]) {
            const increment = Math.ceil(targets[key] / steps);
            newCounters[key] = Math.min(prev[key] + increment, targets[key]);
            allReached = false;
          }
        });

        if (allReached) {
          clearInterval(timer);
        }

        return newCounters;
      });
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const stats = [
    {
      icon: <Briefcase className="w-8 h-8" />,
      value: counters.projects,
      suffix: '+',
      label: language === 'en' ? 'Projects Completed' : 'पूर्ण केलेले प्रकल्प'
    },
    {
      icon: <Users className="w-8 h-8" />,
      value: counters.clients,
      suffix: '+',
      label: language === 'en' ? 'Happy Clients' : 'आनंदी ग्राहक'
    },
    {
      icon: <Award className="w-8 h-8" />,
      value: counters.experience,
      suffix: '+',
      label: language === 'en' ? 'Years Experience' : 'वर्षांचा अनुभव'
    },
    {
      icon: <Heart className="w-8 h-8" />,
      value: counters.satisfaction,
      suffix: '%',
      label: language === 'en' ? 'Client Satisfaction' : 'ग्राहक समाधान'
    }
  ];

  const team = [
    {
      name: 'Swami Patel',
      role: language === 'en' ? 'Founder & Lead Designer' : 'संस्थापक आणि लीड डिझायनर',
      image: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?crop=entropy&cs=srgb&fm=jpg&q=85'
    },
    {
      name: 'Priya Sharma',
      role: language === 'en' ? 'UI/UX Specialist' : 'UI/UX तज्ञ',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=srgb&fm=jpg&q=85'
    },
    {
      name: 'Raj Kumar',
      role: language === 'en' ? 'Full Stack Developer' : 'फुल स्टॅक डेव्हलपर',
      image: 'https://images.unsplash.com/photo-1659353221237-6a1cfb73fd90?crop=entropy&cs=srgb&fm=jpg&q=85'
    }
  ];

  const values = [
    {
      title: language === 'en' ? 'Innovation' : 'नवकल्पना',
      description: language === 'en' 
        ? 'We stay ahead of trends and embrace new technologies' 
        : 'आम्ही ट्रेंडच्या पुढे राहतो आणि नवीन तंत्रज्ञान स्वीकारतो'
    },
    {
      title: language === 'en' ? 'Quality' : 'गुणवत्ता',
      description: language === 'en' 
        ? 'Every project receives our full attention to detail' 
        : 'प्रत्येक प्रकल्पाला तपशीलाकडे आमचे पूर्ण लक्ष मिळते'
    },
    {
      title: language === 'en' ? 'Customer Focus' : 'ग्राहक लक्ष',
      description: language === 'en' 
        ? 'Your success is our priority and motivation' 
        : 'आपले यश आमचे प्राधान्य आणि प्रेरणा आहे'
    },
    {
      title: language === 'en' ? 'Integrity' : 'प्रामाणिकपणा',
      description: language === 'en' 
        ? 'Honest communication and transparent processes' 
        : 'प्रामाणिक संप्रेषण आणि पारदर्शक प्रक्रिया'
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16" data-testid="about-header">
          <h1 className="font-['Playfair_Display'] text-5xl sm:text-6xl font-bold text-white mb-6">
            {language === 'en' ? 'About Us' : 'आमच्याबद्दल'}
          </h1>
          <p className="text-[#A1A1AA] text-lg max-w-3xl mx-auto">
            {language === 'en' 
              ? 'We are a passionate team of designers and developers dedicated to creating exceptional digital experiences that help businesses grow and succeed online.' 
              : 'आम्ही डिझायनर्स आणि डेव्हलपर्सची एक उत्कट टीम आहोत जी व्यवसायांना ऑनलाइन वाढण्यास आणि यशस्वी होण्यास मदत करणारे अपवादात्मक डिजिटल अनुभव तयार करण्यासाठी समर्पित आहे.'}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20" data-testid="stats-section">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 text-center hover:border-[#FFD700]/30 transition-all duration-300"
              data-testid={`stat-${index}`}
            >
              <div className="text-[#FFD700] flex justify-center mb-4">{stat.icon}</div>
              <div className="text-4xl font-bold text-white mb-2">
                {stat.value}{stat.suffix}
              </div>
              <p className="text-[#A1A1AA] text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div data-testid="mission-section">
            <h2 className="font-['Playfair_Display'] text-3xl font-bold text-white mb-6">
              {language === 'en' ? 'Our Mission' : 'आमचे ध्येय'}
            </h2>
            <p className="text-[#A1A1AA] mb-4">
              {language === 'en' 
                ? 'At Swami Web Design, our mission is to empower businesses with stunning, functional websites that drive results. We believe that great design should be accessible to everyone, from startups to established enterprises.' 
                : 'स्वामी वेब डिझाइनमध्ये, आमचे ध्येय व्यवसायांना आश्चर्यकारक, कार्यात्मक वेबसाइट्सद्वारे सशक्त करणे आहे जे परिणाम देतात.'}
            </p>
            <p className="text-[#A1A1AA]">
              {language === 'en' 
                ? 'We combine creativity with technical expertise to deliver websites that not only look beautiful but also perform exceptionally well. Our goal is to help you stand out in the digital landscape and achieve your business objectives.' 
                : 'आम्ही केवळ सुंदर दिसणार्‍या वेबसाइट्स देण्यासाठी तांत्रिक कौशल्यासह सर्जनशीलता एकत्र करतो जे अपवादात्मकरित्या चांगले कार्य करतात.'}
            </p>
          </div>

          <div data-testid="vision-section">
            <h2 className="font-['Playfair_Display'] text-3xl font-bold text-white mb-6">
              {language === 'en' ? 'Our Vision' : 'आमची दृष्टी'}
            </h2>
            <p className="text-[#A1A1AA] mb-4">
              {language === 'en' 
                ? 'We envision a digital world where every business, regardless of size, has a powerful online presence that reflects their unique identity and values. We strive to be the leading web design agency that transforms ideas into reality.' 
                : 'आम्ही एक डिजिटल जग पाहतो जिथे प्रत्येक व्यवसायाची, आकाराचा विचार न करता, एक शक्तिशाली ऑनलाइन उपस्थिती आहे जी त्यांची अनन्य ओळख आणि मूल्ये प्रतिबिंबित करते.'}
            </p>
            <p className="text-[#A1A1AA]">
              {language === 'en' 
                ? 'Through innovation, dedication, and exceptional customer service, we aim to set new standards in web design and development, creating digital experiences that inspire and engage.' 
                : 'नवकल्पना, समर्पण आणि अपवादात्मक ग्राहक सेवेद्वारे, आम्ही वेब डिझाइन आणि विकासामध्ये नवीन मानके सेट करण्याचे लक्ष्य ठेवतो.'}
            </p>
          </div>
        </div>

        <div className="mb-20" data-testid="values-section">
          <h2 className="font-['Playfair_Display'] text-4xl font-bold text-white text-center mb-12">
            {language === 'en' ? 'Our Values' : 'आमची मूल्ये'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:border-[#51ccc4]/30 transition-all duration-300"
                data-testid={`value-${index}`}
              >
                <h3 className="text-xl font-bold text-[#FFD700] mb-3">{value.title}</h3>
                <p className="text-[#A1A1AA] text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-20" data-testid="team-section">
          <h2 className="font-['Playfair_Display'] text-4xl font-bold text-white text-center mb-12">
            {language === 'en' ? 'Meet Our Team' : 'आमची टीम भेटा'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden hover:border-[#FFD700]/30 transition-all duration-300 group"
                data-testid={`team-member-${index}`}
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                  <p className="text-[#51ccc4]">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center bg-gradient-to-br from-[#FFD700]/10 to-[#51ccc4]/10 rounded-xl p-12">
          <h2 className="font-['Playfair_Display'] text-3xl font-bold text-white mb-4">
            {language === 'en' ? 'Ready to Work With Us?' : 'आमच्याबरोबर काम करण्यास तयार आहात?'}
          </h2>
          <p className="text-[#A1A1AA] mb-6">
            {language === 'en' 
              ? 'Let\'s build something amazing together!' 
              : 'चला एकत्र काहीतरी अद्भुत तयार करूया!'}
          </p>
          <a
            href="/contact"
            className="inline-block bg-[#FFD700] text-black hover:bg-[#FFE44D] font-bold rounded-full px-8 py-3 transition-all shadow-[0_0_15px_rgba(255,215,0,0.3)] hover:shadow-[0_0_25px_rgba(255,215,0,0.5)]"
            data-testid="about-cta"
          >
            {language === 'en' ? 'Get in Touch' : 'संपर्कात रहा'}
          </a>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
