import { useState, useEffect } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import Hero from './home/Hero';
import Services from './home/Services';
import FeaturedProducts from './home/FeaturedProducts';
import WhatsAppModal from './WhatsappModal';

const Home = () => {
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);
  const [isButtonVisible, setIsButtonVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsButtonVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      <Hero />
      <Services />
      <FeaturedProducts />

      {/* WhatsApp floating button */}
      <div
        className={`fixed bottom-6 right-6 z-40 transition-all duration-300 ${
          isButtonVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0 pointer-events-none'
        }`}
      >
        <button
          onClick={() => setIsWhatsAppModalOpen(true)}
          className="w-14 h-14 bg-[#25D366] hover:bg-[#20BD5A] text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all"
          aria-label="Contact us via WhatsApp"
        >
          <FaWhatsapp size={24} />
        </button>
      </div>

      <WhatsAppModal
        isOpen={isWhatsAppModalOpen}
        onClose={() => setIsWhatsAppModalOpen(false)}
      />
    </div>
  );
};

export default Home;
