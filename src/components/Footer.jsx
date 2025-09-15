import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Linkedin,
  Twitter,
  Instagram,
  Github,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const Footer = () => {
  const navigation = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Contact", href: "/contact" },
  ];

  const socialLinks = [
    { name: "LinkedIn", href: "#", icon: Linkedin },
    { name: "Twitter", href: "#", icon: Twitter },
    { name: "Instagram", href: "#", icon: Instagram },
    { name: "GitHub", href: "#", icon: Github },
  ];

  // Animation variants for staggered children
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100 }
    }
  };

  return (
    <footer className="relative overflow-hidden">
      {/* Background Gradient Animation */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-secondary-500 animate-gradient-x"></div>
      <div className="absolute inset-0 backdrop-blur-sm bg-black/20 dark:bg-black/40"></div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="relative max-w-7xl mx-auto px-6 py-16 text-gray-800 dark:text-gray-100"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <motion.div 
            variants={itemVariants}
            className="lg:col-span-2 space-y-5 p-6 rounded-2xl bg-white/10 dark:bg-gray-800/50 backdrop-blur-md shadow-lg hover:shadow-xl border border-white/20 hover:border-primary-300/40 transition-all duration-300"
          >
            <Link to="/" className="inline-block">
              <motion.h3 
                whileHover={{ scale: 1.05 }}
                className="text-3xl font-extrabold tracking-wide transition-transform duration-300 text-gray-900 dark:text-white"
              >
                🚀 PPGN IT Solution
              </motion.h3>
            </Link>
            <p className="text-gray-800/90 dark:text-gray-100/90 leading-relaxed max-w-md">
              Empowering businesses with <span className="text-primary-500 dark:text-primary-400">cutting-edge IT services</span>. 
              Driving innovation, growth, and digital transformation.
            </p>
            <motion.div className="space-y-3 text-sm">
              <motion.div 
                whileHover={{ x: 5 }}
                className="flex items-center gap-2 text-gray-800/80 dark:text-gray-100/80 hover:text-primary-500 dark:hover:text-primary-400 transition"
              >
                <Mail className="w-4 h-4" />
                <span>info@ppgn-itsolution.com</span>
              </motion.div>
              <motion.div 
                whileHover={{ x: 5 }}
                className="flex items-center gap-2 text-gray-800/80 dark:text-gray-100/80 hover:text-primary-500 dark:hover:text-primary-400 transition"
              >
                <Phone className="w-4 h-4" />
                <span>+1 (555) 123-4567</span>
              </motion.div>
              <motion.div 
                whileHover={{ x: 5 }}
                className="flex items-center gap-2 text-gray-800/80 dark:text-gray-100/80 hover:text-primary-500 dark:hover:text-primary-400 transition"
              >
                <MapPin className="w-4 h-4" />
                <span>123 Tech Street, Digital City</span>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Quick Links */}
          <motion.div 
            variants={itemVariants}
            className="p-6 rounded-2xl bg-white/10 dark:bg-gray-800/50 backdrop-blur-md border border-white/20 hover:border-primary-300/40 hover:shadow-xl transition-all duration-300"
          >
            <h4 className="text-xl font-bold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {navigation.map((item) => (
                <motion.li key={item.name} variants={itemVariants}>
                  <Link
                    to={item.href}
                    className="inline-block text-gray-800/80 dark:text-gray-100/80 hover:text-primary-500 dark:hover:text-primary-400 hover:translate-x-1 transform transition-all duration-200"
                  >
                    {item.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Services & Social */}
          <motion.div 
            variants={itemVariants}
            className="space-y-8 p-6 rounded-2xl bg-white/10 dark:bg-gray-800/50 backdrop-blur-md border border-white/20 hover:border-primary-300/40 hover:shadow-xl transition-all duration-300"
          >
            <motion.div>
              <h4 className="text-xl font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-gray-800/90 dark:text-gray-100/90">
                {[
                  "⚡ Web Development",
                  "📱 App Development",
                  "☁️ Cloud Solutions",
                  "🎯 Digital Marketing",
                  "💡 IT Consulting"
                ].map((service, index) => (
                  <motion.li 
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 5 }}
                  >
                    {service}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <div>
              <h4 className="text-xl font-bold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center border border-white/20 hover:border-primary-300 transition-all duration-300 relative group"
                    aria-label={social.name}
                  >
                    <social.icon className="w-5 h-5 text-gray-800 dark:text-gray-100 group-hover:text-primary-500 dark:group-hover:text-primary-400 transition" />
                    {/* Glow Effect */}
                    <span className="absolute inset-0 rounded-full bg-primary-500 opacity-0 blur-xl group-hover:opacity-40 transition"></span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div> 

        {/* Bottom Bar */}
        <motion.div 
          variants={itemVariants}
          className="border-t border-white/30 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-6"
        >
          <p className="text-gray-800/70 dark:text-gray-100/70 text-sm text-center md:text-left">
            © {new Date().getFullYear()} PPGN IT Solution. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-gray-800/70 dark:text-gray-100/70">
            <motion.a 
              href="#" 
              whileHover={{ y: -2 }}
              className="hover:text-primary-500 dark:hover:text-primary-400 transition"
            >
              Privacy Policy
            </motion.a>
            <motion.a 
              href="#" 
              whileHover={{ y: -2 }}
              className="hover:text-primary-500 dark:hover:text-primary-400 transition"
            >
              Terms of Service
            </motion.a>
            <motion.a 
              href="#" 
              whileHover={{ y: -2 }}
              className="hover:text-primary-500 dark:hover:text-primary-400 transition"
            >
              Cookie Policy
            </motion.a>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
};

export default Footer;
