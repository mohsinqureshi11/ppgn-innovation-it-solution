import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { ThemeProvider } from './utils/ThemeContext.jsx';
import initAOS from './utils/aosConfig';

const Root = () => {
  useEffect(() => {
    initAOS();
    
    // Re-initialize AOS when route changes
    const handleRouteChange = () => {
      setTimeout(() => {
        const event = new Event('aos:refresh');
        window.dispatchEvent(event);
      }, 100);
    };

    window.addEventListener('popstate', handleRouteChange);
    return () => window.removeEventListener('popstate', handleRouteChange);
  }, []);

  return (
    <StrictMode>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </StrictMode>
  );
};

createRoot(document.getElementById('root')).render(<Root />);
