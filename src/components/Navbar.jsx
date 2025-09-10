import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Moon, Sun } from "lucide-react";
import { useTheme } from "../utils/ThemeContext.jsx";
import logo from "../assets/logo.jpeg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { toggleMode } = useTheme();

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
    <nav
      className={`fixed top-3 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 w-[92%] md:w-[90%] 
      rounded-2xl overflow-hidden shadow-lg backdrop-blur-lg
      ${
        isScrolled
          ? "bg-theme-alice/90 dark:bg-slate-900/90 border border-theme-lavender1/50 dark:border-theme-periwinkle3/50"
          : "bg-theme-alice/10 dark:bg-slate-900/20 border border-theme-alice/20"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* 🔹 Logo */}
          <Link
            to="/"
            className="transition-all duration-300 hover:scale-110"
            onClick={closeMenu}
          >
            <img
              src={logo}
              alt="Logo"
              className="h-12 w-12 rounded-full shadow-md border-2 border-theme-jordy ring-2 ring-theme-periwinkle1/60"
            />
          </Link>

          {/* 🔹 Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`relative px-3 py-2 text-sm font-semibold tracking-wide transition-all duration-300 
                ${
                  location.pathname === item.href
                    ? "text-theme-jordy dark:text-theme-jordy"
                    : isScrolled
                    ? "text-slate-700 hover:text-theme-jordy dark:text-gray-300 dark:hover:text-theme-jordy"
                    : "text-white hover:text-theme-periwinkle3"
                }`}
              >
                {/* underline animation */}
                <span
                  className={`absolute left-0 bottom-0 w-0 h-0.5 bg-gradient-to-r from-theme-periwinkle1 via-theme-jordy to-theme-periwinkle3 
                  transition-all duration-300 group-hover:w-full 
                  ${location.pathname === item.href ? "w-full" : ""}`}
                ></span>
                {item.name}
              </Link>
            ))}

            {/* Theme Toggle */}
            <button
              onClick={toggleMode}
              className={`p-2 rounded-full border transition-all duration-300 hover:rotate-180
              ${
                isScrolled
                  ? "text-slate-700 dark:text-theme-alice border-theme-lavender1 dark:border-theme-periwinkle3 hover:bg-theme-lavender1/30 dark:hover:bg-theme-periwinkle1/20"
                  : "text-white border-white/30 hover:bg-theme-lavender1/10"
              }`}
              aria-label="Toggle theme"
            >
              <Sun className="hidden dark:block w-5 h-5" />
              <Moon className="block dark:hidden w-5 h-5" />
            </button>
          </div>

          {/* 🔹 Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleMode}
              className={`p-2 rounded-full transition-colors duration-300 hover:rotate-180
              ${
                isScrolled
                  ? "text-slate-700 dark:text-gray-200 hover:bg-pink-100/30 dark:hover:bg-gray-800"
                  : "text-white hover:bg-white/10"
              }`}
              aria-label="Toggle theme"
            >
              <Sun className="hidden dark:block w-5 h-5" />
              <Moon className="block dark:hidden w-5 h-5" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md transition-all duration-300 transform hover:scale-110
              ${
                isScrolled
                  ? "text-slate-700 hover:text-pink-500 dark:text-gray-200"
                  : "text-white hover:text-pink-300"
              }`}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* 🔹 Mobile Navigation */}
        <div
          className={`md:hidden transition-all duration-500 ease-in-out overflow-hidden 
          ${isOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"}`}
        >
          <div className="px-2 pt-2 pb-3 space-y-1 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-lg mt-2 shadow-md border border-gray-200/40 dark:border-gray-700/40">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-all duration-300 relative
                ${
                  location.pathname === item.href
                    ? "text-pink-600 dark:text-pink-400 bg-pink-50 dark:bg-pink-900/30"
                    : "text-slate-700 hover:bg-pink-100 dark:text-gray-300 dark:hover:bg-gray-800"
                }`}
                onClick={closeMenu}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
