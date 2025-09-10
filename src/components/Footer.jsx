import { Link } from "react-router-dom";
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

  return (
    <footer className="relative overflow-hidden">
      {/* Background Gradient Animation */}
      <div className="absolute inset-0 bg-gradient-to-r from-theme-jordy to-theme-periwinkle3 animate-gradient-x"></div>
      <div className="absolute inset-0 backdrop-blur-sm bg-black/20"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-16 text-white">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-5 p-6 rounded-2xl bg-white/10 backdrop-blur-md shadow-xl border border-white/20 hover:shadow-theme-jordy/30 transition-all duration-300">
            <Link to="/" className="inline-block">
              <h3 className="text-3xl font-extrabold tracking-wide hover:scale-105 transition-transform duration-300">
                🚀 PPGN IT Solution
              </h3>
            </Link>
            <p className="text-white/90 leading-relaxed max-w-md">
              Empowering businesses with <span className="text-theme-periwinkle1">cutting-edge IT services</span>. 
              Driving innovation, growth, and digital transformation.
            </p>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2 text-white/80 hover:text-theme-jordy transition">
                <Mail className="w-4 h-4" />
                <span>info@ppgn-itsolution.com</span>
              </div>
              <div className="flex items-center gap-2 text-white/80 hover:text-theme-jordy transition">
                <Phone className="w-4 h-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2 text-white/80 hover:text-theme-jordy transition">
                <MapPin className="w-4 h-4" />
                <span>123 Tech Street, Digital City</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 hover:shadow-theme-periwinkle3/30 transition-all duration-300">
            <h4 className="text-xl font-bold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className="inline-block text-white/80 hover:text-theme-periwinkle1 hover:translate-x-1 transform transition-all duration-200"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services & Social */}
          <div className="space-y-8 p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 hover:shadow-theme-periwinkle1/30 transition-all duration-300">
            <div>
              <h4 className="text-xl font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-white/90">
                <li>⚡ Web Development</li>
                <li>📱 App Development</li>
                <li>☁️ Cloud Solutions</li>
                <li>🎯 Digital Marketing</li>
                <li>💡 IT Consulting</li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center border border-white/20 hover:border-theme-jordy hover:scale-110 transition-all duration-300 relative group"
                    aria-label={social.name}
                  >
                    <social.icon className="w-5 h-5 text-white group-hover:text-theme-periwinkle1 transition" />
                    {/* Glow Effect */}
                    <span className="absolute inset-0 rounded-full bg-theme-jordy opacity-0 blur-xl group-hover:opacity-40 transition"></span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/30 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/70 text-sm text-center md:text-left">
            © {new Date().getFullYear()} PPGN IT Solution. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-white/70">
            <a href="#" className="hover:text-theme-jordy transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-theme-jordy transition">
              Terms of Service
            </a>
            <a href="#" className="hover:text-theme-jordy transition">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
