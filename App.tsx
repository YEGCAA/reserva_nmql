
import React from 'react';
import Logo from './components/Logo';
import ContactButton from './components/ContactButton';
import { CONFIG } from './constants';

const App: React.FC = () => {
  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center bg-[#4c5349] overflow-hidden relative transition-colors duration-700">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute top-[-15%] left-[-10%] w-[50%] h-[50%] bg-black rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-15%] right-[-10%] w-[50%] h-[50%] bg-[#3a4138] rounded-full blur-[120px]"></div>
      </div>

      <div className="z-10 flex flex-col items-center space-y-16 px-6 text-center">
        {/* Logo Section */}
        <Logo src={CONFIG.logoUrl} />

        {/* Action Section */}
        <div className="flex flex-col items-center space-y-4">
          <ContactButton />
          
          <p className="text-white/60 text-sm font-light tracking-widest uppercase animate-in fade-in duration-1000 delay-500">
            Atendimento exclusivo Reserva
          </p>
        </div>
      </div>

      {/* Footer / Copyright */}
      <footer className="absolute bottom-8 text-white/30 text-[10px] uppercase tracking-tighter font-medium">
        &copy; {new Date().getFullYear()} Reserva. Todos os direitos reservados.
      </footer>
    </main>
  );
};

export default App;
