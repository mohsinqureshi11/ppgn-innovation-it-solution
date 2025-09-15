import AOS from 'aos';
import 'aos/dist/aos.css';

const initAOS = () => {
  AOS.init({
    // Global settings:
    disable: 'mobile', // Disable animations on mobile for better performance
    startEvent: 'DOMContentLoaded',
    initClassName: 'aos-init',
    animatedClassName: 'aos-animate',
    useClassNames: false,
    disableMutationObserver: true, // Better performance
    debounceDelay: 10, // Reduced for smoother animations
    throttleDelay: 10, // Reduced for smoother animations
    
    // Animation settings:
    offset: 80, // Slightly reduced offset for earlier trigger
    delay: 100, // Small delay for staggered animations
    duration: 600, // Slightly faster animations
    easing: 'ease-out-cubic', // Smoother easing
    once: true, // Animate once for better performance
    mirror: false, // Disable mirror for better performance
    anchorPlacement: 'top-bottom',
    
    // Performance optimizations
    disableMutationObserver: true,
    disableResize: false,
    disableResizePoll: false,
    debounceDelay: 10,
    throttleDelay: 10
  });
  
  // Refresh AOS on route changes
  if (typeof window !== 'undefined') {
    window.addEventListener('load', AOS.refresh);
    window.addEventListener('resize', AOS.refresh);
  }
};

export default initAOS;
