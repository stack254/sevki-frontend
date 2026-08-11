import { useState, useEffect } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import Hero from './home/Hero';
import Services from './home/Services';
import FeaturedProducts from './home/FeaturedProducts';
import EquipmentCategories from './home/EquipmentCategories';
import WhatsAppModal from './WhatsappModal';
import Seo from './Seo';
import BuyingGuide from './home/BuyingGuide';
import { SALES_PHONE_E164 } from '../config/contact';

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
      <Seo
        title="Industrial Equipment, Power Tools & Water Pumps"
        description="Shop power tools, water pumps, workshop, food-processing and agricultural machinery from Sevco Machinery. Compare specifications and order through WhatsApp."
        path="/"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Sevco Machinery',
          description: 'Giant dealers in industrial equipment.',
          url: window.location.origin,
          telephone: SALES_PHONE_E164,
          contactPoint: {
            '@type': 'ContactPoint',
            telephone: SALES_PHONE_E164,
            contactType: 'sales',
            availableLanguage: 'English',
          },
        }}
      />
      <Hero />
      <EquipmentCategories />
      <Services />
      <FeaturedProducts />
      <BuyingGuide />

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
