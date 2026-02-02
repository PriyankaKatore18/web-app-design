import React from 'react';
import Marquee from 'react-fast-marquee';

const OfferTicker = ({ language }) => {
  const offers = language === 'en' 
    ? ['Free Website Audit', 'High-Performance Designs', 'Responsive UI', '24/7 Support', 'SEO Optimized', 'Fast Delivery']
    : ['विनामूल्य वेबसाइट ऑडिट', 'उच्च-कार्यक्षमता डिझाइन', 'रिस्पॉन्सिव्ह UI', '24/7 समर्थन', 'SEO ऑप्टिमाइझ', 'जलद वितरण'];

  return (
    <div className="bg-[#FFD700] text-black font-bold py-2 text-sm uppercase tracking-widest" data-testid="offer-ticker">
      <Marquee speed={50} gradient={false}>
        {offers.map((offer, index) => (
          <span key={index} className="mx-8">
            ✨ {offer}
          </span>
        ))}
      </Marquee>
    </div>
  );
};

export default OfferTicker;
