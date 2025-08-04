import React from 'react';
import './Logo.css';

const Logo = ({ size = 'medium', variant = 'full', className = '' }) => {
  const sizeClasses = {
    small: 'logo-small',
    medium: 'logo-medium',
    large: 'logo-large'
  };

  const variantClasses = {
    icon: 'logo-icon',
    full: 'logo-full',
    text: 'logo-text'
  };

  const logoClass = `aurum-logo ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

  if (variant === 'icon') {
    return (
      <div className={logoClass}>
        <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{stopColor:'#FFD700',stopOpacity:1}} />
              <stop offset="50%" style={{stopColor:'#FFA500',stopOpacity:1}} />
              <stop offset="100%" style={{stopColor:'#DAA520',stopOpacity:1}} />
            </linearGradient>
            <linearGradient id="goldGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{stopColor:'#FFF8DC',stopOpacity:1}} />
              <stop offset="50%" style={{stopColor:'#FFD700',stopOpacity:1}} />
              <stop offset="100%" style={{stopColor:'#DAA520',stopOpacity:1}} />
            </linearGradient>
          </defs>
          <circle cx="16" cy="16" r="15" fill="url(#goldGradient)"/>
          <path d="M 10 26 L 16 8 L 22 26 M 12 20 L 20 20" 
                stroke="url(#goldGradient2)" 
                strokeWidth="2" 
                fill="none" 
                strokeLinecap="round" 
                strokeLinejoin="round"/>
          <circle cx="16" cy="16" r="2" fill="#DAA520" opacity="0.8"/>
          <circle cx="16" cy="16" r="0.5" fill="#FFF8DC"/>
        </svg>
      </div>
    );
  }

  if (variant === 'text') {
    return (
      <div className={logoClass}>
        <span className="logo-text-content">AURUM</span>
        <span className="logo-subtitle">GOLD MANAGEMENT</span>
      </div>
    );
  }

  // Full logo (default)
  return (
    <div className={logoClass}>
      <svg width="200" height="60" viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{stopColor:'#FFD700',stopOpacity:1}} />
            <stop offset="50%" style={{stopColor:'#FFA500',stopOpacity:1}} />
            <stop offset="100%" style={{stopColor:'#DAA520',stopOpacity:1}} />
          </linearGradient>
          <linearGradient id="goldGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style={{stopColor:'#FFF8DC',stopOpacity:1}} />
            <stop offset="50%" style={{stopColor:'#FFD700',stopOpacity:1}} />
            <stop offset="100%" style={{stopColor:'#DAA520',stopOpacity:1}} />
          </linearGradient>
          <filter id="dropShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="2" dy="2" stdDeviation="3" floodColor="#000000" floodOpacity="0.3"/>
          </filter>
        </defs>
        <circle cx="25" cy="30" r="22" fill="url(#goldGradient)" filter="url(#dropShadow)"/>
        <path d="M 15 45 L 25 15 L 35 45 M 18 35 L 32 35" 
              stroke="url(#goldGradient2)" 
              strokeWidth="3" 
              fill="none" 
              strokeLinecap="round" 
              strokeLinejoin="round"/>
        <circle cx="25" cy="30" r="3" fill="#DAA520" opacity="0.8"/>
        <circle cx="25" cy="30" r="1" fill="#FFF8DC"/>
        <text x="55" y="35" 
              fontFamily="'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" 
              fontSize="24" 
              fontWeight="bold" 
              fill="url(#goldGradient)" 
              filter="url(#dropShadow)">
          AURUM
        </text>
        <text x="55" y="48" 
              fontFamily="'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" 
              fontSize="10" 
              fontWeight="300" 
              fill="#DAA520" 
              opacity="0.8">
          GOLD MANAGEMENT
        </text>
        <line x1="55" y1="50" x2="140" y2="50" 
              stroke="url(#goldGradient)" 
              strokeWidth="1" 
              opacity="0.6"/>
      </svg>
    </div>
  );
};

export default Logo; 