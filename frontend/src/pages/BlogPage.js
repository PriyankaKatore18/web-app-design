import React from 'react';
import { Calendar, User, ArrowRight } from 'lucide-react';

const BlogPage = ({ language }) => {
  const blogs = [
    {
      title: language === 'en' ? 'The Importance of Mobile-Responsive Design' : 'मोबाईल-रिस्पॉन्सिव्ह डिझाइनचे महत्त्व',
      excerpt: language === 'en' 
        ? 'Learn why mobile-responsive design is crucial for your website\'s success in 2025 and beyond.' 
        : '2025 आणि त्यापुढे आपल्या वेबसाइटच्या यशासाठी मोबाईल-रिस्पॉन्सिव्ह डिझाइन का महत्त्वाचे आहे ते जाणून घ्या.',
      author: 'Swami Patel',
      date: '16 Jan 2025',
      image: 'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?crop=entropy&cs=srgb&fm=jpg&q=85',
      category: language === 'en' ? 'Design' : 'डिझाइन'
    },
    {
      title: language === 'en' ? 'SEO Best Practices for 2025' : '2025 साठी SEO सर्वोत्तम पद्धती',
      excerpt: language === 'en' 
        ? 'Discover the latest SEO strategies to boost your website ranking and drive organic traffic.' 
        : 'आपल्या वेबसाइट रँकिंग वाढविण्यासाठी आणि ऑर्गॅनिक ट्रॅफिक चालविण्यासाठी नवीनतम SEO धोरणे शोधा.',
      author: 'Priya Sharma',
      date: '12 Jan 2025',
      image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?crop=entropy&cs=srgb&fm=jpg&q=85',
      category: 'SEO'
    },
    {
      title: language === 'en' ? 'How to Choose the Right Domain Name' : 'योग्य डोमेन नाव कसे निवडावे',
      excerpt: language === 'en' 
        ? 'A comprehensive guide to selecting a domain name that aligns with your brand and goals.' 
        : 'आपल्या ब्रँड आणि उद्दिष्टांशी संरेखित करणारे डोमेन नाव निवडण्यासाठी एक सर्वसमावेशक मार्गदर्शक.',
      author: 'Raj Kumar',
      date: '10 Jan 2025',
      image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?crop=entropy&cs=srgb&fm=jpg&q=85',
      category: language === 'en' ? 'Tips' : 'टिप्स'
    },
    {
      title: language === 'en' ? 'The Power of Color Psychology in Web Design' : 'वेब डिझाइनमध्ये रंग मानसशास्त्राची शक्ती',
      excerpt: language === 'en' 
        ? 'Explore how colors influence user behavior and how to use them effectively in your designs.' 
        : 'रंग वापरकर्ता वर्तनावर कसा प्रभाव टाकतात आणि आपल्या डिझाइनमध्ये ते प्रभावीपणे कसे वापरावे ते एक्सप्लोर करा.',
      author: 'Swami Patel',
      date: '8 Jan 2025',
      image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?crop=entropy&cs=srgb&fm=jpg&q=85',
      category: language === 'en' ? 'Design' : 'डिझाइन'
    },
    {
      title: language === 'en' ? 'Understanding Website Loading Speed' : 'वेबसाइट लोडिंग गती समजून घेणे',
      excerpt: language === 'en' 
        ? 'Why website speed matters and practical tips to improve your site\'s performance.' 
        : 'वेबसाइट गती का महत्त्वाची आहे आणि आपल्या साइटची कार्यक्षमता सुधारण्यासाठी व्यावहारिक टिप्स.',
      author: 'Priya Sharma',
      date: '5 Jan 2025',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&q=85',
      category: language === 'en' ? 'Performance' : 'कार्यक्षमता'
    },
    {
      title: language === 'en' ? 'Creating an Effective Landing Page' : 'एक प्रभावी लँडिंग पृष्ठ तयार करणे',
      excerpt: language === 'en' 
        ? 'Essential elements and strategies for building landing pages that convert visitors into customers.' 
        : 'अभ्यागतांना ग्राहकांमध्ये रूपांतरित करणारी लँडिंग पृष्ठे तयार करण्यासाठी आवश्यक घटक आणि धोरणे.',
      author: 'Raj Kumar',
      date: '2 Jan 2025',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=srgb&fm=jpg&q=85',
      category: language === 'en' ? 'Marketing' : 'विपणन'
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16" data-testid="blog-header">
          <h1 className="font-['Playfair_Display'] text-5xl sm:text-6xl font-bold text-white mb-6">
            {language === 'en' ? 'Our Blog' : 'आमचा ब्लॉग'}
          </h1>
          <p className="text-[#A1A1AA] text-lg max-w-2xl mx-auto">
            {language === 'en' 
              ? 'Insights, tips, and trends in web design and digital marketing' 
              : 'वेब डिझाइन आणि डिजिटल मार्केटिंगमध्ये अंतर्दृष्टी, टिप्स आणि ट्रेंड'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <article
              key={index}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden hover:border-[#FFD700]/30 transition-all duration-300 group"
              data-testid={`blog-card-${index}`}
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-block bg-[#51ccc4]/20 text-[#51ccc4] text-xs font-semibold px-3 py-1 rounded-full">
                    {blog.category}
                  </span>
                  <div className="flex items-center text-[#A1A1AA] text-xs">
                    <Calendar className="w-4 h-4 mr-1" />
                    {blog.date}
                  </div>
                </div>

                <h2 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-[#FFD700] transition-colors">
                  {blog.title}
                </h2>

                <p className="text-[#A1A1AA] text-sm mb-4 line-clamp-3">
                  {blog.excerpt}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center text-[#A1A1AA] text-sm">
                    <User className="w-4 h-4 mr-2" />
                    {blog.author}
                  </div>
                  <button className="text-[#FFD700] hover:text-[#FFE44D] transition-colors flex items-center text-sm font-semibold">
                    {language === 'en' ? 'Read More' : 'अधिक वाचा'}
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 text-center bg-gradient-to-br from-[#FFD700]/10 to-[#51ccc4]/10 rounded-xl p-12">
          <h2 className="font-['Playfair_Display'] text-3xl font-bold text-white mb-4">
            {language === 'en' ? 'Stay Updated' : 'अपडेट रहा'}
          </h2>
          <p className="text-[#A1A1AA] mb-6">
            {language === 'en' 
              ? 'Subscribe to our newsletter for the latest articles and updates.' 
              : 'नवीनतम लेख आणि अपडेटसाठी आमच्या वृत्तपत्राची सदस्यता घ्या.'}
          </p>
          <a
            href="/#newsletter"
            className="inline-block bg-[#FFD700] text-black hover:bg-[#FFE44D] font-bold rounded-full px-8 py-3 transition-all shadow-[0_0_15px_rgba(255,215,0,0.3)] hover:shadow-[0_0_25px_rgba(255,215,0,0.5)]"
            data-testid="newsletter-cta"
          >
            {language === 'en' ? 'Subscribe Now' : 'आता सबस्क्राइब करा'}
          </a>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
