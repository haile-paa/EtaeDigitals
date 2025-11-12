import { useState, useEffect } from "react";
import { Menu, X, Languages } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../context/LanguageContext.jsx";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, toggleLanguage } = useLanguage();

  // Translation content
  const translations = {
    en: {
      home: "Home",
      about: "About",
      services: "Services",
      vision: "Vision",
      contact: "Contact",
    },
    am: {
      home: "መነሻ",
      about: "ስለኛ",
      services: "አገልግሎቶች",
      vision: "ራዕይ",
      contact: "አግኙን",
    },
  };

  const navLinks = [
    { name: translations[language].home, href: "#hero" },
    { name: translations[language].about, href: "#about" },
    { name: translations[language].services, href: "#services" },
    { name: translations[language].vision, href: "#vision" },
    { name: translations[language].contact, href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-black/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex items-center justify-between h-16 md:h-20'>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className='text-2xl md:text-3xl font-bold text-orange-500'
          >
            ETAE<span className='text-white'>DIGITALS</span>
          </motion.div>

          <div className='hidden md:flex items-center space-x-8'>
            {navLinks.map((link, index) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => scrollToSection(link.href)}
                className='text-white hover:text-orange-500 transition-colors duration-300 font-medium'
              >
                {link.name}
              </motion.button>
            ))}

            {/* Language Switcher */}
            <motion.button
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              onClick={toggleLanguage}
              className='flex items-center gap-2 text-white hover:text-orange-500 transition-colors duration-300 font-medium'
            >
              <Languages size={20} />
              <span>{language === "en" ? "AM" : "EN"}</span>
            </motion.button>
          </div>

          <div className='flex items-center gap-4 md:hidden'>
            {/* Language Switcher for Mobile */}
            <button
              onClick={toggleLanguage}
              className='flex items-center gap-1 text-white hover:text-orange-500 transition-colors duration-300'
            >
              <Languages size={20} />
              <span className='text-sm'>{language === "en" ? "AM" : "EN"}</span>
            </button>

            <button
              className='text-white'
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className='md:hidden bg-black/98 backdrop-blur-md'
          >
            <div className='px-4 py-6 space-y-4'>
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className='block w-full text-left text-white hover:text-orange-500 transition-colors duration-300 font-medium py-2'
                >
                  {link.name}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
