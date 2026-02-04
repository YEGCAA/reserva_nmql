
import React from 'react';
import { MessageCircle } from 'lucide-react';

const ContactButton: React.FC = () => {
  const handleClick = () => {
    window.open('https://wa.link/xfugng', '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="group relative flex items-center justify-center gap-3 px-8 py-4 bg-[#25D366] text-white font-semibold text-lg rounded-full shadow-lg transition-all duration-300 hover:bg-[#1ebd5b] hover:shadow-[0_0_20px_rgba(37,211,102,0.4)] active:scale-95 animate-in fade-in zoom-in duration-700 delay-300"
    >
      <MessageCircle className="w-6 h-6 group-hover:animate-bounce" />
      <span>Entrar em contato com nossa equipe</span>
    </button>
  );
};

export default ContactButton;
