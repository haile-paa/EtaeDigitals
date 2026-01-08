import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Target, Users, TrendingUp } from "lucide-react";
import { useLanguage } from "../context/LanguageContext.jsx";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { language } = useLanguage();

  // Translation content
  const translations = {
    en: {
      aboutTitle: "About Us",
      yearsOfExcellence: "Years of Excellence",
      aboutText1:
        "We are a full-service digital marketing agency dedicated to helping businesses thrive in the digital landscape. Our team of experts combines creativity with data-driven strategies to deliver exceptional results.",
      aboutText2:
        "From social media management to comprehensive branding solutions, we provide end-to-end services that elevate your brand and drive measurable growth.",
      strategicApproach: "Strategic Approach",
      clientFocused: "Client-Focused",
      resultsDriven: "Results Driven",
    },
    am: {
      aboutTitle: "ስለ እኛ",
      yearsOfExcellence: "የልምድ አመታት",
      aboutText1:
        "በ እቴ ዲጂታል ማርኬቲንግ ፣ ሃሳቦችን ወደ ህይወት ማምጣት ላይ የምንሰራ ዲጂታል ፈጣሪዎች ነን።ስክሪፕቶችን መፃፍ፣ ቪዲዮዎችን ማስተካከል፣ ትኩስ ይዘት መፍጠር ወይም ማህበራዊ ሚዲያንማስተዳደር፣ የምርት ስሞች ከሰዎች ጋር በሚገናኙ መንገዶች ታሪካቸውን እንዲያካፍሉእናግዛቸዋለን።",
      aboutText2: "ግባችን የምርት ስምዎን ጎልቶ እንዲወጣ ለማድረግ፣ በፈጠራ እና በስልትእንዲያድግ ማገዝ ነው።",
      strategicApproach: "ዘርጋታን አቀራረብ",
      clientFocused: "በደንበኛ ላይ ትኩረት",
      resultsDriven: "ውጤት ላይ ያተኮረ",
    },
  };

  const t = translations[language];

  const features = [
    { icon: Target, text: t.strategicApproach },
    { icon: Users, text: t.clientFocused },
    { icon: TrendingUp, text: t.resultsDriven },
  ];

  return (
    <section id='about' className='py-20 md:py-32 bg-gray-100' ref={ref}>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className='text-center mb-16'
        >
          <h2 className='text-4xl md:text-6xl font-bold mb-4'>
            <span className='text-orange-500'>
              {t.aboutTitle.split(" ")[0]}
            </span>{" "}
            <span className='text-black'>{t.aboutTitle.split(" ")[1]}</span>
          </h2>
          <div className='w-24 h-1 bg-orange-500 mx-auto'></div>
        </motion.div>

        <div className='grid md:grid-cols-2 gap-12 items-center'>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className='relative'>
              <div className='absolute -inset-4 bg-orange-500/20 rounded-2xl transform rotate-3'></div>
              <div className='relative bg-black rounded-2xl p-8 md:p-12 shadow-2xl'>
                <div className='text-orange-500 text-6xl md:text-8xl font-bold mb-4'>
                  10
                </div>
                <p className='text-white text-xl md:text-2xl'>
                  {t.yearsOfExcellence}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className='space-y-6'
          >
            <p className='text-gray-700 text-lg leading-relaxed'>
              {t.aboutText1}
            </p>
            <p className='text-gray-700 text-lg leading-relaxed'>
              {t.aboutText2}
            </p>

            <div className='grid grid-cols-3 gap-4 pt-8'>
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.6 + index * 0.1 }}
                  className='text-center'
                >
                  <div className='inline-flex items-center justify-center w-16 h-16 bg-orange-500 rounded-full mb-3'>
                    <feature.icon className='text-white' size={28} />
                  </div>
                  <p className='text-sm font-semibold text-gray-800'>
                    {feature.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
