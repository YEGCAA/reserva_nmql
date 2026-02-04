
import React from 'react';

interface LogoProps {
  src: string;
}

const Logo: React.FC<LogoProps> = ({ src }) => {
  return (
    <div className="flex flex-col items-center justify-center animate-in fade-in duration-1000 slide-in-from-bottom-4">
      <img 
        src={src} 
        alt="Reserva Logo" 
        className="w-48 md:w-64 lg:w-72 h-auto drop-shadow-2xl hover:scale-105 transition-transform duration-500 cursor-pointer"
      />
      <div className="h-1 w-12 bg-white mt-8 rounded-full opacity-50"></div>
    </div>
  );
};

export default Logo;
