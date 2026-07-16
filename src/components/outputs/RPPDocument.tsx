import React, { useRef } from 'react';
import { useRPP } from '../../context/RPPContext';

interface RPPDocumentProps {
  isVisible: boolean;
}

export const RPPDocument: React.FC<RPPDocumentProps> = ({ isVisible }) => {
  const { rppData } = useRPP();
  const printRef = useRef<HTMLDivElement>(null);

  if (!isVisible) return null;

  const nipGuruStr   = rppData.nipGuru   ? `NIP. ${rppData.nipGuru}`   : '–';
  const nipKepsekStr = rppData.nipKepsek ? `NIP. ${rppData.nipKepsek}` : '–';

  const handleSaveDocx = () => {
    if (!printRef.current) return;
    const rppContent = printRef.current.innerHTML;
    const html = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
<head><meta charset='utf-8'><title>RPP Asisten Guru</title>
<style>
  body { font-family: Arial, sans-serif; }
  h3   { font-weight: bold; margin-top: 1rem; }
  p    { margin: 0.25rem 0; }
  hr   { border: 1px solid #ccc; }
  .signature-section { display: flex; justify-content: space-between; margin-top: 3rem; }
  .signature-box     { width: 40%; }
  .signature-name    { font-weight: bold; text-decoration: underline; }
</style>
</head><body>${rppContent}</body></html>`;

    const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
    const mapel    = rppData.mapel || 'RPP';
    const kelas    = rppData.kelas;
    const filename = `RPP_${mapel}_Kelas${kelas}.doc`.replace(/\s+/g, '_');

    const a = document.createElement('a');
    a.href     = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    URL.revokeObjectURL(a.href);
    document.body.removeChild(a);
  };

  return (
    <section className="output-section">
      <h2 className="text-2xl font-bold mb-6 text-center" style={{ color: 'var(--primary-color)' }}>
        Rencana Pelaksanaan Pembelajaran Mendalam
      </h2>
      <div 
        ref={printRef}
        className="bg-white p-4 md:p-8 border rounded shadow-inner"
      >
        <h3><b>A. Informasi Umum</b></h3>
        <p>Nama Sekolah: {rppData.namaSekolah}</p>
        <p>Mata Pelajaran: {rppData.mapel}</p>
        <p>Kelas / Semester / Fase: {rppData.kelas} / {rppData.semester} / {rppData.fase}</p>
        <p>Alokasi Waktu: {rppData.jumlahPertemuan || 1} Pertemuan / {rppData.jumlahJam || 0} Jam Pelajaran ({(parseInt(rppData.jumlahJam) || 0) / (parseInt(rppData.jumlahPertemuan) || 1)} x {rppData.alokasiWaktu})</p>
        <hr className="my-4" />
        
        <h3><b>B. Identifikasi Awal Peserta Didik</b></h3>
        <p><b>Pengetahuan Awal:</b> {rppData.pengetahuanAwal}</p>
        <p><b>Minat Siswa:</b> {rppData.minatSiswa}</p>
        <p><b>Latar Belakang:</b> {rppData.latarBelakang}</p>
        <p><b>Kebutuhan Belajar:</b> {rppData.kebutuhanBelajar}</p>
        <p><b>Lingkungan Kelas:</b> {rppData.lingkunganKelas}</p>
        <hr className="my-4" />
        {rppData.dimensiProfilLulusanPenjelasan && (
          <>
            <h3><b>C. Dimensi Profil Lulusan</b></h3>
            <div className="whitespace-pre-wrap">{rppData.dimensiProfilLulusanPenjelasan}</div>
            <hr className="my-4" />
          </>
        )}
        
        <h3><b>{rppData.dimensiProfilLulusanPenjelasan ? 'D' : 'C'}. Tujuan Pembelajaran</b></h3>
        <div className="whitespace-pre-wrap">{rppData.tujuanPembelajaran}</div>
        <hr className="my-4" />
        
        <h3><b>{rppData.dimensiProfilLulusanPenjelasan ? 'E' : 'D'}. Langkah-Langkah Pembelajaran</b></h3>
        <div className="whitespace-pre-wrap">{rppData.rppFinal}</div>
        <hr className="my-4" />
        
        <div className="signature-section">
          <div className="signature-box">
            <p className="signature-title">Mengetahui,<br/>Kepala Sekolah</p>
            <p className="signature-name">{rppData.namaKepsek}</p>
            <p className="signature-nip">{nipKepsekStr}</p>
          </div>
          <div className="signature-box">
            <p className="signature-title">Guru Mata Pelajaran,</p>
            <p className="signature-name">{rppData.namaGuru}</p>
            <p className="signature-nip">{nipGuruStr}</p>
          </div>
        </div>
      </div>
      
      <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
        <button onClick={() => window.print()} className="btn btn-primary">
          Cetak Semua RPP (PDF)
        </button>
        <button onClick={handleSaveDocx} className="btn btn-success">
          Simpan sebagai .DOCX
        </button>
      </div>
    </section>
  );
};
