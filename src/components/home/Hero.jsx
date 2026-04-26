import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import hero1 from "../../assets/hero1.jpg";
import hero2 from "../../assets/hero2.jpg";
import hero3 from "../../assets/hero3.jpg";

const slides = [
  {
    title: "New Season Collection",
    subtitle: "Curated streetwear, sneakers & accessories for everyday confidence.",
    image: hero1,
    cta: "Shop Collection",
    link: "/products",
  },
  {
    title: "Latest Sneaker Drops",
    subtitle: "Fresh pairs just landed. Find your next daily rotation.",
    image: hero2,
    cta: "Browse Sneakers",
    link: "/products",
  },
  {
    title: "Weekend Essentials",
    subtitle: "Lightweight layers and comfort fits for every occasion.",
    image: hero3,
    cta: "Explore Styles",
    link: "/products",
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[85vh] min-h-[520px] max-h-[800px] bg-gray-950 overflow-hidden">
      {/* Background image with crossfade */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <img
            src={slides[current].image}
            alt={slides[current].title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="max-w-xl"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
              {slides[current].title}
            </h1>
            <p className="mt-4 text-lg text-gray-300 leading-relaxed">
              {slides[current].subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to={slides[current].link}
                className="inline-flex items-center gap-2 bg-white text-gray-900 px-6 py-3 text-sm font-semibold rounded-lg hover:bg-gray-100 transition-colors"
              >
                {slides[current].cta}
                <FaArrowRight className="text-xs" />
              </Link>
              <Link
                to="/about-us"
                className="inline-flex items-center gap-2 border border-white/30 text-white px-6 py-3 text-sm font-semibold rounded-lg hover:bg-white/10 transition-colors"
              >
                About Us
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slide indicators */}
        <div className="absolute bottom-8 left-4 sm:left-6 lg:left-8 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`h-1 rounded-full transition-all duration-300 ${
                current === index ? "w-8 bg-white" : "w-4 bg-white/40"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
