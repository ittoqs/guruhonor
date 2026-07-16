import React, { createContext, useContext, useState, ReactNode } from 'react';
import { RPPData } from '../types';

interface RPPContextType {
  rppData: RPPData;
  setRppData: React.Dispatch<React.SetStateAction<RPPData>>;
  updateRppData: (data: Partial<RPPData>) => void;
  loadingMessage: string;
  setLoadingMessage: (msg: string) => void;
  isAiConfigured: () => boolean;
}

const defaultRppData: RPPData = {
  namaSekolah: '', jenjang: '', mapel: '', kelas: '', semester: '', tahunPelajaran: '', fase: '',
  alokasiWaktu: '', jumlahJam: '', jumlahPertemuan: '', namaGuru: '', nipGuru: '', namaKepsek: '', nipKepsek: '',
  pengetahuanAwal: 'Sebagian besar peserta didik belum memiliki pengetahuan dasar tentang materi yang akan diajarkan. Beberapa di antaranya mungkin pernah mendengarnya secara sekilas, namun belum sepenuhnya memahami konsepnya.',
  minatSiswa: 'Sebagian besar peserta didik menunjukkan minat pada kegiatan praktis, visual (seperti video dan gambar), serta kerja kelompok. Sementara itu, sebagian kecil lainnya lebih menyukai pembelajaran mandiri melalui bacaan.',
  latarBelakang: 'Peserta didik berasal dari latar belakang keluarga dan sosial ekonomi yang beragam. Sebagian besar tinggal di lingkungan pedesaan, namun mereka akrab dengan penggunaan gawai dalam kehidupan sehari-hari.',
  kebutuhanBelajar: 'Terdapat dua peserta didik dengan gaya belajar auditori, tiga peserta didik kinestetik yang membutuhkan aktivitas fisik/praktik, dan sebagian besar memiliki gaya belajar visual. Selain itu, ada satu peserta didik yang memerlukan pendampingan ekstra karena kesulitan fokus.',
  lingkunganKelas: '',
  iceBreaking: [],
  dimensiProfilLulusan: [],
  dimensiProfilLulusanPenjelasan: '',
  cp_full_text: '',
  tujuanPembelajaran: '',
  alurTujuanPembelajaran: '',
  kktp: '',
  rppFinal: '',
};

const RPPContext = createContext<RPPContextType | undefined>(undefined);

export const RPPProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [rppData, setRppData] = useState<RPPData>(defaultRppData);
  const [loadingMessage, setLoadingMessage] = useState<string>('');

  const updateRppData = (data: Partial<RPPData>) => {
    setRppData(prev => ({ ...prev, ...data }));
  };

  const isAiConfigured = () => {
    const aiType = localStorage.getItem('asisten_guru_ai_type') || 'cloud';
    const provider = localStorage.getItem('asisten_guru_api_provider');
    const model = localStorage.getItem('asisten_guru_api_model');
    const apiKey = localStorage.getItem('asisten_guru_api_key');

    if (!provider || !model) return false;
    if (aiType === 'cloud' && !apiKey) return false;
    return true;
  };

  return (
    <RPPContext.Provider value={{ rppData, setRppData, updateRppData, loadingMessage, setLoadingMessage, isAiConfigured }}>
      {children}
    </RPPContext.Provider>
  );
};

export const useRPP = () => {
  const context = useContext(RPPContext);
  if (!context) {
    throw new Error('useRPP must be used within a RPPProvider');
  }
  return context;
};
