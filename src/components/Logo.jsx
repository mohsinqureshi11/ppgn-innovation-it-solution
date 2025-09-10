import React from 'react';
import logo from '../../public/logo.png'
const Logo = ({ className = '', size = 'md', withText = true, variant = 'light' }) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  };

  const textClasses = {
    light: 'text-white',
    dark: 'text-primary',
  };

  return (
    <div className={`flex items-center ${className}`}>
      <div className={`${sizeClasses[size]} flex items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary-dark`}>
        <span className={`font-bold ${size === 'sm' ? 'text-sm' : 'text-lg'} ${variant === 'light' ? 'text-white' : 'text-white'}`}>
         <img src={logo} alt="Logo" />
        </span>
      </div>
       
    </div>
  );
};

export default Logo;
