import {
  ProfileLembaga,
  Siswa,
  Tutor,
  Mapel,
  JurnalEntry,
  EvaluasiMenyeluruh,
  LKPDItem,
  CustomTab,
  RolePasswords
} from '../types';

export const INITIAL_PROFILE: ProfileLembaga = {
  id: 'profile-lesgo',
  nama: 'Les Go Education',
  tagline: 'Sistem Manajemen Pembelajaran & Pendampingan Akademik Terpadu',
  visi: 'Menjadi lembaga bimbingan belajar terpercaya yang mencetak generasi unggul, berkarakter, dan percaya diri dalam menghadapi tantangan akademik.',
  misi: '1. Menyediakan metode belajar interaktif dan personal sesuai gaya belajar siswa.\n2. Mengembangkan kemampuan berpikir kritis melalui materi LKPD berkualitas.\n3. Memberikan pemantauan perkembangan belajar secara transparan kepada orang tua secara real-time.',
  deskripsi: 'Les Go Education merupakan lembaga privat & bimbingan belajar modern yang fokus pada pemahaman konsep mendasar untuk siswa SD hingga SMP. Kami berkomitmen mendampingi setiap siswa mencapai potensi maksimalnya.',
  alamat: 'Jl. Pendidikan No. 45, Kompleks Puri Edukasi, Jakarta Selatan',
  telepon: '+62 812-3456-7890',
  email: 'educationlesgo@gmail.com',
  jamOperasional: 'Senin - Sabtu: 13.00 - 20.00 WIB'
};

export const INITIAL_SISWA: Siswa[] = [
  { id: 's1', nama: 'Ahmad Zaelani', kelas: 'Kelas 5 SD', noHpOrtu: '081298765432', catatanAwal: 'Fokus pada pemahaman matematika dasar dan desimal' },
  { id: 's2', nama: 'Budi Santoso', kelas: 'Kelas 4 SD', noHpOrtu: '081387654321', catatanAwal: 'Semangat belajar tinggi, perlu latihan membaca cepat' },
  { id: 's3', nama: 'Citra Kirana', kelas: 'Kelas 6 SD', noHpOrtu: '081476543210', catatanAwal: 'Persiapan kelulusan dan ujian sekolah' },
  { id: 's4', nama: 'Deni Pratama', kelas: 'Kelas 8 SMP', noHpOrtu: '081565432109', catatanAwal: 'Materi aljabar dan bahasa inggris grammar' },
  { id: 's5', nama: 'Eka Putri', kelas: 'Kelas 3 SD', noHpOrtu: '081654321098', catatanAwal: 'Perkalian dan pembagian dasar' }
];

export const INITIAL_TUTOR: Tutor[] = [
  { id: 't1', nama: 'Kak Sarah', spesialisasi: 'Matematika & IPAS', noHp: '085711223344' },
  { id: 't2', nama: 'Kak Dimas', spesialisasi: 'Bahasa Indonesia & Bahasa Inggris', noHp: '085722334455' },
  { id: 't3', nama: 'Kak Rian', spesialisasi: 'Matematika & Fisika SMP', noHp: '085733445566' }
];

export const INITIAL_MAPEL: Mapel[] = [
  { id: 'm1', nama: 'Matematika', kode: 'MTK' },
  { id: 'm2', nama: 'Bahasa Indonesia', kode: 'IND' },
  { id: 'm3', nama: 'IPAS (IPA & IPS)', kode: 'IPA' },
  { id: 'm4', nama: 'Bahasa Inggris', kode: 'ING' }
];

export const INITIAL_JURNAL: JurnalEntry[] = [
  {
    id: 'j1',
    tanggal: '2026-07-15',
    tutorNama: 'Kak Sarah',
    siswaNama: 'Ahmad Zaelani',
    mapelNama: 'Matematika',
    topik: 'Pecahan & Desimal',
    skor: 85,
    catatan: 'Mampu mengubah pecahan biasa ke desimal dengan cepat, perlu teliti pada pembagian susun.'
  },
  {
    id: 'j2',
    tanggal: '2026-07-20',
    tutorNama: 'Kak Sarah',
    siswaNama: 'Ahmad Zaelani',
    mapelNama: 'Matematika',
    topik: 'Pecahan & Desimal',
    skor: 92,
    catatan: 'Menguasai soal cerita perkalian desimal dengan sangat baik.'
  },
  {
    id: 'j3',
    tanggal: '2026-07-28',
    tutorNama: 'Kak Sarah',
    siswaNama: 'Ahmad Zaelani',
    mapelNama: 'Matematika',
    topik: 'Bilangan Cacah',
    skor: 88,
    catatan: 'Operasi hitung campuran bilangan cacah sudah lancar tanpa kendala.'
  },
  {
    id: 'j4',
    tanggal: '2026-08-01',
    tutorNama: 'Kak Sarah',
    siswaNama: 'Ahmad Zaelani',
    mapelNama: 'Matematika',
    topik: 'Bilangan Cacah',
    skor: 95,
    catatan: 'Latihan soal variasi tingkat tinggi berhasil diselesaikan dengan tepat.'
  },
  {
    id: 'j5',
    tanggal: '2026-07-18',
    tutorNama: 'Kak Dimas',
    siswaNama: 'Budi Santoso',
    mapelNama: 'Bahasa Indonesia',
    topik: 'Membaca Pemahaman',
    skor: 78,
    catatan: 'Mampu menemukan ide pokok paragraf pertama, latihan menyimpulkan teks.'
  },
  {
    id: 'j6',
    tanggal: '2026-07-25',
    tutorNama: 'Kak Dimas',
    siswaNama: 'Budi Santoso',
    mapelNama: 'Bahasa Indonesia',
    topik: 'Membaca Pemahaman',
    skor: 86,
    catatan: 'Peningkatan signifikan dalam pemahaman kosakata baru.'
  },
  {
    id: 'j7',
    tanggal: '2026-07-10',
    tutorNama: 'Kak Rian',
    siswaNama: 'Deni Pratama',
    mapelNama: 'Matematika',
    topik: 'Persamaan Linear Satu Variabel',
    skor: 70,
    catatan: 'Perlu pengulangan konsep pindah ruas variabel.'
  },
  {
    id: 'j8',
    tanggal: '2026-07-22',
    tutorNama: 'Kak Rian',
    siswaNama: 'Deni Pratama',
    mapelNama: 'Matematika',
    topik: 'Persamaan Linear Satu Variabel',
    skor: 88,
    catatan: 'Sudah paham alur penyelesaian SPLDV sederhana.'
  }
];

