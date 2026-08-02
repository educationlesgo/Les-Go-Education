import React, { useState } from 'react';
import { JurnalEntry, Siswa, Tutor, Mapel } from '../types';

interface TabJurnalProps {
  jurnalList: JurnalEntry[];
  siswaList: Siswa[];
  tutorList: Tutor[];
  mapelList: Mapel[];
  onAddJurnal: (entry: JurnalEntry) => void;
  onDeleteJurnal: (id: string) => void;
}

export const TabJurnal: React.FC<TabJurnalProps> = ({
  jurnalList,
  siswaList,
  tutorList,
  mapelList,
  onAddJurnal,
  onDeleteJurnal
}) => {
  const todayStr = new Date().toISOString().split('T')[0];

  const [tanggal, setTanggal] = useState(todayStr);
  const [tutorNama, setTutorNama] = useState(tutorList[0]?.nama || '');
  const [siswaNama, setSiswaNama] = useState(siswaList[0]?.nama || '');
  const [mapelNama, setMapelNama] = useState(mapelList[0]?.nama || '');
  const [topik, setTopik] = useState('');
  const [skor, setSkor] = useState(85);
  const [catatan, setCatatan] = useState('');

  // Search & Filter state for Log table
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSiswa, setFilterSiswa] = useState('ALL');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topik.trim()) {
      alert('Silakan isi topik/materi bimbingan.');
      return;
    }

    const newEntry: JurnalEntry = {
      id: 'j-' + Date.now(),
      tanggal,
      tutorNama: tutorNama || (tutorList[0]?.nama || 'Tutor'),
      siswaNama: siswaNama || (siswaList[0]?.nama || 'Siswa'),
      mapelNama: mapelNama || (mapelList[0]?.nama || 'Matematika'),
      topik,
      skor: Number(skor),
      catatan
    };

    onAddJurnal(newEntry);

    // Reset topic & notes for fast repeated entry
    setTopik('');
    setCatatan('');
    alert('Jurnal bimbingan berhasil disimpan!');
  };

  const getScoreBadgeClass = (score: number) => {
    if (score >= 90) return 'bg-emerald-100 text-emerald-800 border-emerald-300';
    if (score >= 75) return 'bg-sky-100 text-sky-800 border-sky-300';
    if (score >= 60) return 'bg-amber-100 text-amber-800 border-amber-300';
    return 'bg-rose-100 text-rose-800 border-rose-300';
  };

  const filteredJurnal = jurnalList.filter((j) => {
    const matchesSearch =
      j.topik.toLowerCase().includes(searchTerm.toLowerCase()) ||
      j.siswaNama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      j.tutorNama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      j.catatan.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSiswa = filterSiswa === 'ALL' || j.siswaNama === filterSiswa;
    return matchesSearch && matchesSiswa;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-8">
      {/* Header Banner */}
      <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <i className="fa-solid fa-book-open text-sky-600"></i>
            Portal Input Jurnal Harian Tutor
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Catat perkembangan materi, skor pemahaman, dan evaluasi harian siswa secara langsung
          </p>
        </div>
        <div className="flex items-center gap-2 bg-sky-50 px-3 py-1.5 rounded-lg border border-sky-100 text-xs font-bold text-sky-800">
          <i className="fa-solid fa-database text-sky-600"></i>
          <span>Total Entri Jurnal: {jurnalList.length}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Form Isian Jurnal (4 Columns on LG) */}
        <div className="lg:col-span-5 bg-white rounded-xl p-6 border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider pb-3 border-b border-slate-100 flex items-center gap-2">
            <i className="fa-solid fa-pen-field text-sky-600"></i>
            Form Input Bimbingan
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Tanggal */}
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Tanggal Pertemuan</label>
              <input
                type="date"
                required
                value={tanggal}
                onChange={(e) => setTanggal(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-slate-50 focus:ring-2 focus:ring-sky-500 outline-none"
              />
            </div>

            {/* Tutor & Siswa */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Nama Tutor</label>
                <select
                  value={tutorNama}
                  onChange={(e) => setTutorNama(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-slate-50 focus:ring-2 focus:ring-sky-500 outline-none"
                >
                  {tutorList.map((t) => (
                    <option key={t.id} value={t.nama}>
                      {t.nama}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Nama Siswa</label>
                <select
                  value={siswaNama}
                  onChange={(e) => setSiswaNama(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-slate-50 focus:ring-2 focus:ring-sky-500 outline-none"
                >
                  {siswaList.map((s) => (
                    <option key={s.id} value={s.nama}>
                      {s.nama} ({s.kelas})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Mata Pelajaran */}
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Mata Pelajaran</label>
              <select
                value={mapelNama}
                onChange={(e) => setMapelNama(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-slate-50 focus:ring-2 focus:ring-sky-500 outline-none"
              >
                {mapelList.map((m) => (
                  <option key={m.id} value={m.nama}>
                    {m.nama}
                  </option>
                ))}
              </select>
            </div>

            {/* Topik Spesifik */}
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Topik / Materi Spesifik</label>
              <input
                type="text"
                required
                placeholder="Contoh: Pecahan & Desimal / Aljabar Lanjut"
                value={topik}
                onChange={(e) => setTopik(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
              />
            </div>

            {/* Skor Pemahaman (0-100) */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-bold text-slate-600 uppercase">Skor Pemahaman Siswa</label>
                <span className={`px-2 py-0.5 text-xs font-extrabold rounded-full border ${getScoreBadgeClass(skor)}`}>
                  Skor: {skor} / 100
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={skor}
                  onChange={(e) => setSkor(Number(e.target.value))}
                  className="w-full accent-sky-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
                />
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={skor}
                  onChange={(e) => setSkor(Number(e.target.value))}
                  className="w-20 border border-slate-300 rounded-lg px-2 py-1 text-center text-sm font-bold focus:ring-2 focus:ring-sky-500 outline-none"
                />
              </div>
            </div>

            {/* Catatan Pertemuan */}
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Catatan Pertemuan / Kendala</label>
              <textarea
                rows={3}
                placeholder="Tuliskan catatan khusus, kelebihan, atau area yang perlu dilatih lagi..."
                value={catatan}
                onChange={(e) => setCatatan(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl text-xs sm:text-sm shadow-xs transition duration-150 flex items-center justify-center gap-2 cursor-pointer"
            >
              <i className="fa-solid fa-floppy-disk"></i>
              <span>Simpan Jurnal Bimbingan</span>
            </button>
          </form>
        </div>

        {/* Tabel Log Jurnal Terbaru (7 Columns on LG) */}
        <div className="lg:col-span-7 bg-white rounded-xl p-6 border border-slate-200 shadow-xs flex flex-col space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-3 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
              <i className="fa-solid fa-clock-rotate-left text-sky-600"></i>
              Log Input Terbaru
            </h3>

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <select
                value={filterSiswa}
                onChange={(e) => setFilterSiswa(e.target.value)}
                className="border border-slate-300 rounded-lg px-2.5 py-1 text-xs bg-slate-50 focus:ring-1 focus:ring-sky-500 outline-none"
              >
                <option value="ALL">Semua Siswa</option>
                {siswaList.map((s) => (
                  <option key={s.id} value={s.nama}>
                    {s.nama}
                  </option>
                ))}
              </select>

              <input
                type="text"
                placeholder="Cari topik / pencatatan..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="border border-slate-300 rounded-lg px-2.5 py-1 text-xs focus:ring-1 focus:ring-sky-500 outline-none w-full sm:w-36"
              />
            </div>
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto flex-1 max-h-[500px]">
            {filteredJurnal.length === 0 ? (
              <div className="text-center py-12 text-slate-400">
                <i className="fa-solid fa-inbox text-4xl mb-2 block"></i>
                <p className="text-xs font-semibold">Belum ada data jurnal yang sesuai filter</p>
              </div>
            ) : (
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 border-b border-slate-200 font-bold uppercase tracking-wider">
                    <th className="py-2.5 px-3">Tgl</th>
                    <th className="py-2.5 px-3">Siswa</th>
                    <th className="py-2.5 px-3">Mapel & Topik</th>
                    <th className="py-2.5 px-3">Skor</th>
                    <th className="py-2.5 px-3">Tutor & Catatan</th>
                    <th className="py-2.5 px-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredJurnal.map((entry) => (
                    <tr key={entry.id} className="hover:bg-sky-50/40 transition">
                      <td className="py-2.5 px-3 font-semibold text-slate-700 whitespace-nowrap">
                        {entry.tanggal}
                      </td>
                      <td className="py-2.5 px-3 font-bold text-slate-900 whitespace-nowrap">
                        {entry.siswaNama}
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="font-semibold text-sky-800 block">{entry.mapelNama}</span>
                        <span className="text-slate-600 block line-clamp-1">{entry.topik}</span>
                      </td>
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        <span className={`px-2 py-0.5 rounded-md font-bold text-xs border ${getScoreBadgeClass(entry.skor)}`}>
                          {entry.skor}
                        </span>
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="text-[11px] font-bold text-slate-500 block">{entry.tutorNama}</span>
                        <p className="text-slate-600 line-clamp-2 italic text-[11px]">{entry.catatan || '-'}</p>
                      </td>
                      <td className="py-2.5 px-3 text-right whitespace-nowrap">
                        <button
                          onClick={() => {
                            if (confirm(`Hapus entri jurnal "${entry.topik}" untuk ${entry.siswaNama}?`)) {
                              onDeleteJurnal(entry.id);
                            }
                          }}
                          className="text-rose-600 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 p-1.5 rounded-md font-bold transition cursor-pointer"
                          title="Hapus Jurnal"
                        >
                          <i className="fa-solid fa-trash-can text-xs"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
