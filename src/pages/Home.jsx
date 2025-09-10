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
        className="fixed top-16 left-4 z-50 bg-gradient-to-r from-theme-periwinkle1 to-theme-jordy p-2 rounded-lg text-white shadow-lg lg:hidden"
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
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-theme-alice to-theme-lavender1 dark:from-gray-900 dark:to-gray-800">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/4 w-full h-full bg-gradient-to-r from-theme-lavender1/30 to-theme-periwinkle3/30 dark:from-theme-periwinkle3/10 dark:to-theme-jordy/10 rounded-full filter blur-3xl animate-blob"></div>
        <div className="absolute -bottom-1/4 -left-1/4 w-full h-full bg-gradient-to-r from-theme-periwinkle3/30 to-theme-jordy/30 dark:from-theme-periwinkle2/10 dark:to-theme-jordy/10 rounded-full filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-gradient-to-r from-theme-jordy/30 to-theme-lavender1/30 dark:from-theme-jordy/10 dark:to-theme-alice/10 rounded-full filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>
      <motion.div
        className="relative z-10 text-center px-6 max-w-6xl"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1
          className="text-6xl sm:text-7xl lg:text-8xl font-black mb-6 leading-tight"
          data-aos="fade-up"
        >
          <span className="block bg-gradient-to-r from-theme-periwinkle1 to-theme-jordy bg-clip-text text-transparent">
            PPGN
          </span>
          <span className="block text-4xl sm:text-5xl lg:text-6xl font-light text-gray-100 mt-2">
            Innovation IT Solution
          </span>
        </h1>

        <p
          className="text-xl sm:text-2xl text-gray-200 mb-12 max-w-4xl mx-auto leading-relaxed"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          We turn your ideas into{" "}
          <span className="text-theme-jordy font-semibold">powerful apps</span>,{" "}
          <span className="text-theme-periwinkle1 font-semibold">modern websites</span>,
          and{" "}
          <span className="text-theme-lavender1 font-semibold">
            digital solutions
          </span>
          .
        </p>

        <div
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          data-aos="fade-up"
          data-aos-delay="600"
        >
          <button
            onClick={() => navigate("/contact")}
            className="group relative bg-gradient-to-r from-theme-jordy to-theme-periwinkle3 hover:from-theme-periwinkle1 hover:to-theme-jordy px-10 py-5 rounded-2xl shadow-2xl flex items-center gap-3 font-bold text-lg"
          >
            <span>Start Now</span>
            <ArrowRight size={24} />
          </button>

          <button
            onClick={() => navigate("/portfolio")}
            className="border-2 border-theme-alice/60 hover:border-theme-alice px-10 py-5 rounded-2xl font-bold text-lg text-theme-alice hover:bg-theme-alice/10 transition-colors"
          >
            View Our Work
          </button>
        </div>
      </motion.div>
    </section>
  );
};

