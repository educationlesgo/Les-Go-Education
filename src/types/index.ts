export type UserRole = 'admin' | 'tutor' | 'wali';

export interface ProfileLembaga {
  id?: string;
  nama: string;
  tagline: string;
  visi: string;
  misi: string;
  deskripsi: string;
  alamat: string;
  telepon: string;
  email: string;
  jamOperasional: string;
  updatedAt?: string;
}

export interface Siswa {
  id: string;
  nama: string;
  kelas: string;
  noHpOrtu?: string;
  catatanAwal?: string;
}

export interface Tutor {
  id: string;
  nama: string;
  spesialisasi: string;
  noHp?: string;
}

export interface Mapel {
  id: string;
  nama: string;
  kode?: string;
}

export interface JurnalEntry {
  id: string;
  tanggal: string;
  tutorNama: string;
  siswaNama: string;
  mapelNama: string;
  topik: string;
  skor: number;
  catatan: string;
  createdAt?: string;
}

export interface EvaluasiMenyeluruh {
  id: string;
  siswaNama: string;
  mapelNama: string;
  ringkasan: string;
  updatedAt?: string;
}

export interface LKPDItem {
  id: string;
  judul: string;
  kelas: string; // e.g. 'Kelas 1 SD', 'Kelas 5 SD', 'SMP'
  mapelNama: string;
  deskripsi: string;
  driveFileId: string;
  createdAt?: string;
}

export interface CustomTab {
  id: string;
  title: string;
  icon?: string;
  content: string; // HTML or Text
  isVisible: boolean;
}

export interface RolePasswords {
  admin: string;
  tutor: string;
}

export interface SupabaseConfig {
  url: string;
  key: string;
}
