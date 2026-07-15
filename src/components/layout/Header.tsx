import React from 'react';

interface HeaderProps {
  onOpenAbout: () => void;
  onOpenHelp: () => void;
  onOpenApiConfig: () => void;
  isApiSaved: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onOpenAbout, onOpenHelp, onOpenApiConfig, isApiSaved }) => {
  return (
    <header className="bg-white shadow-sm p-4 sticky top-0 z-10">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0">
        <div className="flex items-center space-x-3">
          <div 
            style={{ 
              WebkitMaskImage: 'url(/assets/asisten.svg)', 
              maskImage: 'url(/assets/asisten.svg)',
              WebkitMaskSize: 'contain',
              maskSize: 'contain',
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
              WebkitMaskPosition: 'center',
              maskPosition: 'center',
              backgroundColor: '#FF8C00' 
            }} 
            className="h-10 w-10"
            title="Logo Asisten Guru"
          />
          <h1 className="text-2xl font-bold" style={{ color: 'var(--primary-color)' }}>
            ASISTEN GURU
          </h1>
        </div>
        <div className="flex items-center flex-wrap justify-center gap-2 md:space-x-4">
          <button
            onClick={onOpenAbout}
            className="bg-[#FF9999] text-black border-2 border-black rounded-md shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none w-10 h-10 flex items-center justify-center transition-all text-xl"
            title="Tentang"
          >
            <i className="fas fa-info-circle"></i>
          </button>
          <button
            onClick={onOpenHelp}
            className="bg-[#F4D03F] text-black border-2 border-black rounded-md shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none w-10 h-10 flex items-center justify-center transition-all text-xl"
            title="Panduan Penggunaan"
          >
            <i className="fas fa-book"></i>
          </button>
          <button
            onClick={onOpenApiConfig}
            className="bg-[#FFD166] text-black border-2 border-black rounded-md shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none w-10 h-10 flex items-center justify-center transition-all text-xl"
            title="Konfigurasi Model & API"
          >
            {isApiSaved ? (
              <i className="fas fa-check-circle" style={{ color: '#16a34a' }}></i>
            ) : (
              <i className="fas fa-cog"></i>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
