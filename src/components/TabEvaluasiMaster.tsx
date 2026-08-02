import React, { useState } from 'react';
import { EvaluasiMenyeluruh, Siswa, Tutor, Mapel, UserRole } from '../types';

interface TabEvaluasiMasterProps {
  evaluasiList: EvaluasiMenyeluruh[];
  siswaList: Siswa[];
  tutorList: Tutor[];
  mapelList: Mapel[];
  role: UserRole;
  onSaveEvaluasi: (evalItem: EvaluasiMenyeluruh) => void;
  onSaveSiswaList: (list: Siswa[]) => void;
  onSaveTutorList: (list: Tutor[]) => void;
  onSaveMapelList: (list: Mapel[]) => void;
}

export const TabEvaluasiMaster: React.FC<TabEvaluasiMasterProps> = ({
  evaluasiList,
  siswaList,
  tutorList,
  mapelList,
  role,
  onSaveEvaluasi,
  onSaveSiswaList,
  onSaveTutorList,
  onSaveMapelList
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'evaluasi' | 'siswa' | 'tutor' | 'mapel'>('evaluasi');

  // Overall Summary Form state
  const [selectedSiswaEval, setSelectedSiswaEval] = useState(siswaList[0]?.nama || '');
  const [selectedMapelEval, setSelectedMapelEval] = useState(mapelList[0]?.nama || '');
  const [ringkasanText, setRingkasanText] = useState('');

  // When student or mapel changes in evaluasi subtab, auto-populate existing summary if available
  const currentSummary = evaluasiList.find(
    (e) => e.siswaNama === selectedSiswaEval && e.mapelNama === selectedMapelEval
  );

  React.useEffect(() => {
    if (currentSummary) {
      setRingkasanText(currentSummary.ringkasan);
    } else {
      setRingkasanText('');
    }
  }, [selectedSiswaEval, selectedMapelEval, evaluasiList]);

  const handleSaveEvaluasiSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ringkasanText.trim()) {
      alert('Silakan tuliskan narasi ringkasan evaluasi.');
      return;
    }

    const item: EvaluasiMenyeluruh = {
      id: currentSummary?.id || 'e-' + Date.now(),
      siswaNama: selectedSiswaEval,
      mapelNama: selectedMapelEval,
      ringkasan: ringkasanText,
      updatedAt: new Date().toISOString()
    };

    onSaveEvaluasi(item);
    alert('Catatan evaluasi menyeluruh berhasil disimpan!');
  };

  // Master Siswa Form state
  const [newSiswaNama, setNewSiswaNama] = useState('');
  const [newSiswaKelas, setNewSiswaKelas] = useState('Kelas 5 SD');
  const [newSiswaHp, setNewSiswaHp] = useState('');

  const handleAddSiswa = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSiswaNama.trim()) return;
    const newS: Siswa = {
      id: 's-' + Date.now(),
      nama: newSiswaNama.trim(),
      kelas: newSiswaKelas,
      noHpOrtu: newSiswaHp.trim()
    };
    onSaveSiswaList([...siswaList, newS]);
    setNewSiswaNama('');
    setNewSiswaHp('');
  };

  const handleDeleteSiswa = (id: string, nama: string) => {
    if (confirm(`Hapus data siswa "${nama}"?`)) {
      onSaveSiswaList(siswaList.filter((s) => s.id !== id));
    }
  };

  // Master Tutor Form state
  const [newTutorNama, setNewTutorNama] = useState('');
  const [newTutorSpesialisasi, setNewTutorSpesialisasi] = useState('');
  const [newTutorHp, setNewTutorHp] = useState('');

  const handleAddTutor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTutorNama.trim()) return;
    const newT: Tutor = {
      id: 't-' + Date.now(),
      nama: newTutorNama.trim(),
      spesialisasi: newTutorSpesialisasi.trim() || 'Umum',
      noHp: newTutorHp.trim()
    };
    onSaveTutorList([...tutorList, newT]);
    setNewTutorNama('');
    setNewTutorSpesialisasi('');
    setNewTutorHp('');
  };

  const handleDeleteTutor = (id: string, nama: string) => {
    if (confirm(`Hapus data tutor "${nama}"?`)) {
      onSaveTutorList(tutorList.filter((t) => t.id !== id));
    }
  };

  // Master Mapel Form state
  const [newMapelNama, setNewMapelNama] = useState('');
  const [newMapelKode, setNewMapelKode] = useState('');

  const handleAddMapel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMapelNama.trim()) return;
    const newM: Mapel = {
      id: 'm-' + Date.now(),
      nama: newMapelNama.trim(),
      kode: newMapelKode.trim() || 'MAPEL'
    };
    onSaveMapelList([...mapelList, newM]);
    setNewMapelNama('');
    setNewMapelKode('');
  };

  const handleDeleteMapel = (id: string, nama: string) => {
    if (confirm(`Hapus mata pelajaran "${nama}"?`)) {
      onSaveMapelList(mapelList.filter((m) => m.id !== id));
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-8">
      {/* Sub-navigation Tabs */}
      <div className="bg-white rounded-xl p-2 border border-slate-200 shadow-xs flex flex-wrap gap-2">
        <button
          onClick={() => setActiveSubTab('evaluasi')}
          className={`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
            activeSubTab === 'evaluasi'
              ? 'bg-sky-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <i className="fa-solid fa-clipboard-check"></i>
          <span>Evaluasi Menyeluruh (Summary)</span>
        </button>

        <button
          onClick={() => setActiveSubTab('siswa')}
          className={`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
            activeSubTab === 'siswa'
              ? 'bg-sky-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <i className="fa-solid fa-user-graduate"></i>
          <span>Master Data Siswa ({siswaList.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('tutor')}
          className={`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
            activeSubTab === 'tutor'
              ? 'bg-sky-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <i className="fa-solid fa-chalkboard-user"></i>
          <span>Master Data Tutor ({tutorList.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('mapel')}
          className={`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
            activeSubTab === 'mapel'
              ? 'bg-sky-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <i className="fa-solid fa-book text-xs"></i>
          <span>Master Mata Pelajaran ({mapelList.length})</span>
        </button>
      </div>

      {/* SUBTAB 1: Evaluasi Menyeluruh */}
      {activeSubTab === 'evaluasi' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Form Write Narrative */}
          <div className="lg:col-span-6 bg-white rounded-xl p-6 border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider pb-3 border-b border-slate-100 flex items-center gap-2">
              <i className="fa-solid fa-square-pen text-sky-600"></i>
              Form Evaluasi Kumulatif Per Siswa & Mapel
            </h3>

            <form onSubmit={handleSaveEvaluasiSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Pilih Siswa</label>
                  <select
                    value={selectedSiswaEval}
                    onChange={(e) => setSelectedSiswaEval(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-slate-50 focus:ring-2 focus:ring-sky-500 outline-none"
                  >
                    {siswaList.map((s) => (
                      <option key={s.id} value={s.nama}>
                        {s.nama} ({s.kelas})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Mata Pelajaran</label>
                  <select
                    value={selectedMapelEval}
                    onChange={(e) => setSelectedMapelEval(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-slate-50 focus:ring-2 focus:ring-sky-500 outline-none"
                  >
                    {mapelList.map((m) => (
                      <option key={m.id} value={m.nama}>
                        {m.nama}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">
                  Narasi Catatan Menyeluruh (Overall Summary)
                </label>
                <textarea
                  rows={6}
                  required
                  placeholder="Tuliskan evaluasi kumulatif mengenai pemahaman materi, kemajuan karakter belajar, rekomendasi fokus ke depan..."
                  value={ringkasanText}
                  onChange={(e) => setRingkasanText(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-sky-500 outline-none leading-relaxed"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl text-xs sm:text-sm shadow-xs transition cursor-pointer flex items-center justify-center gap-2"
              >
                <i className="fa-solid fa-floppy-disk"></i>
                <span>Simpan Evaluasi Menyeluruh</span>
              </button>
            </form>
          </div>

          {/* List existing summaries */}
          <div className="lg:col-span-6 bg-white rounded-xl p-6 border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider pb-3 border-b border-slate-100 flex items-center gap-2">
              <i className="fa-solid fa-list-check text-sky-600"></i>
              Daftar Evaluasi Tersimpan ({evaluasiList.length})
            </h3>

            <div className="space-y-3 max-h-[450px] overflow-y-auto pr-1">
              {evaluasiList.length === 0 ? (
                <p className="text-xs text-slate-400 italic text-center py-8">Belum ada evaluasi menyeluruh tersimpan.</p>
              ) : (
                evaluasiList.map((evalItem) => (
                  <div
                    key={evalItem.id}
                    className="p-4 bg-slate-50 rounded-xl border border-slate-200 hover:border-sky-300 transition space-y-2 cursor-pointer"
                    onClick={() => {
                      setSelectedSiswaEval(evalItem.siswaNama);
                      setSelectedMapelEval(evalItem.mapelNama);
                    }}
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-xs text-sky-900 bg-sky-100 px-2.5 py-0.5 rounded-md">
                          {evalItem.siswaNama}
                        </span>
                        <span className="text-xs text-slate-500 font-semibold">• {evalItem.mapelNama}</span>
                      </div>
                      <span className="text-[10px] text-slate-400">
                        {evalItem.updatedAt ? new Date(evalItem.updatedAt).toLocaleDateString('id-ID') : 'Terbaru'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 italic leading-relaxed line-clamp-3">
                      "{evalItem.ringkasan}"
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 2: Master Siswa */}
      {activeSubTab === 'siswa' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 bg-white rounded-xl p-6 border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider pb-3 border-b border-slate-100">
              Tambah Siswa Baru
            </h3>
            <form onSubmit={handleAddSiswa} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Nama Lengkap Siswa</label>
                <input
                  type="text"
                  required
                  placeholder="Ahmad Zaelani"
                  value={newSiswaNama}
                  onChange={(e) => setNewSiswaNama(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Tingkat Kelas</label>
                <select
                  value={newSiswaKelas}
                  onChange={(e) => setNewSiswaKelas(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-slate-50 focus:ring-2 focus:ring-sky-500 outline-none"
                >
                  <option value="Kelas 1 SD">Kelas 1 SD</option>
                  <option value="Kelas 2 SD">Kelas 2 SD</option>
                  <option value="Kelas 3 SD">Kelas 3 SD</option>
                  <option value="Kelas 4 SD">Kelas 4 SD</option>
                  <option value="Kelas 5 SD">Kelas 5 SD</option>
                  <option value="Kelas 6 SD">Kelas 6 SD</option>
                  <option value="Kelas 7 SMP">Kelas 7 SMP</option>
                  <option value="Kelas 8 SMP">Kelas 8 SMP</option>
                  <option value="Kelas 9 SMP">Kelas 9 SMP</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">No. HP / WA Orang Tua</label>
                <input
                  type="text"
                  placeholder="08123456789"
                  value={newSiswaHp}
                  onChange={(e) => setNewSiswaHp(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-lg text-xs shadow-xs transition cursor-pointer"
              >
                + Tambah Data Siswa
              </button>
            </form>
          </div>

          <div className="lg:col-span-8 bg-white rounded-xl p-6 border border-slate-200 shadow-xs">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider pb-3 border-b border-slate-100 mb-4">
              Daftar Siswa Terdaftar
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 border-b border-slate-200 font-bold uppercase">
                    <th className="py-2.5 px-3">No</th>
                    <th className="py-2.5 px-3">Nama Siswa</th>
                    <th className="py-2.5 px-3">Kelas</th>
                    <th className="py-2.5 px-3">No. HP Ortu</th>
                    <th className="py-2.5 px-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {siswaList.map((s, idx) => (
                    <tr key={s.id} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3 font-semibold text-slate-400">{idx + 1}</td>
                      <td className="py-2.5 px-3 font-bold text-slate-900">{s.nama}</td>
                      <td className="py-2.5 px-3 font-semibold text-sky-700">{s.kelas}</td>
                      <td className="py-2.5 px-3 text-slate-600">{s.noHpOrtu || '-'}</td>
                      <td className="py-2.5 px-3 text-right">
                        <button
                          onClick={() => handleDeleteSiswa(s.id, s.nama)}
                          className="text-rose-600 hover:text-rose-800 bg-rose-50 p-1.5 rounded cursor-pointer"
                        >
                          <i className="fa-solid fa-trash-can"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 3: Master Tutor */}
      {activeSubTab === 'tutor' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 bg-white rounded-xl p-6 border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider pb-3 border-b border-slate-100">
              Tambah Tutor Baru
            </h3>
            <form onSubmit={handleAddTutor} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Nama Tutor</label>
                <input
                  type="text"
                  required
                  placeholder="Kak Sarah"
                  value={newTutorNama}
                  onChange={(e) => setNewTutorNama(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Spesialisasi Mapel</label>
                <input
                  type="text"
                  placeholder="Matematika & IPAS SD"
                  value={newTutorSpesialisasi}
                  onChange={(e) => setNewTutorSpesialisasi(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">No. HP / WA</label>
                <input
                  type="text"
                  placeholder="085711223344"
                  value={newTutorHp}
                  onChange={(e) => setNewTutorHp(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-lg text-xs shadow-xs transition cursor-pointer"
              >
                + Tambah Data Tutor
              </button>
            </form>
          </div>

          <div className="lg:col-span-8 bg-white rounded-xl p-6 border border-slate-200 shadow-xs">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider pb-3 border-b border-slate-100 mb-4">
              Daftar Tutor Pengajar
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 border-b border-slate-200 font-bold uppercase">
                    <th className="py-2.5 px-3">No</th>
                    <th className="py-2.5 px-3">Nama Tutor</th>
                    <th className="py-2.5 px-3">Spesialisasi</th>
                    <th className="py-2.5 px-3">No. HP</th>
                    <th className="py-2.5 px-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {tutorList.map((t, idx) => (
                    <tr key={t.id} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3 font-semibold text-slate-400">{idx + 1}</td>
                      <td className="py-2.5 px-3 font-bold text-slate-900">{t.nama}</td>
                      <td className="py-2.5 px-3 text-slate-700">{t.spesialisasi}</td>
                      <td className="py-2.5 px-3 text-slate-600">{t.noHp || '-'}</td>
                      <td className="py-2.5 px-3 text-right">
                        <button
                          onClick={() => handleDeleteTutor(t.id, t.nama)}
                          className="text-rose-600 hover:text-rose-800 bg-rose-50 p-1.5 rounded cursor-pointer"
                        >
                          <i className="fa-solid fa-trash-can"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 4: Master Mapel */}
      {activeSubTab === 'mapel' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 bg-white rounded-xl p-6 border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider pb-3 border-b border-slate-100">
              Tambah Mata Pelajaran
            </h3>
            <form onSubmit={handleAddMapel} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Nama Mata Pelajaran</label>
                <input
                  type="text"
                  required
                  placeholder="Matematika"
                  value={newMapelNama}
                  onChange={(e) => setNewMapelNama(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Kode Singkatan</label>
                <input
                  type="text"
                  placeholder="MTK"
                  value={newMapelKode}
                  onChange={(e) => setNewMapelKode(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-lg text-xs shadow-xs transition cursor-pointer"
              >
                + Tambah Mapel
              </button>
            </form>
          </div>

          <div className="lg:col-span-8 bg-white rounded-xl p-6 border border-slate-200 shadow-xs">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider pb-3 border-b border-slate-100 mb-4">
              Daftar Mata Pelajaran
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 border-b border-slate-200 font-bold uppercase">
                    <th className="py-2.5 px-3">No</th>
                    <th className="py-2.5 px-3">Nama Mapel</th>
                    <th className="py-2.5 px-3">Kode</th>
                    <th className="py-2.5 px-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {mapelList.map((m, idx) => (
                    <tr key={m.id} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3 font-semibold text-slate-400">{idx + 1}</td>
                      <td className="py-2.5 px-3 font-bold text-slate-900">{m.nama}</td>
                      <td className="py-2.5 px-3 font-mono font-bold text-sky-600">{m.kode || '-'}</td>
                      <td className="py-2.5 px-3 text-right">
                        <button
                          onClick={() => handleDeleteMapel(m.id, m.nama)}
                          className="text-rose-600 hover:text-rose-800 bg-rose-50 p-1.5 rounded cursor-pointer"
                        >
                          <i className="fa-solid fa-trash-can"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
