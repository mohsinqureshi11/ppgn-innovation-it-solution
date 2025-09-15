import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../utils/ThemeContext';
import ThemeSwitcher from './ThemeSwitcher';
import logo from '../assets/logo.jpeg';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { theme, setTheme } = useTheme();

  const navigation = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Contact", href: "/contact" },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-3 left-0 right-0 mx-auto z-50 transition-all duration-500
        w-[90%] md:w-[95%] max-w-[1200px]
        rounded-tl-2xl rounded-br-2xl overflow-hidden
        shadow-[0_8px_30px_rgba(0,0,0,0.25)] 
        hover:shadow-[0_12px_40px_rgba(0,0,0,0.35)] 
        hover:scale-[1.01] 
        hover:ring-2 hover:ring-theme-accent-1/30 dark:hover:ring-theme-accent-3/30
        backdrop-blur-lg
        ${
          isScrolled
            ? "bg-white/80 dark:bg-gray-900/90 border border-mint-200/50 dark:border-sage-400/30"
            : "bg-white/30 dark:bg-gray-900/30 border border-cream-200/30 dark:border-sage-400/30"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* 🔹 Logo */}
          <Link
            to="/"
            className="transition-transform duration-300 hover:scale-110"
            onClick={closeMenu}
          >
            <img
              src={logo}
              alt="Logo"
              className="h-12 w-12 rounded-full shadow-md border-2 border-theme-sage ring-2 ring-theme-medium-sage/60"
            />
          </Link>

          {/* 🔹 Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`relative px-3 py-2 text-sm font-semibold tracking-wide transition-all duration-300 group 
                  ${
                    location.pathname === item.href
                      ? "text-theme-accent-1 dark:text-theme-accent-1"
                      : isScrolled
                      ? "text-theme-text-dark hover:text-theme-accent-1 dark:text-theme-text-light dark:hover:text-theme-accent-1"
                      : "text-theme-text-dark hover:text-theme-accent-1 dark:text-theme-text-light dark:hover:text-theme-accent-1"
                  }`}
              >
                {/* underline animation */}
                <span
                  className={`absolute left-0 bottom-0 w-0 h-0.5 bg-gradient-to-r from-theme-accent-1/70 via-theme-accent-1 to-theme-accent-1/70 
                    transition-all duration-300 group-hover:w-full 
                    ${location.pathname === item.href ? "w-full" : ""}`}
                ></span>
                <motion.span
                  whileHover={{ y: -2, scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="inline-block"
                >
                  {item.name}
                </motion.span>
              </Link>
            ))}

            {/* Theme Toggle */}
            <motion.button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              whileHover={{ scale: 1.1, rotate: 180 }}
              whileTap={{ scale: 0.9 }}
              className={`p-2 rounded-full border-2 transition-all duration-300
              ${
                isScrolled
                  ? "text-accent-500 dark:text-accent-300 border-accent-500/50 dark:border-accent-300/50 hover:bg-accent-500/10 dark:hover:bg-accent-300/10"
                  : "text-accent-500 dark:text-accent-300 border-accent-500/30 dark:border-accent-300/30 hover:bg-accent-500/10 dark:hover:bg-accent-300/10"
              }`}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </motion.button>
          </div>

          {/* 🔹 Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <motion.button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              whileHover={{ scale: 1.1, rotate: 180 }}
              whileTap={{ scale: 0.9 }}
              className={`p-2 rounded-full border-2 transition-all duration-300
              ${
                isScrolled
                  ? "text-accent-500 dark:text-accent-300 border-accent-500/50 dark:border-accent-300/50 hover:bg-accent-500/10 dark:hover:bg-accent-300/10"
                  : "text-accent-500 dark:text-accent-300 border-accent-500/30 dark:border-accent-300/30 hover:bg-accent-500/10 dark:hover:bg-accent-300/10"
              }`}
              aria-label="Toggle theme"
            >
              <Sun className="hidden dark:block w-5 h-5" />
              <Moon className="block dark:hidden w-5 h-5" />
            </motion.button>
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={`p-2 rounded-md transition-all duration-300
              ${
                isScrolled
                  ? "text-theme-accent-1 dark:text-theme-accent-3 hover:bg-theme-accent-1/10 dark:hover:bg-theme-accent-3/10"
                  : "text-theme-accent-1 dark:text-theme-accent-3 hover:bg-theme-accent-1/10 dark:hover:bg-theme-accent-3/10"
              }`}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>

        {/* 🔹 Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="md:hidden overflow-hidden"
            >
              <motion.div
                className="px-2 pt-2 pb-3 space-y-1 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md rounded-lg mt-2 shadow-lg border border-primary-200/20 dark:border-primary-400/20"
                initial={{ y: -20 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                {navigation.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
                  >
                    <Link
                      to={item.href}
                      className={`block px-3 py-2 rounded-md text-base font-medium transition-all duration-300 relative
                      ${
                        location.pathname === item.href
                          ? "text-theme-accent-1 dark:text-theme-accent-3 bg-theme-accent-1/10 dark:bg-theme-accent-3/10"
                          : "text-theme-text-dark hover:bg-theme-accent-1/10 dark:text-theme-text-light dark:hover:bg-theme-accent-3/10"
                      }`}
                      onClick={closeMenu}
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
                <ThemeSwitcher />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;
