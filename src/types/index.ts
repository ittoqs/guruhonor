export interface RPPData {
  namaSekolah: string;
  jenjang: string;
  mapel: string;
  kelas: string;
  semester: string;
  tahunPelajaran: string;
  fase: string;
  alokasiWaktu: string;
  jumlahJam: string;
  jumlahPertemuan: string;
  namaGuru: string;
  nipGuru: string;
  namaKepsek: string;
  nipKepsek: string;
  pengetahuanAwal: string;
  minatSiswa: string;
  latarBelakang: string;
  kebutuhanBelajar: string;
  lingkunganKelas: string;
  iceBreaking: string[];
  dimensiProfilLulusan: string[];
  dimensiProfilLulusanPenjelasan: string;
  cp_full_text: string;
  tujuanPembelajaran: string;
  alurTujuanPembelajaran: string;
  kktp: string;
  rppFinal: string;
}

export type AIType = 'local' | 'cloud';

export interface AIModel {
  label: string;
  id: string;
}

export interface APIModelsData {
  [provider: string]: AIModel[];
}