export const INITIAL_EVALUASI: EvaluasiMenyeluruh[] = [
  {
    id: 'e1',
    siswaNama: 'Ahmad Zaelani',
    mapelNama: 'Matematika',
    ringkasan: 'Ahmad menunjukkan antusiasme yang tinggi dalam belajar Matematika. Pemahaman konsep dasar pecahan dan bilangan cacah berkembang sangat pesat. Fokus ke depan adalah mempertahankan ketelitian pada soal-soal cerita bernalar tinggi (HOTS).'
  },
  {
    id: 'e2',
    siswaNama: 'Budi Santoso',
    mapelNama: 'Bahasa Indonesia',
    ringkasan: 'Budi makin aktif berdiskusi selama bimbingan. Pemahaman teks bacaan dan kosakata mengalami kemajuan positif. Direkomendasikan menambah pembiasaan membaca cerita pendek.'
  },
  {
    id: 'e3',
    siswaNama: 'Deni Pratama',
    mapelNama: 'Matematika',
    ringkasan: 'Deni membutuhkan pendekatan berlatih bertahap. Konsep aljabar awal sudah dikuasai, perlu pendalaman pada aplikasi trigonometri dan rumus bangun ruang.'
  }
];

export const INITIAL_LKPD: LKPDItem[] = [
  {
    id: 'lkpd-1',
    judul: 'Lembar Kerja Matematika: Pecahan & Desimal Interaktif',
    kelas: 'Kelas 5 SD',
    mapelNama: 'Matematika',
    deskripsi: 'Modul latihan soal pecahan biasa, campuran, dan pengubahan ke bentuk desimal dilengkapi pembahasan ringkas.',
    driveFileId: '1B2c3D4e5F6g7H8i9J0kL',
    createdAt: '2026-07-01'
  },
  {
    id: 'lkpd-2',
    judul: 'Modul IPAS: Rantai Makanan & Ekosistem Lokal',
    kelas: 'Kelas 5 SD',
    mapelNama: 'IPAS (IPA & IPS)',
    deskripsi: 'LKPD bergambar untuk mengidentifikasi produsen, konsumen, dan pengurai dalam lingkungan sekitar.',
    driveFileId: '1xY2zA3b4C5d6E7f8G9hI',
    createdAt: '2026-07-05'
  },
  {
    id: 'lkpd-3',
    judul: 'Latihan Bahasa Indonesia: Menemukan Gagasan Utama',
    kelas: 'Kelas 4 SD',
    mapelNama: 'Bahasa Indonesia',
    deskripsi: 'Panduan membaca efektif dan teknik merangkum paragraf untuk siswa sekolah dasar.',
    driveFileId: '1qW2eR3tY4uI5oP6aS7dF',
    createdAt: '2026-07-10'
  },
  {
    id: 'lkpd-4',
    judul: 'English Worksheet: Daily Routine & Present Tense',
    kelas: 'Kelas 8 SMP',
    mapelNama: 'Bahasa Inggris',
    deskripsi: 'Exercise sheet on simple present tense, vocabulary for habits, and reading comprehension.',
    driveFileId: '1zX2cC3vB4nM5kL6jH7gF',
    createdAt: '2026-07-12'
  }
];

export const INITIAL_CUSTOM_TABS: CustomTab[] = [
  {
    id: 'ct-1',
    title: 'Jadwal & Info',
    icon: 'fa-calendar-alt',
    content: `
      <div class="p-4 bg-white rounded-xl border border-slate-200">
        <h3 class="text-lg font-bold text-sky-700 mb-2"><i class="fa-solid fa-bullhorn mr-2"></i> Pengumuman & Jadwal Bimbingan</h3>
        <p class="text-sm text-slate-600 mb-4">Informasi terbaru seputar kegiatan Les Go Education bulan ini:</p>
        <ul class="list-disc pl-5 text-sm text-slate-700 space-y-2">
          <li><strong>Sesi Tryout Bulanan:</strong> Setiap Sabtu pekan ke-4 pukul 14.00 WIB.</li>
          <li><strong>Konsultasi Wali Siswa:</strong> Setiap akhir bulan melalui janji temu online/offline dengan Koordinator.</li>
          <li><strong>Materi Baru:</strong> Pembaharuan LKPD Kurikulum Merdeka telah diunggah di menu Bahan Ajar.</li>
        </ul>
      </div>
    `,
    isVisible: true
  }
];

export const INITIAL_ROLE_PASSWORDS: RolePasswords = {
  admin: 'admin123',
  tutor: 'tutor123'
};
