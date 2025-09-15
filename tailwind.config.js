/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Theme colors
        background: 'rgb(var(--color-background) / <alpha-value>)',
        surface: 'rgb(var(--color-surface) / <alpha-value>)',
        'text-primary': 'rgb(var(--color-text-primary) / <alpha-value>)',
        'text-secondary': 'rgb(var(--color-text-secondary) / <alpha-value>)',
        border: 'rgb(var(--color-border) / <alpha-value>)',
        
        // Brand colors
        primary: {
          DEFAULT: 'rgb(var(--color-primary) / <alpha-value>)',
          light: 'rgb(var(--color-primary-light) / <alpha-value>)',
          dark: 'rgb(var(--color-primary-dark) / <alpha-value>)',
          50: 'rgb(var(--color-primary-50) / <alpha-value>)',
          100: 'rgb(var(--color-primary-100) / <alpha-value>)',
          200: 'rgb(var(--color-primary-200) / <alpha-value>)',
          300: 'rgb(var(--color-primary-300) / <alpha-value>)',
          400: 'rgb(var(--color-primary-400) / <alpha-value>)',
          500: 'rgb(var(--color-primary-500) / <alpha-value>)',
          600: 'rgb(var(--color-primary-600) / <alpha-value>)',
          700: 'rgb(var(--color-primary-700) / <alpha-value>)',
          800: 'rgb(var(--color-primary-800) / <alpha-value>)',
          900: 'rgb(var(--color-primary-900) / <alpha-value>)',
        },
        secondary: {
          DEFAULT: '#F24A72',    // Pink/Red - Secondary brand color
          50: '#FDF2F2',
          100: '#FCE7F3',
          200: '#FBCFE8',
          300: '#F9A8D4',
          400: '#F472B6',
          500: '#EC4899',
          600: '#DB2777',
          700: '#BE185D',
          800: '#9D174D',
          900: '#831843',
        },
        accent: {
          DEFAULT: '#FDAF75',    // Orange - Accent color
          50: '#FFFBEB',
          100: '#FEF3C7',
          200: '#FDE68A',
          300: '#FCD34D',
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
          700: '#B45309',
          800: '#92400E',
          900: '#78350F',
        },
        highlight: {
          DEFAULT: '#EAEA7F',    // Yellow - For highlights
          50: '#FEFCE8',
          100: '#FEF9C3',
          200: '#FEF08A',
          300: '#FDE047',
          400: '#FACC15',
          500: '#EAB308',
          600: '#CA8A04',
          700: '#A16207',
          800: '#854D0E',
          900: '#713F12',
        },
        
        // Semantic colors
        success: {
          DEFAULT: '#10B981',    // emerald-500
          light: '#34D399',      // emerald-400
          dark: '#059669',       // emerald-600
          lightest: '#ECFDF5',   // emerald-50
        },
        danger: {
          DEFAULT: '#EF4444',    // red-500
          light: '#F87171',      // red-400
          dark: '#DC2626',       // red-600
          lightest: '#FEF2F2',   // red-50
        },
        warning: {
          DEFAULT: '#F59E0B',    // amber-500
          light: '#FBBF24',      // amber-400
          dark: '#D97706',       // amber-600
          lightest: '#FFFBEB',   // amber-50
        },
        info: {
          DEFAULT: '#3B82F6',    // blue-500
          light: '#60A5FA',      // blue-400
          dark: '#2563EB',       // blue-600
          lightest: '#EFF6FF',   // blue-50
        },
        
        // Grayscale
        gray: {
          50: '#F9FAFB',
          100: '#F3F4F6',
          200: '#E5E7EB',
          300: '#D1D5DB',
          400: '#9CA3AF',
          500: '#6B7280',
          600: '#4B5563',
          700: '#374151',
          800: '#1F2937',
          900: '#111827',
        },
        
        // Background and surface colors
        background: {
          light: '#FEFEFE',      // Clean white
          dark: '#0F172A',       // slate-900
        },
        surface: {
          light: '#FFFFFF',
          dark: '#1E293B',       // slate-800
        },
        
        // Text colors
        text: {
          primary: {
            light: '#1F2937',    // gray-800
            dark: '#F9FAFB',     // gray-50
          },
          secondary: {
            light: '#4B5563',    // gray-600
            dark: '#E5E7EB',     // gray-200
          },
          disabled: {
            light: '#9CA3AF',    // gray-400
            dark: '#6B7280',     // gray-500
          },
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Montserrat', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
      
      // Custom gradients
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, var(--tw-gradient-stops))',
        'gradient-secondary': 'linear-gradient(135deg, var(--tw-gradient-stops))',
        'gradient-accent': 'linear-gradient(135deg, var(--tw-gradient-stops))',
        'gradient-hero': 'linear-gradient(135deg, var(--tw-gradient-stops))',
      },
      
      // Animation
      animation: {
        'gradient-x': 'gradient-x 8s ease infinite',
        'gradient-y': 'gradient-y 8s ease infinite',
        'gradient-xy': 'gradient-xy 8s ease infinite',
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      
      // Keyframes
      keyframes: {
        'gradient-x': {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center',
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center',
          },
        },
        'gradient-y': {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'center top',
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'center bottom',
          },
        },
        'gradient-xy': {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left top',
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right bottom',
          },
        },
        'fadeIn': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slideUp': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        'gradient-x': 'gradient-x 8s ease infinite',
        'blob': 'blob 7s infinite',
        'fade-in': 'fade-in 0.5s ease-in-out',
        'slide-up': 'slide-up 0.5s ease-in-out',
        'zoom-in': 'zoom-in 0.5s ease-in-out',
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
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'zoom-in': {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glass': '0 4px 30px rgba(0, 0, 0, 0.1)',
        'glass-hover': '0 8px 32px rgba(0, 0, 0, 0.15)',
        'card': '0 10px 30px -5px rgba(0, 0, 0, 0.1)',
        'card-hover': '0 20px 40px -5px rgba(0, 0, 0, 0.2)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
    // Add custom plugins here
    function({ addComponents, theme }) {
      addComponents({
        // Custom container with max-width and center alignment
        '.container': {
          maxWidth: '100%',
          '@screen sm': {
            maxWidth: '640px',
          },
          '@screen md': {
            maxWidth: '768px',
          },
          '@screen lg': {
            maxWidth: '1024px',
          },
          '@screen xl': {
            maxWidth: '1280px',
          },
          '@screen 2xl': {
            maxWidth: '1536px',
          },
        },
        
        // Text gradients
        '.text-gradient': {
          background: `linear-gradient(90deg, ${theme('colors.primary.600')}, ${theme('colors.secondary.500')})`,
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          'background-clip': 'text',
        },
        
        // Card hover effect
        '.card-hover': {
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-5px)',
            boxShadow: theme('boxShadow.lg'),
          },
        },
        
        // Glass morphism effect
        '.glass': {
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        },
        
        // Custom scrollbar
        '.custom-scrollbar': {
          '&::-webkit-scrollbar': {
            width: '8px',
            height: '8px',
          },
          '&::-webkit-scrollbar-track': {
            background: theme('colors.gray.100'),
            borderRadius: '4px',
          },
          '&::-webkit-scrollbar-thumb': {
            background: theme('colors.gray.400'),
            borderRadius: '4px',
            '&:hover': {
              background: theme('colors.gray.500'),
            },
          },
        },
        
        // Dark mode scrollbar
        '.dark .custom-scrollbar': {
          '&::-webkit-scrollbar-track': {
            background: theme('colors.gray.800'),
          },
          '&::-webkit-scrollbar-thumb': {
            background: theme('colors.gray.600'),
            '&:hover': {
              background: theme('colors.gray.500'),
            },
          },
        },
      });
    },
  ],
  // Ensure these classes are always generated
  safelist: [
    // Theme colors
    'bg-theme-black', 'text-theme-black', 'border-theme-black',
    'bg-theme-dark', 'text-theme-dark', 'border-theme-dark',
    'bg-theme-gray', 'text-theme-gray', 'border-theme-gray',
    'bg-theme-light-gray', 'text-theme-light-gray', 'border-theme-light-gray',
    'bg-theme-white', 'text-theme-white', 'border-theme-white',
    'bg-theme-off-white', 'text-theme-off-white', 'border-theme-off-white',
    'bg-theme-sage', 'text-theme-sage', 'border-theme-sage',
    'bg-theme-medium-sage', 'text-theme-medium-sage', 'border-theme-medium-sage',
    'bg-theme-mint', 'text-theme-mint', 'border-theme-mint',
    'bg-theme-cream', 'text-theme-cream', 'border-theme-cream',
    'bg-theme-dark-sage', 'text-theme-dark-sage', 'border-theme-dark-sage',
    'bg-theme-light-mint', 'text-theme-light-mint', 'border-theme-light-mint',
    
    // Gradients
    'from-theme-sage', 'via-theme-sage', 'to-theme-sage',
    'from-theme-medium-sage', 'via-theme-medium-sage', 'to-theme-medium-sage',
    'from-theme-mint', 'via-theme-mint', 'to-theme-mint',
    'from-theme-cream', 'via-theme-cream', 'to-theme-cream',
    'from-theme-dark-sage', 'via-theme-dark-sage', 'to-theme-dark-sage',
    'from-theme-light-mint', 'via-theme-light-mint', 'to-theme-light-mint',
    'from-theme-black', 'via-theme-black', 'to-theme-black',
    'from-theme-white', 'via-theme-white', 'to-theme-white',
    
    // Animations
    'animate-gradient-x', 'animate-blob', 'animate-fade-in', 'animate-slide-up', 'animate-zoom-in',
    'animation-delay-200', 'animation-delay-400', 'animation-delay-600', 'animation-delay-800',
    
    // Hover effects
    'hover:bg-theme-sage', 'hover:text-theme-sage', 'hover:border-theme-sage',
    'hover:bg-theme-medium-sage', 'hover:text-theme-medium-sage', 'hover:border-theme-medium-sage',
    'hover:bg-theme-mint', 'hover:text-theme-mint', 'hover:border-theme-mint',
    'hover:bg-theme-cream', 'hover:text-theme-cream', 'hover:border-theme-cream',
    'hover:shadow-glass', 'hover:shadow-glass-hover', 'hover:shadow-card', 'hover:shadow-card-hover',
  ],
}