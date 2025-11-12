import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Share2,
  Megaphone,
  Layout,
  Video,
  Camera,
  Palette,
  Globe,
  Search,
} from "lucide-react";

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      icon: Share2,
      title: "Social Media Marketing",
      description:
        "Engage your audience across all major platforms with compelling content.",
    },
    {
      icon: Megaphone,
      title: "Influencer Marketing",
      description:
        "Connect with the right influencers to amplify your brand message.",
    },
    {
      icon: Layout,
      title: "Website Development",
      description:
        "Build stunning, responsive websites that convert visitors into customers.",
    },
    {
      icon: Video,
      title: "Video Production",
      description:
        "Create captivating video content that tells your brand story.",
    },
    {
      icon: Camera,
      title: "Photography",
      description:
        "Professional photography services that showcase your brand beautifully.",
    },
    {
      icon: Palette,
      title: "Graphic Designing",
      description:
        "Eye-catching designs that communicate your brand identity effectively.",
    },
    {
      icon: Globe,
      title: "Digital Branding",
      description:
        "Comprehensive branding solutions that make your business stand out.",
    },
    {
      icon: Search,
      title: "SEO Services",
      description:
        "Improve your online visibility and drive organic traffic to your site.",
    },
  ];

  return (
    <section id='services' className='py-20 md:py-32 bg-black' ref={ref}>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className='text-center mb-16'
        >
          <h2 className='text-4xl md:text-6xl font-bold mb-4'>
            <span className='text-white'>Our</span>{" "}
            <span className='text-orange-500'>Services</span>
          </h2>
          <div className='w-24 h-1 bg-orange-500 mx-auto mb-6'></div>
          <p className='text-gray-400 text-lg max-w-2xl mx-auto'>
            Comprehensive digital solutions tailored to your business needs
          </p>
        </motion.div>

        <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8'>
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className='bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-orange-500 transition-all duration-300 group cursor-pointer'
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className='inline-flex items-center justify-center w-16 h-16 bg-orange-500 rounded-xl mb-6 group-hover:shadow-lg group-hover:shadow-orange-500/50'
              >
                <service.icon className='text-white' size={32} />
              </motion.div>
              <h3 className='text-xl font-bold text-white mb-4 group-hover:text-orange-500 transition-colors duration-300'>
                {service.title}
              </h3>
              <p className='text-gray-400 leading-relaxed'>
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
