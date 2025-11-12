import { motion } from "framer-motion";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { useLanguage } from "../context/LanguageContext.jsx";

const Footer = () => {
  const { language } = useLanguage();

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
  ];

  // Translation content
  const translations = {
    en: {
      thankYou: "Thank you for considering us for your digital marketing needs",
      rights: "All rights reserved.",
    },
    am: {
      thankYou: "ለዲጂታል ግብይት ፍላጎቶችዎ ስላጠኑን እናመሰግናለን",
      rights: "ሁሉም መብቶች የተጠበቁ ናቸው።",
    },
  };

  const t = translations[language];

  return (
    <footer className='bg-black border-t border-gray-800'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
        <div className='flex flex-col items-center justify-center space-y-8'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className='text-3xl font-bold text-orange-500'
          >
            ETAE<span className='text-white'>DIGITALS</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className='flex space-x-6'
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                aria-label={social.label}
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className='w-12 h-12 flex items-center justify-center bg-gray-800 rounded-full hover:bg-orange-500 transition-colors duration-300'
              >
                <social.icon className='text-white' size={20} />
              </motion.a>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className='text-center'
          >
            <p className='text-gray-400 text-lg mb-4'>{t.thankYou}</p>
            <p className='text-gray-500'>
              &copy; {new Date().getFullYear()} ETAEDIGITALS. {t.rights}
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
