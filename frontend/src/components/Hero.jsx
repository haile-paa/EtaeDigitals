import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "../context/LanguageContext.jsx";

const Hero = () => {
  const { language } = useLanguage();

  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  // Translation content
  const translations = {
    en: {
      digital: "DIGITAL",
      marketing: "MARKETING",
      tagline: "We help brands connect, inspire, and grow online",
      discoverMore: "Discover More",
    },
    am: {
      digital: "DIGITAL",
      marketing: "MARKETING",
      tagline: "ብራንዶች እንዲገናኙ፣ እንዲያነሳሱ እና እንዲያድጉ እንረዳቸዋለን !",
      discoverMore: "ተጨማሪ ይመልከቱ",
    },
  };

  const t = translations[language];

  return (
    <section
      id='hero'
      className='relative min-h-screen flex items-center justify-center overflow-hidden bg-black'
    >
      <div className='absolute inset-0 overflow-hidden'>
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className='absolute -top-1/2 -left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl'
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className='absolute -bottom-1/2 -right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl'
        />
      </div>

      <div className='relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className='text-5xl sm:text-6xl md:text-8xl font-bold mb-6'
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className='text-orange-500'>{t.digital}</span>
            <br />
            <span className='text-white'>{t.marketing}</span>
          </motion.h1>

          <motion.p
            className='text-xl sm:text-2xl md:text-3xl text-gray-300 max-w-3xl mx-auto mb-12'
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {t.tagline}
          </motion.p>

          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToAbout}
            className='bg-orange-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-orange-600 transition-colors duration-300 shadow-lg hover:shadow-orange-500/50'
          >
            {t.discoverMore}
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className='absolute bottom-8 left-1/2 transform -translate-x-1/2'
        >
          <motion.button
            onClick={scrollToAbout}
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className='text-orange-500'
          >
            <ChevronDown size={40} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
