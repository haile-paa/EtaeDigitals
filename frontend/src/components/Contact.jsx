import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import emailjs from "@emailjs/browser";
import { useLanguage } from "../context/LanguageContext.jsx";

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const { language } = useLanguage();

  // Translation content
  const translations = {
    en: {
      getInTouch: "Get In Touch",
      letsDiscuss: "Let's discuss how we can help your business grow",
      phone: "Phone",
      email: "Email",
      location: "Location",
      sendMessage: "Send Us a Message",
      yourName: "Your Name",
      yourEmail: "Your Email",
      subject: "Subject",
      yourMessage: "Your Message",
      sending: "Sending...",
      sendMessageButton: "Send Message",
      messageSuccess: "Message sent successfully! We'll get back to you soon.",
      messageError:
        "Failed to send message. Please try again or contact us directly.",
      phoneCopied: "Phone number copied!",
      copyPhone: "Click to copy phone number",
    },
    am: {
      getInTouch: "አግኙን",
      letsDiscuss: "ንግድዎ እንዴት እንደሚያድግ ለማወያየት",
      phone: "ስልክ",
      email: "ኢሜይል",
      location: "አድራሻ",
      sendMessage: "መልእክት ይላኩልን",
      yourName: "ስምዎ",
      yourEmail: "ኢሜይልዎ",
      subject: "ርዕስ",
      yourMessage: "መልእክትዎ",
      sending: "በመላክ ላይ...",
      sendMessageButton: "መልእክት ይላኩ",
      messageSuccess: "መልእክትዎ በተሳካ ሁኔታ ተልኳል! በቅርብ ጊዜ እናግኝዎታለን።",
      messageError: "መልእክት ላክተን አልተሳካም። እባክዎ እንደገና ይሞክሩ ወይም በቀጥታ ያግኙን።",
      phoneCopied: "ስልክ ቁጥር ተገልጧል!",
      copyPhone: "ስልክ ቁጥር ለመገልጸት ይጫኑ",
    },
  };

  const t = translations[language];

  const contactInfo = [
    {
      icon: Phone,
      title: t.phone,
      value: "+251 911267542 / +251 911618144",
      action: "tel:+251911267542",
    },
    {
      icon: Mail,
      title: t.email,
      value: "Tilahunsb@gmail.com",
      action: "mailto:Tilahunsb@gmail.com",
    },
    {
      icon: MapPin,
      title: t.location,
      value: "Addis Ababa, Ethiopia",
      action: null,
    },
  ];

  const handleCopyPhone = () => {
    navigator.clipboard.writeText("+251911267542");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const formData = new FormData(e.target);
    const data = {
      from_name: formData.get("name"),
      from_email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };

    try {
      await emailjs.send(
        "service_8ijpsib",
        "template_uqsdkjq",
        data,
        "fJPMAH-KRKkZ5hHXP"
      );

      setSubmitStatus("success");
      e.target.reset();
    } catch (error) {
      console.error("Error sending email:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id='contact' className='py-20 md:py-32 bg-black' ref={ref}>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className='text-center mb-16'
        >
          <h2 className='text-4xl md:text-6xl font-bold mb-4'>
            <span className='text-white'>{t.getInTouch.split(" ")[0]}</span>{" "}
            <span className='text-orange-500'>
              {t.getInTouch.split(" ")[1]}
            </span>
          </h2>
          <div className='w-24 h-1 bg-orange-500 mx-auto mb-6'></div>
          <p className='text-gray-400 text-lg max-w-2xl mx-auto'>
            {t.letsDiscuss}
          </p>
        </motion.div>

        <div className='grid md:grid-cols-3 gap-8 mb-16'>
          {contactInfo.map((info, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className='bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-orange-500 transition-all duration-300 text-center'
            >
              <div className='inline-flex items-center justify-center w-16 h-16 bg-orange-500 rounded-full mb-6'>
                <info.icon className='text-white' size={28} />
              </div>
              <h3 className='text-xl font-bold text-white mb-3'>
                {info.title}
              </h3>
              {info.action ? (
                <a
                  href={info.action}
                  className='text-gray-400 hover:text-orange-500 transition-colors duration-300'
                >
                  {info.value}
                </a>
              ) : (
                <p className='text-gray-400'>{info.value}</p>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className='max-w-2xl mx-auto'
        >
          <div className='bg-gradient-to-br from-gray-900 to-gray-800 p-8 md:p-12 rounded-2xl border border-gray-700'>
            <h3 className='text-2xl font-bold text-white mb-8 text-center'>
              {t.sendMessage}
            </h3>

            {/* Status Messages */}
            {submitStatus === "success" && (
              <div className='mb-6 p-4 bg-green-500/20 border border-green-500 rounded-lg text-green-400 text-center'>
                {t.messageSuccess}
              </div>
            )}

            {submitStatus === "error" && (
              <div className='mb-6 p-4 bg-red-500/20 border border-red-500 rounded-lg text-red-400 text-center'>
                {t.messageError}
              </div>
            )}

            <form className='space-y-6' onSubmit={handleSubmit}>
              <div className='grid md:grid-cols-2 gap-6'>
                <input
                  type='text'
                  name='name'
                  placeholder={t.yourName}
                  required
                  className='w-full bg-black/50 text-white border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors duration-300'
                />
                <input
                  type='email'
                  name='email'
                  placeholder={t.yourEmail}
                  required
                  className='w-full bg-black/50 text-white border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors duration-300'
                />
              </div>
              <input
                type='text'
                name='subject'
                placeholder={t.subject}
                required
                className='w-full bg-black/50 text-white border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors duration-300'
              />
              <textarea
                rows={5}
                name='message'
                placeholder={t.yourMessage}
                required
                className='w-full bg-black/50 text-white border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors duration-300 resize-none'
              ></textarea>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type='submit'
                disabled={isSubmitting}
                className='w-full bg-orange-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-orange-600 transition-colors duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed'
              >
                {isSubmitting ? (
                  <>
                    <div className='w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin'></div>
                    {t.sending}
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    {t.sendMessageButton}
                  </>
                )}
              </motion.button>
            </form>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className='text-center mt-8'
          >
            <button
              onClick={handleCopyPhone}
              className='text-gray-400 hover:text-orange-500 transition-colors duration-300'
            >
              {copied ? t.phoneCopied : t.copyPhone}
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
