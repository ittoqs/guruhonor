import React, { useState } from 'react';
import { useRPP } from '../../context/RPPContext';
import { generateAIResponse } from '../../services/aiService';

interface CapaianPembelajaranFormProps {
  onSuccess: () => void;
  onShowAlert: (msg: string, type: 'error' | 'warning' | 'success') => void;
  onOpenApiConfig: () => void;
}

export const CapaianPembelajaranForm: React.FC<CapaianPembelajaranFormProps> = ({ onSuccess, onShowAlert, onOpenApiConfig }) => {
  const { rppData, updateRppData, isAiConfigured } = useRPP();
  const [validationError, setValidationError] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const validateForm = () => {
    const required: (keyof typeof rppData)[] = [
      'namaSekolah', 'jenjang', 'mapel', 'kelas', 'semester',
      'fase', 'alokasiWaktu', 'jumlahJam', 'jumlahPertemuan', 'namaGuru', 'namaKepsek',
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

    setIsGenerating(true);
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

      // Buka seksi berikutnya segera agar user bisa melihat teks yang di-stream
      onSuccess();
      updateRppData({ tujuanPembelajaran: 'Menyusun Tujuan Pembelajaran...' });

      let resultTP = '';
      await generateAIResponse(systemPrompt, userPrompt, config, (chunk) => {
        resultTP = chunk;
        updateRppData({ tujuanPembelajaran: chunk });
      });

      let resultDimensi = '';

      if (rppData.dimensiProfilLulusan && rppData.dimensiProfilLulusan.length > 0) {
        const dimensiSystemPrompt = `Anda adalah ahli Kurikulum Merdeka Kemendikdasmen.
Tugas Anda: Berikan penjelasan singkat tentang keterkaitan antara Dimensi Profil Lulusan yang dipilih dengan Tujuan Pembelajaran dan Materi.
Format output harus berupa daftar berpoin (bullet points) untuk setiap dimensi yang dipilih.
Jangan tambahkan kata pengantar atau penutup.`;

        const dimensiUserPrompt = `Materi: ${rppData.cp_full_text}
Tujuan Pembelajaran: 
${resultTP}

Dimensi Profil Lulusan yang dipilih:
${rppData.dimensiProfilLulusan.join(', ')}`;

        await generateAIResponse(dimensiSystemPrompt, dimensiUserPrompt, config, (chunk) => {
          resultDimensi = chunk;
          updateRppData({ dimensiProfilLulusanPenjelasan: chunk });
        });
      }

      updateRppData({
        tujuanPembelajaran: resultTP,
        dimensiProfilLulusanPenjelasan: resultDimensi
      });
    } catch (err: any) {
      onShowAlert('Gagal menyusun Tujuan Pembelajaran.\nError: ' + err.message, 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section className="form-section">
      <h2 className="text-xl font-bold mb-4 border-b pb-2" style={{ borderColor: 'var(--primary-color)' }}>
        3. Capaian Pembelajaran / Materi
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

      <button 
        onClick={handleGenerateTP} 
        className="btn btn-primary mt-4 w-full md:w-auto"
        disabled={isGenerating}
      >
        {isGenerating ? 'Menyusun...' : 'Lanjutkan ke Tujuan Pembelajaran'}
      </button>
    </section>
  );
};
