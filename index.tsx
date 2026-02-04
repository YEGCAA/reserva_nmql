
import React from 'react';
import ReactDOM from 'react-dom/client';

// Configurações
const LOGO_URL = 'https://meu-bucket-highcontorno.s3.us-east-2.amazonaws.com/RESERVA/LOGO+BRANCA.png';
const CONTACT_URL = 'https://wa.link/xfugng';

// Componente de Ícone do WhatsApp (SVG Inline para máxima compatibilidade)
const WhatsAppIcon = () => (
  <svg 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.801.983 3.848 1.503 5.926 1.504h.005c6.554 0 11.89-5.335 11.893-11.893a11.826 11.826 0 00-3.48-8.413z" />
  </svg>
);

const App = () => {
  const handleContact = () => {
    window.open(CONTACT_URL, '_blank');
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#4c5349] relative overflow-hidden font-sans">
      {/* Luz suave de fundo */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-black/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center max-w-sm w-full px-6 text-center">
        {/* Logo Reserva */}
        <div className="mb-12 transition-all duration-700 hover:scale-105">
          <img 
            src={LOGO_URL} 
            alt="Reserva" 
            className="w-48 md:w-64 h-auto drop-shadow-2xl"
          />
          <div className="h-1 w-10 bg-white/20 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Botão de Ação */}
        <button
          onClick={handleContact}
          className="w-full group flex items-center justify-center gap-3 px-6 py-4 bg-[#25D366] text-white font-bold text-lg rounded-full shadow-lg hover:bg-[#1ebd5b] hover:shadow-xl transition-all duration-300 active:scale-95 mb-6"
        >
          <WhatsAppIcon />
          <span>Falar com equipe</span>
        </button>

        {/* Texto de Apoio */}
        <p className="text-white/40 text-[10px] uppercase tracking-[0.3em] font-semibold">
          Atendimento Oficial Reserva
        </p>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-8 text-white/20 text-[9px] uppercase tracking-tighter">
        &copy; {new Date().getFullYear()} Reserva. Todos os direitos reservados.
      </footer>
    </div>
  );
};

// Inicialização segura
const mountApp = () => {
  const container = document.getElementById('root');
  if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  }
};

mountApp();
