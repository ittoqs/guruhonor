import React from 'react';
import { useRPP } from '../../context/RPPContext';
import { generateAIResponse } from '../../services/aiService';

interface OutputSectionProps {
  id: string;
  title: string;
  content: string;
  buttonText: string;
  buttonClass?: string;
  isVisible: boolean;
  onGenerateNext: () => void;
  onShowAlert: (msg: string, type: 'error' | 'warning' | 'success') => void;
  nextStepType: 'ATP' | 'KKTP' | 'RPP';
}

export const OutputSection: React.FC<OutputSectionProps> = ({
  id, title, content, buttonText, buttonClass = 'btn-primary', isVisible, onGenerateNext, onShowAlert, nextStepType
}) => {
  const { rppData, updateRppData } = useRPP();
  const [isGenerating, setIsGenerating] = React.useState(false);

  if (!isVisible) return null;

  const handleAction = async () => {
    setIsGenerating(true);
    try {
      const config = {
        aiType: localStorage.getItem('asisten_guru_ai_type') as any,
        provider: localStorage.getItem('asisten_guru_api_provider')!,
        model: localStorage.getItem('asisten_guru_api_model')!,
        apiKey: localStorage.getItem('asisten_guru_api_key')!,
        localEndpoint: localStorage.getItem('asisten_guru_local_endpoint')!
      };

      let systemPrompt = '';
      let userPrompt = '';

      // Tampilkan seksi berikutnya terlebih dahulu agar user bisa melihat stream teks
      onGenerateNext();

      if (nextStepType === 'ATP') {
        updateRppData({ alurTujuanPembelajaran: 'Menyusun Alur Tujuan Pembelajaran...' });
        systemPrompt = `Anda adalah ahli Kurikulum Merdeka Kemendikdasmen. 
Berdasarkan Tujuan Pembelajaran (TP) yang diberikan, susunlah Alur Tujuan Pembelajaran (ATP) yang:
- Logis dan berurutan dari konsep sederhana ke kompleks
- Menunjukkan progression belajar yang jelas
- Menggunakan format: [Nomor]. [TP] → [Deskripsi singkat aktivitas atau output]
Tuliskan langsung tanpa pengantar.`;
        userPrompt = rppData.tujuanPembelajaran;
        await generateAIResponse(systemPrompt, userPrompt, config, (chunk) => {
          updateRppData({ alurTujuanPembelajaran: chunk });
        });
      }
      else if (nextStepType === 'KKTP') {
        updateRppData({ kktp: 'Menyusun Kriteria Ketercapaian...' });
        systemPrompt = `Anda adalah ahli penilaian Kurikulum Merdeka Kemendikdasmen.
Berdasarkan Tujuan Pembelajaran (TP) berikut, susunlah Kriteria Ketercapaian Tujuan Pembelajaran (KKTP) menggunakan rubrik 4 level:
1. Mulai Berkembang
2. Berkembang  
3. Cakap
4. Mahir
Format: Untuk setiap TP, tuliskan deskripsi singkat pencapaian di masing-masing level. Tanpa pengantar.`;
        userPrompt = rppData.tujuanPembelajaran;
        await generateAIResponse(systemPrompt, userPrompt, config, (chunk) => {
          updateRppData({ kktp: chunk });
        });
      }
      else if (nextStepType === 'RPP') {
        updateRppData({ rppFinal: 'Menyusun Modul Ajar / RPP...' });
        systemPrompt = `Anda adalah ahli penyusunan Modul Ajar / RPP Pembelajaran Mendalam Kurikulum Merdeka Kemendikdasmen.
Susunlah langkah-langkah pembelajaran yang lengkap dan rinci dengan struktur berikut:
1. PENDAHULUAN (10-15 menit): salam, doa, apersepsi, menyampaikan tujuan
2. KEGIATAN INTI (sesuai alokasi): aktivitas utama pembelajaran, termasuk diferensiasi untuk kebutuhan belajar yang beragam
3. PENUTUP (10 menit): refleksi, kesimpulan, tugas lanjutan

Konteks kelas:
- Jenjang: ${rppData.jenjang} | Kelas: ${rppData.kelas} ${rppData.semester} | Fase: ${rppData.fase}
- Mapel: ${rppData.mapel}
- Pengetahuan Awal Siswa: ${rppData.pengetahuanAwal}
- Minat Siswa: ${rppData.minatSiswa}
- Kebutuhan Belajar: ${rppData.kebutuhanBelajar}${rppData.iceBreaking && rppData.iceBreaking.length > 0 ? `\n- Sisipkan Aktivitas Ice Breaking pada: ${rppData.iceBreaking.join(', ')}. Masukkan aktivitas ini secara natural dan spesifik ke dalam Langkah-Langkah Pembelajaran di bagian yang relevan.` : ''}

Format output: langsung isi langkah-langkah, tanpa pengantar.`;
        const totalJP = parseInt(rppData.jumlahJam) || 0;
        const jumlahPertemuan = parseInt(rppData.jumlahPertemuan) || 1;
        const jpPerPertemuan = totalJP / jumlahPertemuan;
        userPrompt = `Tujuan Pembelajaran:\n${rppData.tujuanPembelajaran}\n\nAlokasi: ${jumlahPertemuan} Pertemuan / ${totalJP} Jam Pelajaran (${jpPerPertemuan} x ${rppData.alokasiWaktu}).`;
        await generateAIResponse(systemPrompt, userPrompt, config, (chunk) => {
          updateRppData({ rppFinal: chunk });
        });
      }

    } catch (err: any) {
      onShowAlert(`Gagal menyusun ${nextStepType}.\nError: ` + err.message, 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section className="form-section" id={id}>
      <h2 className="text-xl font-bold mb-4 border-b pb-2" style={{ borderColor: 'var(--primary-color)' }}>
        {title}
      </h2>
      <div className="mb-4 bg-white p-4 rounded border-2 border-black whitespace-pre-wrap text-black" style={{ boxShadow: '4px 4px 0px 0px rgba(0,0,0,1)' }}>
        {content}
      </div>
      <button 
        onClick={handleAction} 
        className={`btn ${buttonClass} w-full md:w-auto`}
        disabled={isGenerating}
      >
        {isGenerating ? 'Menyusun...' : buttonText}
      </button>
    </section>
  );
};
