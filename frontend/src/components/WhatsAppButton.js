import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton = ({ language }) => {
  const message = language === 'en' 
    ? 'Hi, I need a website for my business. Please guide me.' 
    : 'नमस्कार, मला माझ्या व्यवसायासाठी वेबसाइट हवी आहे. कृपया मार्गदर्शन करा.';

  const handleClick = () => {
    const whatsappUrl = `https://wa.me/919699369117?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#1fb855] text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300 group"
      data-testid="whatsapp-button"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
      <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-black/80 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
        {language === 'en' ? 'Chat with us' : 'आमच्याशी संवाद साधा'}
      </span>
    </button>
  );
};

export default WhatsAppButton;
