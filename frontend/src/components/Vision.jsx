import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Eye, Target } from "lucide-react";
import { useLanguage } from "../context/LanguageContext.jsx";

const Vision = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { language } = useLanguage();

  // Translation content
  const translations = {
    en: {
      visionTitle: "Vision & Mission",
      ourVision: "Our Vision",
      visionText:
        "To be the leading digital marketing agency that empowers businesses to reach their full potential in the digital world. We envision a future where every brand, regardless of size, can harness the power of digital marketing to create meaningful connections with their audience.",
      ourMission: "Our Mission",
      missionText:
        "To deliver innovative, data-driven digital marketing solutions that drive measurable results. We are committed to understanding our clients' unique needs and crafting strategies that not only meet but exceed their expectations, fostering long-term growth and success.",
      readyToTransform: "Ready to Transform Your Digital Presence?",
      letsWorkTogether:
        "Let's work together to create a digital strategy that drives real results",
      getInTouch: "Get In Touch",
    },
    am: {
      visionTitle: "ራዕይ እና ተልዕኮ",
      ourVision: "የእኛ ራዕይ",
      visionText:
        "ንግዶች በዲጂታል ዓለም ውስጥ ሙሉ እምቅ እንዲደርሱ የሚያማክን አቀንቃኝ የዲጂታል ግብይት አጀንዲ መሆን። እያንዳንዱ ምርት ምልክት በዲጂታል ግብይት ኃይል በመጠቀም ከተመለከተው ህዝብ ጋር ትርጉም ያለው ግንኙነት እንዲፈጥር የሚያስችል የወደፊት ራዕይ አለን።",
      ourMission: "የእኛ ተልዕኮ",
      missionText:
        "ሊለካ የሚችል ውጤት የሚያስገኙ ፈጠራዊ፣ በውሂብ ላይ የተመሰረቱ የዲጂታል ግብይት መፍትሄዎችን ማቅረብ። የደንበኞቻችንን ልዩ ፍላጎቶች ለመረዳት እና የሚጠብቁትን ብቻ ሳይሆን ከሚጠብቁት በላይ የሆነ ስትራቴጂዎችን በመፍጠር ረጅም ጊዜ የሚቆይ እድገት እና ስኬት እንዲፈጠር ቁርጠኞች ነን።",
      readyToTransform: "የዲጂታል ተጨባጭነትዎን ለመቀየር ዝግጁ ነዎት?",
      letsWorkTogether: "እውነተኛ ውጤት የሚያስገኙ የዲጂታል ስትራቴጂ ለመፍጠር አብረን እንስራ",
      getInTouch: "አግኙን",
    },
  };

  const t = translations[language];

  return (
    <section id='vision' className='py-20 md:py-32 bg-gray-100' ref={ref}>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className='text-center mb-16'
        >
          <h2 className='text-4xl md:text-6xl font-bold mb-4'>
            <span className='text-orange-500'>
              {t.visionTitle.split(" ")[0]}
            </span>{" "}
            <span className='text-black'>{t.visionTitle.split(" ")[1]}</span>{" "}
            {t.visionTitle.split(" ")[2] && (
              <>
                <span className='text-orange-500'>
                  {t.visionTitle.split(" ")[2]}
                </span>
              </>
            )}
          </h2>
          <div className='w-24 h-1 bg-orange-500 mx-auto'></div>
        </motion.div>

        <div className='grid md:grid-cols-2 gap-8 md:gap-12'>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className='relative'
          >
            <div className='absolute -top-8 -left-8 text-9xl font-bold text-orange-500/10'>
              01
            </div>
            <div className='relative bg-white p-8 md:p-12 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300'>
              <div className='inline-flex items-center justify-center w-20 h-20 bg-orange-500 rounded-full mb-6'>
                <Eye className='text-white' size={40} />
              </div>
              <h3 className='text-3xl font-bold mb-6 text-black'>
                {t.ourVision}
              </h3>
              <p className='text-gray-700 text-lg leading-relaxed'>
                {t.visionText}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className='relative'
          >
            <div className='absolute -top-8 -left-8 text-9xl font-bold text-orange-500/10'>
              02
            </div>
            <div className='relative bg-black p-8 md:p-12 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300'>
              <div className='inline-flex items-center justify-center w-20 h-20 bg-orange-500 rounded-full mb-6'>
                <Target className='text-white' size={40} />
              </div>
              <h3 className='text-3xl font-bold mb-6 text-white'>
                {t.ourMission}
              </h3>
              <p className='text-gray-300 text-lg leading-relaxed'>
                {t.missionText}
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className='mt-16 text-center'
        >
          <div className='bg-gradient-to-r from-orange-500 to-orange-600 p-12 rounded-2xl shadow-2xl'>
            <h3 className='text-3xl md:text-4xl font-bold text-white mb-6'>
              {t.readyToTransform}
            </h3>
            <p className='text-white/90 text-lg mb-8 max-w-2xl mx-auto'>
              {t.letsWorkTogether}
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() =>
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className='bg-white text-orange-500 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors duration-300 shadow-lg'
            >
              {t.getInTouch}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Vision;
