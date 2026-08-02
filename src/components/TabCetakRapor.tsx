import React, { useState } from 'react';
import { JurnalEntry, Siswa, ProfileLembaga, EvaluasiMenyeluruh } from '../types';

interface TabCetakRaporProps {
  profile: ProfileLembaga;
  siswaList: Siswa[];
  jurnalList: JurnalEntry[];
  evaluasiList: EvaluasiMenyeluruh[];
}

export const TabCetakRapor: React.FC<TabCetakRaporProps> = ({
  profile,
  siswaList,
  jurnalList,
  evaluasiList
}) => {
  const [selectedSiswaNama, setSelectedSiswaNama] = useState<string>(siswaList[0]?.nama || '');
  const [periodeStr, setPeriodeStr] = useState<string>('Semester Ganjil 2026/2027');

  const selectedSiswaObj = siswaList.find((s) => s.nama === selectedSiswaNama);

  // Student's journals
  const studentJournals = jurnalList
    .filter((j) => j.siswaNama === selectedSiswaNama)
    .sort((a, b) => new Date(a.tanggal).getTime() - new Date(b.tanggal).getTime());

  // Group journals by mapel
  const journalsByMapel: { [mapel: string]: JurnalEntry[] } = {};
  studentJournals.forEach((j) => {
    if (!journalsByMapel[j.mapelNama]) {
      journalsByMapel[j.mapelNama] = [];
    }
    journalsByMapel[j.mapelNama].push(j);
  });

  // Calculate overall student average
  const totalEntries = studentJournals.length;
  const grandAvgScore = totalEntries > 0
    ? (studentJournals.reduce((a, b) => a + b.skor, 0) / totalEntries).toFixed(1)
    : '0';

  // Overall notes for student
  const studentEvaluations = evaluasiList.filter((e) => e.siswaNama === selectedSiswaNama);

  const handlePrint = () => {
    window.print();
  };

  const todayFormatted = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      {/* Top Action Bar (Hidden when printing) */}
      <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 no-print">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <i className="fa-solid fa-file-pdf text-sky-600"></i>
            Cetak Rapor Bimbingan A4
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Format lembar A4 standar resmi untuk disimpan, dicetak, atau diunduh PDF
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          {/* Siswa Selector */}
          <select
            value={selectedSiswaNama}
            onChange={(e) => setSelectedSiswaNama(e.target.value)}
            className="border border-slate-300 rounded-lg px-3 py-2 text-xs font-bold bg-slate-50 focus:ring-2 focus:ring-sky-500 outline-none"
          >
            {siswaList.map((s) => (
              <option key={s.id} value={s.nama}>
                {s.nama} ({s.kelas})
              </option>
            ))}
          </select>

          <input
            type="text"
            value={periodeStr}
            onChange={(e) => setPeriodeStr(e.target.value)}
            className="border border-slate-300 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-sky-500 outline-none"
            placeholder="Periode Belajar"
          />

          <button
            onClick={handlePrint}
            className="bg-sky-600 hover:bg-sky-700 text-white font-bold px-4 py-2 rounded-lg text-xs shadow-md transition flex items-center gap-2 cursor-pointer"
          >
            <i className="fa-solid fa-print"></i>
            <span>Cetak / Save PDF (A4)</span>
          </button>
        </div>
      </div>

      {/* A4 Sheet Container */}
      <div className="print-page bg-white rounded-xl border border-slate-300 shadow-lg p-8 text-slate-900 mx-auto max-w-[210mm]">
        {/* KOP LEMBAGA */}
        <div className="border-b-2 border-slate-800 pb-4 mb-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 bg-sky-600 rounded-xl flex items-center justify-center text-white text-2xl font-bold flex-shrink-0 shadow-xs">
              <i className="fa-solid fa-graduation-cap"></i>
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-sky-800">
                {profile.nama}
              </h1>
              <p className="text-xs font-bold text-slate-600">{profile.tagline}</p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {profile.alamat} • Telp: {profile.telepon} • Email: {profile.email}
              </p>
            </div>
          </div>
          <div className="text-right hidden sm:block">
            <span className="text-xs font-bold border border-slate-300 px-3 py-1 rounded bg-slate-50 uppercase tracking-wider block">
              RAPOR PERKEMBANGAN
            </span>
            <span className="text-[10px] text-slate-500 font-mono mt-1 block">Rpr-{Date.now().toString().slice(-6)}</span>
          </div>
        </div>

        {/* IDENTITAS SISWA */}
        <div className="bg-slate-50 rounded-lg p-4 border border-slate-200 mb-6 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div>
            <p className="text-[10px] uppercase font-bold text-slate-400">Nama Siswa</p>
            <p className="font-extrabold text-slate-900 text-sm">{selectedSiswaNama}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-slate-400">Tingkat Kelas</p>
            <p className="font-bold text-sky-800">{selectedSiswaObj?.kelas || '-'}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-slate-400">Periode Bimbingan</p>
            <p className="font-bold text-slate-800">{periodeStr}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-slate-400">Rata-Rata Kumulatif</p>
            <p className="font-extrabold text-emerald-700 text-sm">{grandAvgScore} / 100</p>
          </div>
        </div>

        {/* TABEL PERKEMBANGAN MATERI & NILAI */}
        <div className="mb-6 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 border-b border-slate-200 pb-1">
            A. Rekapitulasi Pembelajaran & Nilai Topik
          </h3>

          {Object.keys(journalsByMapel).length === 0 ? (
            <p className="text-xs text-slate-400 italic py-4 text-center border border-dashed rounded-lg">
              Belum ada riwayat jurnal bimbingan untuk siswa ini.
            </p>
          ) : (
            Object.keys(journalsByMapel).map((mapel) => {
              const entries = journalsByMapel[mapel];
              const mapelAvg = (entries.reduce((a, b) => a + b.skor, 0) / entries.length).toFixed(1);

              return (
                <div key={mapel} className="border border-slate-200 rounded-lg overflow-hidden">
                  <div className="bg-slate-100 px-4 py-2 border-b border-slate-200 flex justify-between items-center text-xs font-bold text-slate-800">
                    <span>Mata Pelajaran: {mapel}</span>
                    <span className="text-sky-800 bg-sky-100 px-2.5 py-0.5 rounded">
                      Rata-Rata Mapel: {mapelAvg}
                    </span>
                  </div>

                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 text-slate-500 border-b border-slate-200 font-bold uppercase text-[10px]">
                        <th className="py-2 px-3">Tanggal</th>
                        <th className="py-2 px-3">Topik / Materi Spesifik</th>
                        <th className="py-2 px-3 text-center">Skor</th>
                        <th className="py-2 px-3">Catatan Tutor</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {entries.map((j) => (
                        <tr key={j.id}>
                          <td className="py-2 px-3 font-semibold text-slate-600 whitespace-nowrap">{j.tanggal}</td>
                          <td className="py-2 px-3 font-bold text-slate-800">{j.topik}</td>
                          <td className="py-2 px-3 text-center whitespace-nowrap">
                            <span className="font-extrabold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                              {j.skor}
                            </span>
                          </td>
                          <td className="py-2 px-3 text-slate-600 italic text-[11px]">{j.catatan || '-'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            })
          )}
        </div>

        {/* CATATAN EVALUASI KUMULATIF */}
        <div className="mb-8">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 border-b border-slate-200 pb-1 mb-2">
            B. Catatan Evaluasi Menyeluruh Pembimbing
          </h3>
          <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-xs text-slate-800 leading-relaxed whitespace-pre-line min-h-[70px]">
            {studentEvaluations.length > 0 ? (
              studentEvaluations.map((e, idx) => (
                <div key={idx} className="mb-2 last:mb-0">
                  <strong className="text-sky-900">[{e.mapelNama}]:</strong> "{e.ringkasan}"
                </div>
              ))
            ) : (
              <p className="italic text-slate-500">
                Ananda {selectedSiswaNama} secara umum menunjukkan perkembangan positif selama bimbingan di Les Go Education. Pemahaman materi dasar terus ditingkatkan melalui latihan soal terstruktur.
              </p>
            )}
          </div>
        </div>

        {/* KOLOM TANDA TANGAN */}
        <div className="pt-8 border-t border-slate-200 grid grid-cols-2 gap-8 text-xs text-center">
          <div>
            <p className="text-slate-500 mb-1">Mengetahui,</p>
            <p className="font-bold text-slate-800">Orang Tua / Wali Siswa</p>
            <div className="h-16"></div>
            <p className="border-b border-slate-400 font-bold max-w-[180px] mx-auto text-slate-900">
              ( .................................... )
            </p>
          </div>

          <div>
            <p className="text-slate-500 mb-1">Jakarta, {todayFormatted}</p>
            <p className="font-bold text-slate-800">Koordinator Les Go Education</p>
            <div className="h-16 flex items-center justify-center">
              <span className="text-[10px] text-sky-600 border border-sky-300 bg-sky-50 px-2 py-0.5 rounded font-mono">
                [STAMP DIGITAL TERVERIFIKASI]
              </span>
            </div>
            <p className="border-b border-slate-400 font-bold max-w-[180px] mx-auto text-slate-900">
              {profile.nama}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
