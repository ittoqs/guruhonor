import React from 'react';
import { useRPP } from '../../context/RPPContext';

const dimensiOptions = [
  'Keimanan dan Ketakwaan terhadap Tuhan YME',
  'Kewargaan',
  'Penalaran Kritis',
  'Kreativitas',
  'Kolaborasi',
  'Kemandirian',
  'Kesehatan',
  'Komunikasi'
];

export const StudentIdentificationForm: React.FC = () => {
  const { rppData, updateRppData } = useRPP();

  return (
    <section className="form-section mt-8">
      <h2 className="text-xl font-bold mb-4 border-b pb-2" style={{ borderColor: 'var(--primary-color)' }}>
        2. Identifikasi Awal Peserta Didik
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <label className="form-label">a. Pengetahuan Awal Peserta Didik</label>
          <textarea className="form-textarea" rows={3} value={rppData.pengetahuanAwal} onChange={e => updateRppData({ pengetahuanAwal: e.target.value })}></textarea>
        </div>
        <div className="md:col-span-2">
          <label className="form-label">b. Minat Peserta Didik</label>
          <textarea className="form-textarea" rows={3} value={rppData.minatSiswa} onChange={e => updateRppData({ minatSiswa: e.target.value })}></textarea>
        </div>
        <div className="md:col-span-2">
          <label className="form-label">c. Latar Belakang Peserta Didik</label>
          <textarea className="form-textarea" rows={3} value={rppData.latarBelakang} onChange={e => updateRppData({ latarBelakang: e.target.value })}></textarea>
        </div>
        <div className="md:col-span-2">
          <label className="form-label">d. Kebutuhan Belajar</label>
          <textarea className="form-textarea" rows={3} value={rppData.kebutuhanBelajar} onChange={e => updateRppData({ kebutuhanBelajar: e.target.value })}></textarea>
        </div>
        <div className="md:col-span-2">
          <label className="form-label">e. Lingkungan Kelas</label>
          <input type="text" className="form-input" placeholder="Contoh: Kondisi kelas kondusif, ketersediaan proyektor..."
            value={rppData.lingkunganKelas} onChange={e => updateRppData({ lingkunganKelas: e.target.value })} />
        </div>
        <div className="md:col-span-2">
          <label className="form-label">f. Dimensi Profil Lulusan</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
            {dimensiOptions.map(option => (
              <label key={option} className="inline-flex items-start">
                <input 
                  type="checkbox" 
                  className="form-checkbox h-5 w-5 text-blue-600 rounded mt-0.5 flex-shrink-0"
                  checked={rppData.dimensiProfilLulusan?.includes(option)}
                  onChange={(e) => {
                    const currentDimensi = rppData.dimensiProfilLulusan || [];
                    const newDimensi = e.target.checked 
                      ? [...currentDimensi, option]
                      : currentDimensi.filter(i => i !== option);
                    updateRppData({ dimensiProfilLulusan: newDimensi });
                  }}
                />
                <span className="ml-2 text-black">{option}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="md:col-span-2">
          <label className="form-label">g. Ice Breaking</label>
          <div className="flex flex-col space-y-2 mt-2">
            {[
              'Awal (Pemanasan/Penyelarasan Mood)',
              'Tengah (Peningkat Energi/Penyegar Fokus)',
              'Akhir (Refleksi Menyenangkan/Aktivitas Penutup)'
            ].map(option => (
              <label key={option} className="inline-flex items-start">
                <input 
                  type="checkbox" 
                  className="form-checkbox h-5 w-5 text-blue-600 rounded mt-0.5 flex-shrink-0"
                  checked={rppData.iceBreaking?.includes(option)}
                  onChange={(e) => {
                    const currentIce = rppData.iceBreaking || [];
                    const newIce = e.target.checked 
                      ? [...currentIce, option]
                      : currentIce.filter(i => i !== option);
                    updateRppData({ iceBreaking: newIce });
                  }}
                />
                <span className="ml-2 text-black">{option}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
