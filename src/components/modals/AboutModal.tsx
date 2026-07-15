import React from 'react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div 
        className="bg-white rounded-lg p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto border-4 border-black"
        style={{ boxShadow: '6px 6px 0px 0px rgba(0,0,0,1)' }}
        onClick={e => e.stopPropagation()}
      >
        <h2 className="text-2xl font-bold mb-4 text-black">Tentang Aplikasi</h2>
        <div className="space-y-4 text-black">
          <p>
            Asisten Guru adalah alat bantu untuk menyusun RPP Pembelajaran Mendalam 2026. Aplikasi ini gratis dan open-source, bebas diperiksa, dimodifikasi, serta digunakan untuk keperluan komersial.
          </p>
          <p>
            Klik ikon <i className="fas fa-book"></i> untuk membaca panduan penggunaan dan ikuti urutan yang disarankan.
          </p>
        </div>
        <div className="flex justify-between items-center mt-6">
          <a 
            href="https://codeberg.org/ittodz/guruhonor/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="px-4 py-2 bg-gray-100 border-2 border-black rounded font-bold hover:bg-gray-200"
            style={{ boxShadow: '4px 4px 0px 0px rgba(0,0,0,1)' }}
          >
            Source
          </a>
          <button onClick={onClose} className="btn btn-primary">Tutup</button>
        </div>
      </div>
    </div>
  );
};
