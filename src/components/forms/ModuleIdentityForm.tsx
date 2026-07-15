import React from 'react';
import { useRPP } from '../../context/RPPContext';

const kelasOptionsData: Record<string, string[]> = {
  'SD':  ['I', 'II', 'III', 'IV', 'V', 'VI'],
  'SMP': ['VII', 'VIII', 'IX'],
  'SMA': ['X', 'XI', 'XII']
};

const getFaseFromKelas = (kelas: string): string[] => {
  const map: Record<string, string[]> = {
    'I': ['A'], 'II': ['A'],
    'III': ['B'], 'IV': ['B'],
    'V': ['C'], 'VI': ['C'],
    'VII': ['D'], 'VIII': ['D'], 'IX': ['D'],
    'X': ['E'],
    'XI': ['F'], 'XII': ['F'],
  };
  return map[kelas] || [];
};

export const ModuleIdentityForm: React.FC = () => {
  const { rppData, updateRppData } = useRPP();

  const handleJenjangChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateRppData({ 
      jenjang: e.target.value, 
      kelas: '', 
      fase: '', 
      alokasiWaktu: '', 
      jumlahJam: '' 
    });
  };

  const handleKelasChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const kelas = e.target.value;
    const validFase = getFaseFromKelas(kelas);
    updateRppData({ 
      kelas, 
      fase: validFase.length === 1 ? validFase[0] : '', 
      alokasiWaktu: '', 
      jumlahJam: '' 
    });
  };

  const handleFaseChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateRppData({ 
      fase: e.target.value,
      alokasiWaktu: '', 
      jumlahJam: '' 
    });
  };

  const availableKelas = rppData.jenjang ? kelasOptionsData[rppData.jenjang] || [] : [];
  const availableFase = rppData.kelas ? getFaseFromKelas(rppData.kelas) : [];

  return (
    <section className="form-section">
      <h2 className="text-xl font-bold mb-4 border-b pb-2" style={{ borderColor: 'var(--primary-color)' }}>
        1. Identitas Modul & Sekolah
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="form-label">a. Nama Sekolah</label>
          <input type="text" className="form-input" placeholder="Contoh: SMKN 3 BONE" 
            value={rppData.namaSekolah} onChange={e => updateRppData({ namaSekolah: e.target.value })} />
        </div>
        <div>
          <label className="form-label">b. Jenjang Sekolah</label>
          <select className="form-select" value={rppData.jenjang} onChange={handleJenjangChange}>
            <option value="" disabled hidden>Pilih Jenjang</option>
            <option value="SD">SD/MI</option>
            <option value="SMP">SMP/MTs</option>
            <option value="SMA">SMA/MA/SMK/MAK</option>
          </select>
        </div>
        <div>
          <label className="form-label">c. Mata Pelajaran</label>
          <input type="text" className="form-input" placeholder="Contoh: Pendidikan Pancasila"
            value={rppData.mapel} onChange={e => updateRppData({ mapel: e.target.value })} />
        </div>
        <div>
          <label className="form-label">d. Kelas</label>
          <select className="form-select" disabled={!rppData.jenjang} value={rppData.kelas} onChange={handleKelasChange}>
            <option value="" disabled hidden>Pilih Kelas</option>
            {availableKelas.map(k => <option key={k} value={k}>{k}</option>)}
          </select>
        </div>
        <div>
          <label className="form-label">e. Semester</label>
          <select className="form-select" value={rppData.semester} onChange={e => updateRppData({ semester: e.target.value })}>
            <option value="" disabled hidden>Pilih Semester</option>
            <option value="Ganjil">Ganjil</option>
            <option value="Genap">Genap</option>
          </select>
        </div>
        <div>
          <label className="form-label">f. Fase</label>
          <select className="form-select" disabled={!rppData.kelas} value={rppData.fase} onChange={handleFaseChange}>
            <option value="" disabled hidden>Pilih Fase</option>
            {availableFase.map(f => <option key={f} value={f}>{f}</option>)}
          </select>
        </div>
        <div>
          <label className="form-label">g. Alokasi Waktu (per pertemuan)</label>
          <select className="form-select" disabled={!rppData.fase} value={rppData.alokasiWaktu} onChange={e => updateRppData({ alokasiWaktu: e.target.value })}>
            <option value="" disabled hidden>Pilih Alokasi Waktu</option>
            <option value="35 Menit">35 Menit</option>
            <option value="40 Menit">40 Menit</option>
            <option value="45 Menit">45 Menit</option>
          </select>
        </div>
        <div>
          <label className="form-label">h. Jumlah Jam Pertemuan (JP)</label>
          <input type="number" className="form-input" placeholder="Contoh: 3" min="1" 
            disabled={!rppData.fase} value={rppData.jumlahJam} onChange={e => updateRppData({ jumlahJam: e.target.value })} />
        </div>

        <div className="md:col-span-2 mt-4">
          <h3 className="font-bold text-lg border-b pb-2 mb-4" style={{ color: 'var(--primary-color)' }}>Data Pengampu</h3>
        </div>
        <div>
          <label className="form-label">i. Nama Guru</label>
          <input type="text" className="form-input" placeholder="Nama Guru Lengkap (dengan Gelar)"
            value={rppData.namaGuru} onChange={e => updateRppData({ namaGuru: e.target.value })} />
        </div>
        <div>
          <label className="form-label">j. NIP Guru</label>
          <input type="text" className="form-input" placeholder="NIP Guru (Kosongkan jika tidak ada)"
            value={rppData.nipGuru} onChange={e => updateRppData({ nipGuru: e.target.value })} />
        </div>
        <div>
          <label className="form-label">k. Nama Kepala Sekolah</label>
          <input type="text" className="form-input" placeholder="Nama Kepala Sekolah (dengan Gelar)"
            value={rppData.namaKepsek} onChange={e => updateRppData({ namaKepsek: e.target.value })} />
        </div>
        <div>
          <label className="form-label">l. NIP Kepala Sekolah</label>
          <input type="text" className="form-input" placeholder="NIP Kepala Sekolah (Kosongkan jika tidak ada)"
            value={rppData.nipKepsek} onChange={e => updateRppData({ nipKepsek: e.target.value })} />
        </div>
      </div>

      <h3 className="text-lg font-semibold mt-8 mb-4 border-t pt-4">Identifikasi Awal Peserta Didik</h3>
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
          <label className="form-label">f. Ice Breaking</label>
          <div className="flex flex-col space-y-2 mt-2">
            {[
              'Awal (Pemanasan/Penyelarasan Mood)',
              'Tengah (Peningkat Energi/Penyegar Fokus)',
              'Akhir (Refleksi Menyenangkan/Aktivitas Penutup)'
            ].map(option => (
              <label key={option} className="inline-flex items-center">
                <input 
                  type="checkbox" 
                  className="form-checkbox h-5 w-5 text-blue-600 rounded"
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
