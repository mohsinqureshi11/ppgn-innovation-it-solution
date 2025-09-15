import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useRef } from "react";
import { useState } from "react";
import {
  ArrowRight,
  Shield,
  Code,
  Server,
  Smartphone,
  CheckCircle,
  Star,
  Info,
  Layers,
  Folder,
  MessageCircle,
  PhoneCall,
  Menu,
  Phone,
  Mail,
  MapPin,
  X,
  Home,
} from "lucide-react";

// Init AOS
const useAOS = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: "ease-in-out" });
  }, []);
};

// === Side Navbar (Main Navigation) ===
const SideNav = () => {

  const links = [
    { name: "Home", id: "home", icon: <Home size={20} /> },
    { name: "About", id: "about", icon: <Info size={20} /> },
    { name: "Phone Showcase", id: "phone-showcase", icon: <Smartphone size={20} /> },
    { name: "Services", id: "services", icon: <Layers size={20} /> },
    { name: "Projects", id: "projects", icon: <Folder size={20} /> },
    { name: "Why Choose Us", id: "why-choose-us", icon: <Star size={20} /> },
    { name: "Testimonials", id: "testimonials", icon: <MessageCircle size={20} /> },
    { name: "Contact", id: "contact", icon: <PhoneCall size={20} /> },
  ];

  return (
    <>
      {/* === Toggle Button for Mobile === */}
      <button
        type="button"
        className="fixed top-16 left-4 z-50 bg-gradient-to-r from-theme-sage to-theme-medium-sage p-2 rounded-lg text-theme-white shadow-lg lg:hidden"
      >
        <Menu size={22} />
      </button>

      {/* === SideNav === */}
      <motion.aside
        initial={{ width: 20 }}
        whileHover={{ width: 60 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="fixed left-0 top-12 h-[calc(100%-48px)] bg-transparent flex flex-col z-40 overflow-hidden hover:bg-gradient-to-b hover:from-theme-periwinkle3/30 hover:to-theme-periwinkle1/20 hover:backdrop-blur-sm"
      >
        <div className="flex-1 flex flex-col py-6 space-y-6">
          {links.map((l, i) => (
            <motion.button
              key={i}
              type="button"
              onClick={() => {
                const el = document.getElementById(l.id);
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="group relative flex items-center justify-center h-10 w-full"
            >
              {/* Icon (visible only on hover) */}
              <span className="flex-shrink-0 opacity-0 group-hover:opacity-100 text-theme-jordy group-hover:text-theme-periwinkle1 transition-all duration-300">
                {l.icon}
              </span>

              {/* Text (appears on hover) */}
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                whileHover={{ opacity: 1, x: 0 }}
                className="absolute left-16 whitespace-nowrap font-medium text-white bg-theme-periwinkle3/90 px-2 py-1 rounded pointer-events-none"
              >
                {l.name}
              </motion.span>

              {/* Underline that always shows */}
              <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 w-6 bg-gradient-to-r from-theme-periwinkle1 to-theme-jordy transition-all duration-300" />
            </motion.button>
          ))}
        </div>
      </motion.aside>
    </>
  );
};

 
// Hero Section
const Hero = () => {
  const navigate = useNavigate();

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-theme-white to-theme-cream dark:from-theme-black dark:to-theme-dark">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-theme-black/20 dark:bg-theme-black/40 z-0"></div>
      
      {/* Enhanced Animated Background Blobs with AOS */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute -top-1/2 -right-1/4 w-full h-full bg-gradient-to-r from-theme-sage/30 to-theme-medium-sage/30 dark:from-theme-sage/10 dark:to-theme-medium-sage/10 rounded-full filter blur-3xl animate-blob"
          data-aos="fade"
          data-aos-duration="1000"
          data-aos-easing="ease-out-cubic"
        ></div>
        <div 
          className="absolute -bottom-1/4 -left-1/4 w-full h-full bg-gradient-to-r from-theme-medium-sage/30 to-theme-mint/30 dark:from-theme-medium-sage/10 dark:to-theme-mint/10 rounded-full filter blur-3xl animate-blob animation-delay-1000"
          data-aos="fade"
          data-aos-duration="1000"
          data-aos-delay="100"
          data-aos-easing="ease-out-cubic"
        ></div>
        <div 
          className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-gradient-to-r from-theme-mint/30 to-theme-cream/30 dark:from-theme-mint/10 dark:to-theme-cream/10 rounded-full filter blur-3xl animate-blob animation-delay-2000"
          data-aos="fade"
          data-aos-duration="1000"
          data-aos-delay="200"
          data-aos-easing="ease-out-cubic"
        ></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-6xl w-full">
        {/* Main Heading with Staggered Animation */}
        <div className="overflow-hidden">
          <h1 
            className="text-6xl sm:text-7xl lg:text-8xl font-black mb-6 leading-tight"
            data-aos="fade-up"
            data-aos-duration="600"
            data-aos-easing="ease-out-cubic"
          >
            <span className="block bg-gradient-to-r from-theme-dark-sage via-theme-sage to-theme-medium-sage bg-clip-text text-transparent"
                  data-aos="fade-up"
                  data-aos-duration="500"
                  data-aos-delay="50"
                  data-aos-easing="ease-out-cubic">
              PPGN
            </span>
            <span className="block text-4xl sm:text-5xl lg:text-6xl font-light text-theme-dark dark:text-theme-cream mt-2"
                  data-aos="fade-up"
                  data-aos-duration="500"
                  data-aos-delay="150"
                  data-aos-easing="ease-out-cubic">
              Innovation IT Solution
            </span>
          </h1>
        </div>

        {/* Animated Tagline */}
        <div className="overflow-hidden">
          <p
            className="text-xl sm:text-2xl text-gray-200 mb-12 max-w-4xl mx-auto leading-relaxed"
            data-aos="fade-up"
            data-aos-duration="500"
            data-aos-delay="200"
            data-aos-easing="ease-out-cubic"
          >
            We turn your ideas into{" "}
            <span className="text-theme-sage font-semibold" 
                  data-aos="fade-up" 
                  data-aos-duration="400"
                  data-aos-delay="250"
                  data-aos-easing="ease-out-cubic">powerful apps</span>,{" "}
            <span className="text-theme-medium-sage font-semibold" 
                  data-aos="fade-up" 
                  data-aos-duration="400"
                  data-aos-delay="300"
                  data-aos-easing="ease-out-cubic">modern websites</span>,
            and{" "}
            <span className="text-theme-dark-sage font-semibold" 
                  data-aos="fade-up" 
                  data-aos-duration="400"
                  data-aos-delay="350"
                  data-aos-easing="ease-out-cubic">
              digital solutions
            </span>
            .
          </p>
        </div>

        {/* Animated CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <motion.div
            data-aos="fade-up"
            data-aos-delay="300"
            data-aos-duration="500"
            data-aos-easing="ease-out-cubic"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <button
              onClick={() => navigate("/contact")}
              className="group relative bg-gradient-to-r from-theme-sage to-theme-medium-sage hover:from-theme-dark-sage hover:to-theme-sage px-10 py-5 rounded-2xl shadow-glass hover:shadow-glass-hover flex items-center gap-3 font-bold text-lg text-theme-white w-full sm:w-auto"
            >
              <span>Start Now</span>
              <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </motion.div>

          <motion.div
            data-aos="fade-up"
            data-aos-delay="400"
            data-aos-duration="500"
            data-aos-easing="ease-out-cubic"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <button
              onClick={() => navigate("/portfolio")}
              className="border-2 border-theme-sage/30 hover:border-theme-sage/60 px-10 py-5 rounded-2xl font-bold text-lg text-theme-dark dark:text-theme-cream hover:bg-theme-sage/10 transition-all duration-300 w-full sm:w-auto"
            >
              View Our Work
            </button>
          </motion.div>
        </div>

        {/* Animated Stats */}
        <div 
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-4xl mx-auto"
          data-aos="fade-up"
          data-aos-delay="500"
          data-aos-easing="ease-out-cubic"
        >
          {[
            { number: '50+', label: 'Projects Completed' },
            { number: '98%', label: 'Client Satisfaction' },
            { number: '10+', label: 'Years Experience' },
            { number: '100%', label: 'Support' }
          ].map((stat, index) => (
            <div 
              key={index} 
              className="text-center"
              data-aos="fade-up"
              data-aos-delay={600 + (index * 50)}
              data-aos-easing="ease-out-cubic"
            >
              <div className="text-3xl md:text-4xl font-bold text-theme-dark dark:text-theme-cream">
                {stat.number}
              </div>
              <p className="text-sm md:text-base text-gray-300 dark:text-gray-400 mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <div 
          className="absolute bottom-10 left-0 right-0 flex justify-center"
          data-aos="fade-up"
          data-aos-delay="800"
          data-aos-offset="-200"
          data-aos-easing="ease-out-cubic"
        >
          <div className="group flex flex-col items-center cursor-pointer">
            <span className="text-sm text-gray-400 dark:text-gray-500 mb-2 group-hover:text-theme-sage transition-colors">
              Scroll Down
            </span>
            <div className="w-10 h-16 border-2 border-gray-400 dark:border-gray-600 rounded-full flex justify-center p-2 group-hover:border-theme-sage transition-colors">
              <div className="w-1 h-6 bg-theme-sage rounded-full animate-bounce"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// === About Section ===
const About = () => (
  <section id="about" className="py-20 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100">
    <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
      <div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-theme-dark-sage to-theme-sage bg-clip-text text-transparent">
          About Us
        </h2>
        <p className="text-theme-dark/90 dark:text-theme-cream/90 text-lg leading-relaxed">
          We are a leading IT company delivering top-notch digital solutions for
          startups, enterprises, and global brands. Our mission is to accelerate
          digital transformation with innovative technology and design.
        </p>
        <div className="mt-8 space-y-4">
          <motion.div 
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <div className="p-2 rounded-full bg-theme-sage/10">
              <CheckCircle className="w-6 h-6 text-theme-sage" />
            </div>
            <span className="text-theme-dark dark:text-theme-cream">Expert Team</span>
          </motion.div>
          <motion.div 
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="p-2 rounded-full bg-theme-medium-sage/10">
              <CheckCircle className="w-6 h-6 text-theme-medium-sage" />
            </div>
            <span className="text-theme-dark dark:text-theme-cream">Cutting-edge Technology</span>
          </motion.div>
          <motion.div 
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="p-2 rounded-full bg-theme-dark-sage/10">
              <CheckCircle className="w-6 h-6 text-theme-dark-sage" />
            </div>
            <span className="text-theme-dark dark:text-theme-cream">Client-Centric Approach</span>
          </motion.div>
        </div>
      </div>
      <motion.div 
        className="relative"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <div className="absolute -inset-4 bg-gradient-to-br from-theme-sage/20 to-theme-medium-sage/20 rounded-2xl -z-10"></div>
        <img
          src="https://images.unsplash.com/photo-1521791136064-7986c2920216"
          alt="About"
          className="rounded-2xl shadow-xl w-full h-auto"
        />
      </motion.div>
    </div>
  </section>
);


// Phone Showcase Section (Nested Scroll)
const PhoneShowcase = () => {
  const phoneRef = useRef(null);

  useEffect(() => {
    const handleWheel = (e) => {
      const phone = phoneRef.current;
      if (!phone) return;

      const isInside =
        phone.scrollTop > 0 &&
        phone.scrollTop < phone.scrollHeight - phone.clientHeight;

      if (isInside) {
        e.stopPropagation();
      }
    };

    const phone = phoneRef.current;
    phone?.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      phone?.removeEventListener("wheel", handleWheel);
    };
  }, []);

  return (
    <section id="phone-showcase" className="py-20 bg-gradient-to-br from-theme-white to-theme-cream dark:from-theme-black dark:to-theme-dark">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2
          className="text-4xl font-bold text-gray-900 mb-12"
          data-aos="fade-up"
        >
          Explore Our Work
        </h2>
        <div
          className="mx-auto w-[300px] h-[600px] rounded-[2rem] border-4 border-gray-300 overflow-hidden shadow-2xl relative bg-white"
          data-aos="zoom-in"
        >
          <div
            ref={phoneRef}
            className="absolute top-0 left-0 w-full h-full overflow-y-auto scrollbar-hide"
          >
            <div className="p-6 space-y-6">
              {[
                "E-Commerce App",
                "Business Website",
                "Portfolio UI",
                "CRM Dashboard",
                "Healthcare App",
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.2 }}
                  viewport={{ once: true }}
                  className="p-6 bg-gradient-to-r from-theme-jordy to-theme-periwinkle3 animate-gradient-x text-white rounded-2xl shadow-md"
                >
                  <h3 className="text-2xl font-bold">{item}</h3>
                  <p className="mt-2 text-sm">
                    A modern solution designed by our experts.
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-6 text-gray-600">
          Scroll inside the phone first, then continue the page scroll
        </p>
      </div>
    </section>
  );
};

// Services Section
const Services = () => {
  const services = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Web Development",
      description: "Modern responsive websites & apps.",
      color: "from-theme-jordy to-theme-periwinkle3",
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile Apps",
      description: "iOS & Android solutions.",
      color: "from-theme-periwinkle1 to-theme-jordy",
    },
    {
      icon: <Server className="w-8 h-8" />,
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure.",
      color: "from-theme-periwinkle3 to-theme-lavender1",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Cybersecurity",
      description: "Protect your business with us.",
      color: "from-theme-lavender1 to-theme-periwinkle1",
    },
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-theme-white to-theme-cream/30 dark:from-theme-dark dark:to-theme-gray/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-theme-accent-1 to-theme-accent-2 bg-clip-text text-transparent animate-gradient-x">
            Our Services
          </h2>
          <p className="text-lg text-theme-text-dark dark:text-theme-text-light max-w-2xl mx-auto">
            Comprehensive IT solutions tailored to your business needs
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
              className="bg-white dark:bg-theme-dark p-8 rounded-2xl shadow-lg border border-theme-accent-1/10 dark:border-theme-accent-3/10 transition-all duration-300"
            >
              <div
                className={`w-16 h-16 flex items-center justify-center rounded-lg bg-gradient-to-r from-theme-accent-${i+1} to-theme-accent-${i+1}/70 text-white mb-6`}
              >
                {s.icon}
              </div>
              <h3 className="text-xl font-bold text-theme-text-dark dark:text-theme-text-light">{s.title}</h3>
              <p className="mt-4 text-theme-text-dark/80 dark:text-theme-text-light/80">{s.description}</p>
              <motion.button 
                whileHover={{ x: 5 }}
                className="mt-6 flex items-center text-sm font-medium text-theme-accent-1 dark:text-theme-accent-3"
              >
                Learn more <ArrowRight className="ml-1 w-4 h-4" />
              </motion.button>
            </motion.div>
          ))}
    </div>  
    </div>
  </section>
  );
};

// === Projects Section with Fixed Images ===
const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      desc: "High performance online store.",
      img: "https://images.unsplash.com/photo-1556742044-3c52d6e88c62",
    },
    {
      title: "Business Dashboard",
      desc: "Analytics & real-time data.",
      img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c",
    },
    {
      title: "Mobile Banking App",
      desc: "Secure finance solutions.",
      img: "https://images.unsplash.com/photo-1605902711622-cfb43c4437b5",
    },
    {
      title: "Portfolio Website",
      desc: "Creative personal branding.",
      img: "https://images.unsplash.com/photo-1504691342899-3e13e8d0482b",
    },
    {
      title: "Healthcare Solution",
      desc: "Medical records & patients.",
      img: "https://images.unsplash.com/photo-1581093588401-22da4a48f2d1",
    },
    {
      title: "SaaS Cloud App",
      desc: "Subscription-based services.",
      img: "https://images.unsplash.com/photo-1537432376769-00a1f3c157ec",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-theme-cream/30 to-theme-white dark:from-theme-gray/30 dark:to-theme-dark">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          className="text-center mb-16" 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-theme-accent-2 to-theme-accent-3 bg-clip-text text-transparent animate-gradient-x">
            Our Portfolio
          </h2>
          <p className="text-lg text-theme-text-dark dark:text-theme-text-light max-w-2xl mx-auto">
            Explore our latest projects and see how we bring ideas to life
          </p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
              className="rounded-2xl overflow-hidden bg-white border border-theme-lavender1/20 hover:border-theme-jordy/30 transition-all duration-300"
              data-aos="fade-up"
              data-aos-delay={i * 80}
            >
              <div className="h-48 relative group overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-theme-periwinkle3/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <button className="px-4 py-2 bg-white text-theme-jordy rounded-full text-sm font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    View Project
                  </button>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-xl text-theme-text-dark dark:text-theme-text-light">{p.title}</h3>
                <p className="mt-2 text-theme-text-dark/80 dark:text-theme-text-light/80">{p.desc}</p>
                <div className="mt-4 flex gap-2">
                  <span className="px-3 py-1 bg-theme-accent-1/10 text-theme-accent-1 text-xs rounded-full">
                    Web
                  </span>
                  <span className="px-3 py-1 bg-theme-accent-2/10 text-theme-accent-2 text-xs rounded-full">
                    {p.title.includes('Mobile') ? 'Mobile' : 'Design'}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};


// Why Choose Us
const WhyChoose = () => {
  const stats = [
    { value: "10+", label: "Years Experience" },
    { value: "100+", label: "Projects Delivered" },
    { value: "50+", label: "Happy Clients" },
    { value: "24/7", label: "Support" },
  ];
  
  const features = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Secure & Reliable",
      desc: "Enterprise-grade security for your peace of mind"
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: "Cutting-edge Tech",
      desc: "We use the latest technologies to build future-proof solutions"
    },
    {
      icon: <Server className="w-6 h-6" />,
      title: "Scalable Solutions",
      desc: "Grow your business with our scalable architecture"
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "Dedicated Support",
      desc: "Our team is always here to help you succeed"
    }
  ];
  
  return (
    <section id="why-choose-us" className="py-20 bg-gradient-to-b from-theme-white to-theme-cream/30 dark:from-theme-dark dark:to-theme-gray/30">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          className="text-center mb-16" 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-theme-accent-3 to-theme-accent-4 bg-clip-text text-transparent animate-gradient-x">
            Why Choose Us?
          </h2>
          <p className="text-lg text-theme-text-dark dark:text-theme-text-light max-w-2xl mx-auto">
            We are not just IT service providers, we are your strategic growth partners.
          </p>
        </motion.div>
        
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
              className="bg-white/80 dark:bg-theme-dark/80 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-theme-lavender1/20 dark:border-theme-accent-3/10 text-center"
            >
              <div className={`text-4xl font-bold bg-gradient-to-r from-theme-accent-${i+1} to-theme-accent-${(i+2)%4+1} bg-clip-text text-transparent mb-2`}>{stat.value}</div>
              <div className="text-theme-periwinkle3/80 dark:text-theme-text-light">{stat.label}</div>
            </motion.div>
          ))}
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8" data-aos="fade-right">
            {features.map((feature, i) => (
              <motion.div 
                key={i} 
                className="flex gap-4"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-theme-accent-1/10 to-theme-accent-2/10 flex items-center justify-center text-theme-accent-1">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-theme-text-dark dark:text-theme-text-light mb-1">{feature.title}</h3>
                  <p className="text-theme-text-dark/80 dark:text-theme-text-light/80">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="relative" data-aos="fade-left">
            <div className="relative z-10 bg-gradient-to-br from-theme-jordy to-theme-periwinkle3 text-white rounded-2xl p-8 h-full animate-gradient-x">
              <div className="absolute top-6 right-6 text-6xl opacity-10">"</div>
              <h3 className="text-2xl font-bold mb-6">Our Mission</h3>
              <p className="text-lg mb-6">Empowering businesses with innovative and scalable IT solutions that drive growth and success in the digital age.</p>
              <div className="space-y-4">
                {[
                  "Custom solutions for unique business needs",
                  "Cutting-edge technology stack",
                  "Transparent development process",
                  "Dedicated support team"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-white/80 flex-shrink-0" />
                    <span className="text-white/90">{item}</span>
                  </div>
                ))}
              </div>
              <button className="mt-8 w-full bg-white text-theme-jordy py-3 px-6 rounded-lg font-medium hover:bg-opacity-90 transition-all">
                Get Started Today
              </button>
            </div>
            <div className="absolute -bottom-4 -right-4 w-full h-full rounded-2xl border-2 border-theme-jordy/30 -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Testimonials
const Testimonials = () => {
  const reviews = [
    { name: "John Doe", feedback: "Excellent service and support!", role: "CEO, TechStart" },
    {
      name: "Sarah Lee",
      feedback: "They delivered our app on time with amazing quality.",
      role: "Marketing Director, GrowthCo"
    },
    { name: "David Kim", feedback: "Best IT company for startups!", role: "Founder, InnovateLab" },
  ];

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-theme-cream/30 to-theme-white dark:from-theme-gray/30 dark:to-theme-dark">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          className="text-center mb-16" 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-theme-accent-4 to-theme-accent-1 bg-clip-text text-transparent animate-gradient-x">
            What Our Clients Say
          </h2>
          <p className="text-lg text-theme-text-dark dark:text-theme-text-light max-w-2xl mx-auto">
            Hear from our satisfied clients about their experience working with us
          </p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-white dark:bg-theme-dark p-6 rounded-xl shadow-sm hover:shadow-lg border border-theme-lavender1/20 dark:border-theme-accent-3/10"
            >
              <div className="flex items-center mb-4">
                <Star className="text-theme-accent-2 mr-1" />
                <Star className="text-theme-accent-2 mr-1" />
                <Star className="text-theme-accent-2 mr-1" />
                <Star className="text-theme-accent-2 mr-1" />
                <Star className="text-theme-accent-2" />
              </div>
              <p className="text-theme-text-dark dark:text-theme-text-light italic mb-4">"{r.feedback}"</p>
              <div className="border-t border-theme-lavender1/20 dark:border-theme-accent-3/10 pt-4">
                <h4 className="font-bold text-theme-text-dark dark:text-theme-text-light">{r.name}</h4>
                <p className="text-sm text-theme-text-dark/70 dark:text-theme-text-light/70">{r.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Contact Section
const Contact = () => (
  <section id="contact" className="py-20 bg-gradient-to-r from-theme-jordy to-theme-periwinkle3 animate-gradient-x text-white">
    <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
      <div data-aos="fade-right">
        <h2 className="text-4xl font-bold mb-6">Get in Touch</h2>
        <p className="mb-6">We’d love to hear about your project.</p>
        <p className="font-medium">📞 +1 (123) 456-7890</p>
        <p className="font-medium">📧 info@ppgnitsolutions.com</p>
        <p className="font-medium">📍 Silicon Valley, CA</p>
      </div>
      <form
        className="bg-white p-8 rounded-2xl shadow-md text-gray-900"
        data-aos="fade-left"
      >
        <input
          type="text"
          placeholder="Your Name"
          className="w-full mb-4 p-3 rounded-lg border focus:border-theme-jordy focus:ring-2 focus:ring-theme-jordy/30 outline-none"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full mb-4 p-3 rounded-lg border focus:border-theme-jordy focus:ring-2 focus:ring-theme-jordy/30 outline-none"
        />
        <textarea
          rows="4"
          placeholder="Your Message"
          className="w-full mb-4 p-3 rounded-lg border focus:border-theme-jordy focus:ring-2 focus:ring-theme-jordy/30 outline-none"
        ></textarea>
        <button className="theme-button w-full py-3 rounded-lg font-semibold">
          Send Message
        </button>
      </form>
    </div>
  </section>
);

// Main Home Component
const HomePage = () => {
  useAOS();
  return (
    <div>
      <SideNav />
      <Hero />
      <About />
      <PhoneShowcase />
      <Services />
      <Projects />
      <WhyChoose />

      <Testimonials />
      <Contact />
    </div>
  );
};

export default HomePage;
