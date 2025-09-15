import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, useTheme } from './utils/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';
import './styles/theme.css';

// Component to handle theme initialization and cleanup
function ThemeInitializer() {
  const { theme } = useTheme();
  
  // Apply theme class to html element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme.mode);
    
    // Add transition class for smooth theme changes
    const timeout = setTimeout(() => {
      document.documentElement.classList.add('theme-transition');
    }, 100);
    
    return () => clearTimeout(timeout);
  }, [theme.mode]);
  
  return null;
}

function App() {
  // Add smooth scrolling behavior
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Smooth scroll to top on route change
      window.history.scrollRestoration = 'manual';
      
      // Add smooth scroll behavior for anchor links
      const handleAnchorClick = (e) => {
        const target = e.target.closest('a[href^="#"]');
        if (target) {
          e.preventDefault();
          const id = target.getAttribute('href');
          if (id === '#') return;
          
          const element = document.querySelector(id);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }
      };
      
      document.addEventListener('click', handleAnchorClick);
      return () => document.removeEventListener('click', handleAnchorClick);
    }
  }, []);

  return (
    <ThemeProvider>
      <ThemeInitializer />
      <Router>
        <div className="flex flex-col min-h-screen bg-background text-text-primary">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/contact" element={<Contact />} />
              {/* Add 404 route */}
              <Route path="*" element={<div className="container py-20 text-center">
                <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
                <p className="text-lg">The page you're looking for doesn't exist or has been moved.</p>
              </div>} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
