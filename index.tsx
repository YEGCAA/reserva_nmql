
import React from 'react';
import ReactDOM from 'react-dom/client';

// Constantes
const LOGO_URL = 'https://meu-bucket-highcontorno.s3.us-east-2.amazonaws.com/RESERVA/LOGO+BRANCA.png';
const CONTACT_URL = 'https://wa.link/xfugng';

// Ícone do WhatsApp (SVG Inline para evitar erros de importação)
const WhatsAppIcon = () => (
  <svg 
    viewBox="0 0 24 24" 
    width="24" 
    height="24" 
    stroke="currentColor" 
    strokeWidth="2" 
    fill="none" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

// Componente de Logo
const Logo = () => (
  <div className="animate-reveal opacity-0" style={{ animationDelay: '0.2s' }}>
    <img 
      src={LOGO_URL} 
      alt="Reserva" 
      className="w-56 md:w-72 h-auto drop-shadow-xl hover:scale-105 transition-transform duration-500"
    />
    <div className="h-1 w-12 bg-white/30 mx-auto mt-8 rounded-full"></div>
  </div>
);

// Componente de Botão
const ContactButton = () => {
  const handleClick = () => {
    window.open(CONTACT_URL, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="group flex items-center justify-center gap-3 px-10 py-5 bg-[#25D366] text-white font-bold text-lg rounded-full shadow-2xl transition-all duration-300 hover:bg-[#1ebd5b] hover:scale-105 active:scale-95 animate-reveal opacity-0"
      style={{ animationDelay: '0.4s' }}
    >
      <WhatsAppIcon />
      <span>Entrar em contato com nossa equipe</span>
    </button>
  );
};

// Aplicativo Principal
const App = () => {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#4c5349] px-6 relative overflow-hidden">
      {/* Elementos decorativos de fundo */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-black/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center space-y-16 max-w-lg w-full">
        <Logo />
        
        <div className="flex flex-col items-center space-y-6 w-full">
          <ContactButton />
          
          <p className="text-white/50 text-xs font-medium tracking-[0.2em] uppercase animate-reveal opacity-0" style={{ animationDelay: '0.6s' }}>
            Atendimento Oficial Reserva
          </p>
        </div>
      </div>

      <footer className="absolute bottom-8 text-white/20 text-[10px] uppercase tracking-widest font-bold">
        &copy; {new Date().getFullYear()} Reserva
      </footer>
    </div>
  );
};

// Renderização
const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
