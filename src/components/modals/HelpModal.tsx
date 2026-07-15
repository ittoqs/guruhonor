import React from 'react';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div 
        className="bg-white rounded-lg p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <h2 className="text-2xl font-bold mb-4 text-black">Panduan Penggunaan</h2>
        <div className="space-y-4 text-black">
          <p>Ikuti langkah-langkah berikut untuk membuat RPP Pembelajaran Mendalam secara otomatis. Urutan yang disarankan:</p>
          <ol className="list-decimal list-inside space-y-2">
            <li><strong>Konfigurasi API Key:</strong> Klik ikon <i className="fas fa-cog"></i> di pojok kanan atas, lalu pilih Provider, Model, dan masukkan API Key Anda terlebih dahulu agar aplikasi dapat berfungsi.</li>
            <li><strong>Isi Identitas Modul & Siswa:</strong> Lengkapi semua data pada formulir pertama, seperti nama sekolah, jenjang, hingga data identifikasi awal siswa.</li>
            <li><strong>Masukkan Capaian Pembelajaran:</strong> Tulis kalimat CP atau beberapa materi pokok pada kolom yang tersedia.</li>
            <li><strong>Susun TP, ATP, KKTP:</strong> Klik tombol "Lanjutkan" atau "Buat" pada setiap langkah. Aplikasi akan otomatis menghasilkan Tujuan Pembelajaran (TP), Alur Tujuan Pembelajaran (ATP), dan Kriteria Ketercapaian (KKTP) berdasarkan materi yang Anda input.</li>
            <li><strong>Susun Rencana Pembelajaran:</strong> Setelah KKTP dibuat, klik tombol "Susun Rencana Pembelajaran" untuk menghasilkan dokumen RPP final, lengkap dengan lampiran soal yang dibuat oleh Asisten Guru.</li>
            <li><strong>Cetak atau Simpan:</strong> Gunakan tombol "Cetak Semua RPP" untuk mencetak dokumen atau menyimpannya sebagai file DOCX/PDF melalui dialog browser Anda.</li>
          </ol>
        </div>
        <div className="text-right mt-6">
          <button onClick={onClose} className="btn btn-primary">Tutup</button>
        </div>
      </div>
    </div>
  );
};