// === About Section ===
const About = () => (
  <section id="about" className="py-20 bg-theme-alice text-theme-periwinkle3">
    <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
      <div data-aos="fade-right">
        <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-theme-jordy to-theme-periwinkle3 bg-clip-text text-transparent">
          About Us
        </h2>
        <p className="text-theme-periwinkle3/90 text-lg leading-relaxed">
          We are a leading IT company delivering top-notch digital solutions for
          startups, enterprises, and global brands. Our mission is to accelerate
          digital transformation with innovative technology and design.
        </p>
        <div className="mt-8 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-theme-jordy/10">
              <CheckCircle className="w-6 h-6 text-theme-jordy" />
            </div>
            <span className="text-theme-periwinkle3">Expert Team</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-theme-periwinkle1/10">
              <CheckCircle className="w-6 h-6 text-theme-periwinkle1" />
            </div>
            <span className="text-theme-periwinkle3">Cutting-edge Technology</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-theme-periwinkle3/10">
              <CheckCircle className="w-6 h-6 text-theme-periwinkle3" />
            </div>
            <span className="text-theme-periwinkle3">Client-Centric Approach</span>
          </div>
        </div>
      </div>
      <div data-aos="fade-left" className="relative">
        <div className="absolute -inset-4 bg-gradient-to-br from-theme-jordy/20 to-theme-periwinkle3/20 rounded-2xl -z-10"></div>
        <img
          src="https://images.unsplash.com/photo-1521791136064-7986c2920216"
          alt="About"
          className="rounded-2xl shadow-xl w-full h-auto"
        />
      </div>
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
    <section id="phone-showcase" className="py-20 bg-gradient-to-br from-theme-lavender1 to-theme-alice">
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
    <section id="services" className="py-20 bg-theme-alice">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-theme-jordy to-theme-periwinkle3 bg-clip-text text-transparent">
            Our Services
          </h2>
          <p className="text-lg text-theme-periwinkle3/80 max-w-2xl mx-auto">
            Comprehensive IT solutions tailored to your business needs
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <div
              key={i}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-theme-lavender1/20"
              data-aos="fade-up"
              data-aos-delay={i * 150}
            >
              <div
                className={`w-16 h-16 flex items-center justify-center rounded-lg bg-gradient-to-r ${s.color} text-white mb-6`}
              >
                {s.icon}
              </div>
              <h3 className="text-xl font-bold text-theme-periwinkle3">{s.title}</h3>
              <p className="mt-4 text-theme-periwinkle3/80">{s.description}</p>
            </div>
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
    <section id="projects" className="py-20 bg-theme-alice/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-theme-jordy to-theme-periwinkle3 bg-clip-text text-transparent animate-gradient-x">
            Our Portfolio
          </h2>
          <p className="text-lg text-theme-periwinkle3/80 max-w-2xl mx-auto">
            Explore our latest projects and see how we bring ideas to life
          </p>
        </div>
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
                <h3 className="font-bold text-xl text-theme-periwinkle3">{p.title}</h3>
                <p className="mt-2 text-theme-periwinkle3/80">{p.desc}</p>
                <div className="mt-4 flex gap-2">
                  <span className="px-3 py-1 bg-theme-lavender1/10 text-theme-jordy text-xs rounded-full">
                    Web
                  </span>
                  <span className="px-3 py-1 bg-theme-periwinkle1/10 text-theme-periwinkle3 text-xs rounded-full">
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
    <section id="why-choose-us" className="py-20 bg-gradient-to-br from-theme-alice to-theme-lavender1/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-theme-jordy to-theme-periwinkle3 bg-clip-text text-transparent animate-gradient-x">
            Why Choose Us?
          </h2>
          <p className="text-lg text-theme-periwinkle3/80 max-w-2xl mx-auto">
            We are not just IT service providers, we are your strategic growth partners.
          </p>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16" data-aos="fade-up">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-theme-lavender1/20 text-center">
              <div className="text-4xl font-bold text-theme-jordy mb-2">{stat.value}</div>
              <div className="text-theme-periwinkle3/80">{stat.label}</div>
            </div>
          ))}
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8" data-aos="fade-right">
            {features.map((feature, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-theme-jordy/10 to-theme-periwinkle3/10 flex items-center justify-center text-theme-jordy">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-theme-periwinkle3 mb-1">{feature.title}</h3>
                  <p className="text-theme-periwinkle3/80">{feature.desc}</p>
                </div>
              </div>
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
    { name: "John Doe", feedback: "Excellent service and support!" },
    {
      name: "Sarah Lee",
      feedback: "They delivered our app on time with amazing quality.",
    },
    { name: "David Kim", feedback: "Best IT company for startups!" },
  ];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2
          className="text-4xl font-bold mb-12 bg-gradient-to-r from-theme-jordy to-theme-periwinkle3 bg-clip-text text-transparent animate-gradient-x"
          data-aos="fade-up"
        >
          What Our Clients Say
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div
              key={i}
              className="bg-theme-alice/20 p-6 rounded-xl shadow hover:shadow-lg border border-theme-lavender1/20"
              data-aos="fade-up"
              data-aos-delay={i * 150}
            >
              <Star className="text-theme-jordy mb-2" />
              <p className="text-theme-periwinkle3 italic">"{r.feedback}"</p>
              <h4 className="mt-4 font-bold text-theme-periwinkle3">{r.name}</h4>
            </div>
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
