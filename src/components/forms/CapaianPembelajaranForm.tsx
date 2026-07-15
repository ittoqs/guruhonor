import React, { useState } from 'react';
import { useRPP } from '../../context/RPPContext';
import { generateAIResponse } from '../../services/aiService';

interface CapaianPembelajaranFormProps {
  onSuccess: () => void;
  onShowAlert: (msg: string, type: 'error' | 'warning' | 'success') => void;
  onOpenApiConfig: () => void;
}

export const CapaianPembelajaranForm: React.FC<CapaianPembelajaranFormProps> = ({ onSuccess, onShowAlert, onOpenApiConfig }) => {
  const { rppData, updateRppData, setLoadingMessage, isAiConfigured } = useRPP();
  const [validationError, setValidationError] = useState('');

  const validateForm = () => {
    const required: (keyof typeof rppData)[] = [
      'namaSekolah', 'jenjang', 'mapel', 'kelas', 'semester',
      'fase', 'alokasiWaktu', 'jumlahJam', 'namaGuru', 'namaKepsek',
      'pengetahuanAwal', 'minatSiswa', 'latarBelakang', 'kebutuhanBelajar',
      'lingkunganKelas', 'iceBreaking', 'cp_full_text'
    ];
    for (const key of required) {
      if (!rppData[key]?.toString().trim()) return false;
    }
    return true;
  };

  const handleGenerateTP = async () => {
    setValidationError('');

    if (!validateForm()) {
      setValidationError('Lengkapi terlebih dahulu semua kolom Identitas Modul dan Capaian Pembelajaran.');
      return;
    }
    if (!isAiConfigured()) {
      setValidationError('Konfigurasi API belum lengkap. Silakan atur melalui ikon ⚙️ di pojok kanan atas.');
      onOpenApiConfig();
      return;
    }

    setLoadingMessage('Asisten Guru sedang menyusun Tujuan Pembelajaran...');
    try {
      const config = {
        aiType: (localStorage.getItem('asisten_guru_ai_type') || 'cloud') as any,
        provider: localStorage.getItem('asisten_guru_api_provider')!,
        model: localStorage.getItem('asisten_guru_api_model')!,
        apiKey: localStorage.getItem('asisten_guru_api_key')!,
        localEndpoint: localStorage.getItem('asisten_guru_local_endpoint')!
      };

      const systemPrompt = `Anda adalah ahli Kurikulum Merdeka Kemendikdasmen yang berpengalaman. 
Tugas Anda: Susun 3-5 Tujuan Pembelajaran (TP) yang jelas, terukur, dan spesifik sesuai konteks berikut:
- Jenjang: ${rppData.jenjang} | Kelas: ${rppData.kelas} | Fase: ${rppData.fase}
- Mata Pelajaran: ${rppData.mapel}
Gunakan kata kerja operasional yang terukur (contoh: menganalisis, membuat, menjelaskan, mempresentasikan).
Tuliskan langsung dalam format daftar bernomor, tanpa pengantar.`;

      const userPrompt = `Capaian Pembelajaran / Materi:\n${rppData.cp_full_text}`;

      const result = await generateAIResponse(systemPrompt, userPrompt, config);
      updateRppData({ tujuanPembelajaran: result });
      onSuccess();
    } catch (err: any) {
      onShowAlert('Gagal menyusun Tujuan Pembelajaran.\nError: ' + err.message, 'error');
    } finally {
      setLoadingMessage('');
    }
  };

  return (
    <section className="form-section">
      <h2 className="text-xl font-bold mb-4 border-b pb-2" style={{ borderColor: 'var(--primary-color)' }}>
        2. Capaian Pembelajaran / Materi
      </h2>
      <label className="form-label">
        Masukkan kalimat Capaian Pembelajaran atau beberapa materi pokok dipisahkan koma (,)
      </label>
      <textarea
        className="form-textarea"
        rows={4}
        placeholder="Contoh: Mengenali berbagai model jaringan komputer, dan melakukan pengiriman data antarperangkat."
        value={rppData.cp_full_text}
        onChange={e => updateRppData({ cp_full_text: e.target.value })}
      ></textarea>

      {validationError && (
        <div className="text-red-600 font-bold text-center mb-4 mt-2">
          {validationError}
        </div>
      )}

      <button onClick={handleGenerateTP} className="btn btn-primary mt-4 w-full md:w-auto">
        Lanjutkan ke Tujuan Pembelajaran
      </button>
    </section>
  );
};
