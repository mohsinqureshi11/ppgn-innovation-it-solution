/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#ABC4FF",       // Jordy Blue (ya jo tu primary use karna chahe)
        "primary-dark": "#5A73C4", // Primary ka dark shade
        "theme-alice": "#F0F8FF",  // Alice Blue
        "theme-jordy": "#7EB6FF",  // Jordy Blue
        "theme-periwinkle1": "#CCCCFF", // Periwinkle
        "theme-periwinkle2": "#AAAAFF", // Darker Periwinkle
        "theme-periwinkle3": "#8888FF", // Even Darker Periwinkle
        "theme-lavender1": "#E6E6FA", // Lavender
        "theme-lavender2": "#D8BFD8", // Darker Lavender
        "theme-purple": "#9370DB",  // Medium Purple
        "theme-pink": "#FF69B4",    // Hot Pink
        "theme-orange": "#FFA500",  // Orange
        "theme-yellow": "#FFD700",  // Gold
      },
      animation: {
        'gradient-x': 'gradient-x 8s ease infinite',
        'blob': 'blob 7s infinite',
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
        'blob': {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
  // Ensure these classes are always generated
  safelist: [
    // Theme colors
    'bg-theme-alice', 'text-theme-alice', 'border-theme-alice',
    'bg-theme-jordy', 'text-theme-jordy', 'border-theme-jordy',
    'bg-theme-periwinkle1', 'text-theme-periwinkle1', 'border-theme-periwinkle1',
    'bg-theme-periwinkle2', 'text-theme-periwinkle2', 'border-theme-periwinkle2',
    'bg-theme-periwinkle3', 'text-theme-periwinkle3', 'border-theme-periwinkle3',
    'bg-theme-lavender1', 'text-theme-lavender1', 'border-theme-lavender1',
    'bg-theme-lavender2', 'text-theme-lavender2', 'border-theme-lavender2',
    'bg-theme-purple', 'text-theme-purple', 'border-theme-purple',
    'bg-theme-pink', 'text-theme-pink', 'border-theme-pink',
    'bg-theme-orange', 'text-theme-orange', 'border-theme-orange',
    'bg-theme-yellow', 'text-theme-yellow', 'border-theme-yellow',
    
    // Gradients
    'from-theme-alice', 'via-theme-alice', 'to-theme-alice',
    'from-theme-jordy', 'via-theme-jordy', 'to-theme-jordy',
    'from-theme-periwinkle1', 'via-theme-periwinkle1', 'to-theme-periwinkle1',
    'from-theme-periwinkle3', 'via-theme-periwinkle3', 'to-theme-periwinkle3',
    'from-theme-lavender1', 'via-theme-lavender1', 'to-theme-lavender1',
    'from-theme-purple', 'via-theme-purple', 'to-theme-purple',
    'from-theme-pink', 'via-theme-pink', 'to-theme-pink',
    'from-theme-orange', 'via-theme-orange', 'to-theme-orange',
    'from-theme-yellow', 'via-theme-yellow', 'to-theme-yellow',
    
    // Animations
    'animate-gradient-x', 'animate-blob',
    'animation-delay-2000', 'animation-delay-4000',
    
    // Hover effects
    'hover:bg-theme-alice', 'hover:text-theme-alice', 'hover:border-theme-alice',
    'hover:bg-theme-jordy', 'hover:text-theme-jordy', 'hover:border-theme-jordy',
    'hover:bg-theme-periwinkle1', 'hover:text-theme-periwinkle1', 'hover:border-theme-periwinkle1',
    'hover:bg-theme-periwinkle3', 'hover:text-theme-periwinkle3', 'hover:border-theme-periwinkle3',
    'hover:bg-theme-lavender1', 'hover:text-theme-lavender1', 'hover:border-theme-lavender1',
    'hover:bg-theme-purple', 'hover:text-theme-purple', 'hover:border-theme-purple',
    'hover:bg-theme-pink', 'hover:text-theme-pink', 'hover:border-theme-pink',
    'hover:bg-theme-orange', 'hover:text-theme-orange', 'hover:border-theme-orange',
    'hover:bg-theme-yellow', 'hover:text-theme-yellow', 'hover:border-theme-yellow',
    
    // Original safelist
    'bg-gray-50',
    'text-gray-900',
    'text-gray-700',
    'text-primary-600',
    'hover:text-primary-600',
    'bg-primary-500',
    'bg-primary-600',
    'hover:bg-primary-700',
    'from-primary-400',
    'to-primary-600',
    'hover:from-primary-600',
    'hover:to-primary-700',
    'focus:ring-primary-500',
  ],
}