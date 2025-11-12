import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Vision from "./components/Vision";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "auto";
    };
  }, []);

  return (
    <div className='min-h-screen bg-black'>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Vision />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
