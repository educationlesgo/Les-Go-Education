import React, { useState } from 'react';
import { LKPDItem, Mapel, UserRole } from '../types';

interface TabLKPDProps {
  lkpdList: LKPDItem[];
  mapelList: Mapel[];
  role: UserRole;
  onAddLKPD: (item: LKPDItem) => void;
  onDeleteLKPD: (id: string) => void;
}

export const TabLKPD: React.FC<TabLKPDProps> = ({
  lkpdList,
  mapelList,
  role,
  onAddLKPD,
  onDeleteLKPD
}) => {
  // Filter states
  const [filterKelas, setFilterKelas] = useState('ALL');
  const [filterMapel, setFilterMapel] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Preview Modal state
  const [previewFileId, setPreviewFileId] = useState<string | null>(null);
  const [previewTitle, setPreviewTitle] = useState('');

  // Add LKPD Modal state for Admin/Tutor
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newJudul, setNewJudul] = useState('');
  const [newKelas, setNewKelas] = useState('Kelas 5 SD');
  const [newMapelNama, setNewMapelNama] = useState(mapelList[0]?.nama || 'Matematika');
  const [newDeskripsi, setNewDeskripsi] = useState('');
  const [newDriveFileId, setNewDriveFileId] = useState('');

  const filteredLKPD = lkpdList.filter((item) => {
    const matchKelas = filterKelas === 'ALL' || item.kelas === filterKelas;
    const matchMapel = filterMapel === 'ALL' || item.mapelNama === filterMapel;
    const matchSearch =
      item.judul.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.deskripsi.toLowerCase().includes(searchQuery.toLowerCase());
    return matchKelas && matchMapel && matchSearch;
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newJudul.trim() || !newDriveFileId.trim()) {
      alert('Silakan isi Judul dan Google Drive File ID.');
      return;
    }

    const newItem: LKPDItem = {
      id: 'lkpd-' + Date.now(),
      judul: newJudul.trim(),
      kelas: newKelas,
      mapelNama: newMapelNama,
      deskripsi: newDeskripsi.trim(),
      driveFileId: newDriveFileId.trim(),
      createdAt: new Date().toISOString().split('T')[0]
    };

    onAddLKPD(newItem);
    setIsAddModalOpen(false);

    // Reset
    setNewJudul('');
    setNewDeskripsi('');
    setNewDriveFileId('');
    alert('LKPD Bahan Ajar baru berhasil diterbitkan!');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-8">
      {/* Top Banner & Action */}
      <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <i className="fa-solid fa-file-pdf text-sky-600"></i>
            Bahan Ajar & LKPD (Lembar Kerja Peserta Didik)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Akses modul latihan, lembar kerja siswa, dan materi bimbingan interaktif
          </p>
        </div>

        {(role === 'admin' || role === 'tutor') && (
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-sky-600 hover:bg-sky-700 text-white font-bold px-4 py-2 rounded-xl text-xs sm:text-sm shadow-md transition flex items-center gap-2 cursor-pointer flex-shrink-0"
          >
            <i className="fa-solid fa-plus"></i>
            <span>Upload LKPD Baru</span>
          </button>
        )}
      </div>

      {/* Top Filters Bar */}
      <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Dropdown Kelas */}
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Filter Tingkat Kelas</label>
          <select
            value={filterKelas}
            onChange={(e) => setFilterKelas(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-xs font-bold bg-slate-50 focus:ring-2 focus:ring-sky-500 outline-none"
          >
            <option value="ALL">Semua Kelas</option>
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

        {/* Dropdown Mapel */}
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Filter Mata Pelajaran</label>
          <select
            value={filterMapel}
            onChange={(e) => setFilterMapel(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-xs font-bold bg-slate-50 focus:ring-2 focus:ring-sky-500 outline-none"
          >
            <option value="ALL">Semua Mata Pelajaran</option>
            {mapelList.map((m) => (
              <option key={m.id} value={m.nama}>
                {m.nama}
              </option>
            ))}
          </select>
        </div>

        {/* Input Search */}
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Cari Topik / Judul LKPD</label>
          <div className="relative">
            <i className="fa-solid fa-magnifying-glass absolute left-3 top-2.5 text-slate-400 text-xs"></i>
            <input
              type="text"
              placeholder="Ketik topik atau nama modul..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full border border-slate-300 rounded-lg pl-8 pr-3 py-1.5 text-xs focus:ring-2 focus:ring-sky-500 outline-none"
            />
          </div>
        </div>
      </div>

      {/* Grid Card LKPD */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLKPD.length === 0 ? (
          <div className="col-span-full bg-white rounded-xl p-12 text-center border border-slate-200 text-slate-400">
            <i className="fa-solid fa-folder-open text-5xl mb-3 block"></i>
            <p className="text-sm font-bold">Tidak ada bahan ajar LKPD yang ditemukan</p>
            <p className="text-xs text-slate-400 mt-1">Coba sesuaikan filter kelas atau kata kunci pencarian Anda.</p>
          </div>
        ) : (
          filteredLKPD.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl border border-slate-200 shadow-xs hover:shadow-md transition duration-200 flex flex-col justify-between p-5 relative group"
            >
              <div>
                {/* Badges */}
                <div className="flex items-center space-x-2 mb-3">
                  <span className="bg-sky-100 text-sky-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-sky-200">
                    {item.kelas}
                  </span>
                  <span className="bg-slate-100 text-slate-700 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-slate-200">
                    {item.mapelNama}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-sky-700 transition line-clamp-2 mb-2">
                  {item.judul}
                </h3>

                {/* Description */}
                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-4">
                  {item.deskripsi}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                {/* Buka Online */}
                <button
                  onClick={() => {
                    setPreviewFileId(item.driveFileId);
                    setPreviewTitle(item.judul);
                  }}
                  className="flex-1 py-1.5 px-3 bg-sky-50 hover:bg-sky-100 text-sky-700 font-bold rounded-lg text-xs border border-sky-200 transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <i className="fa-solid fa-eye text-sky-600"></i>
                  <span>Buka Online</span>
                </button>

                {/* Direct Download */}
                <a
                  href={`https://drive.google.com/uc?export=download&id=${item.driveFileId}`}
                  target="_blank"
                  rel="noreferrer"
                  className="py-1.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs shadow-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
                  title="Unduh File LKPD"
                >
                  <i className="fa-solid fa-download"></i>
                  <span className="hidden sm:inline">Unduh</span>
                </a>

                {/* Delete button for Admin/Tutor */}
                {(role === 'admin' || role === 'tutor') && (
                  <button
                    onClick={() => {
                      if (confirm(`Hapus LKPD "${item.judul}"?`)) {
                        onDeleteLKPD(item.id);
                      }
                    }}
                    className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg text-xs font-bold transition cursor-pointer"
                    title="Hapus LKPD"
                  >
                    <i className="fa-solid fa-trash-can"></i>
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* MODAL PREVIEW PDF (Google Drive Iframe) */}
      {previewFileId && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full h-[85vh] p-4 flex flex-col shadow-2xl border border-slate-200">
            <div className="flex justify-between items-center pb-3 border-b border-slate-200 mb-3 px-2">
              <h3 className="text-sm sm:text-base font-bold text-slate-800 line-clamp-1 flex items-center gap-2">
                <i className="fa-solid fa-file-pdf text-rose-600"></i>
                Preview LKPD: {previewTitle}
              </h3>

              <div className="flex items-center space-x-2">
                <a
                  href={`https://drive.google.com/uc?export=download&id=${previewFileId}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <i className="fa-solid fa-download"></i>
                  <span>Unduh</span>
                </a>

                <button
                  onClick={() => setPreviewFileId(null)}
                  className="text-slate-400 hover:text-slate-600 text-2xl font-bold p-1 cursor-pointer leading-none"
                >
                  &times;
                </button>
              </div>
            </div>

            <div className="flex-1 w-full bg-slate-100 rounded-xl overflow-hidden border border-slate-200 relative">
              <iframe
                src={`https://drive.google.com/file/d/${previewFileId}/preview`}
                title="Google Drive Preview"
                className="w-full h-full border-none"
                allow="autoplay"
              ></iframe>
            </div>
          </div>
        </div>
      )}

      {/* MODAL ADD LKPD (For Admin/Tutor) */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 my-8">
            <div className="flex justify-between items-center pb-3 border-b border-slate-200 mb-4">
              <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
                <i className="fa-solid fa-cloud-arrow-up text-sky-600"></i>
                Upload LKPD / Bahan Ajar Baru
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-xl font-bold p-1 cursor-pointer"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Judul LKPD Modul</label>
                <input
                  type="text"
                  required
                  placeholder="Lembar Kerja Matematika: Pecahan & Desimal"
                  value={newJudul}
                  onChange={(e) => setNewJudul(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Tingkat Kelas</label>
                  <select
                    value={newKelas}
                    onChange={(e) => setNewKelas(e.target.value)}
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
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Mata Pelajaran</label>
                  <select
                    value={newMapelNama}
                    onChange={(e) => setNewMapelNama(e.target.value)}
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
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Deskripsi Singkat</label>
                <textarea
                  rows={3}
                  placeholder="Modul latihan soal pecahan biasa, desimal, dan persentase..."
                  value={newDeskripsi}
                  onChange={(e) => setNewDeskripsi(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">
                  Google Drive File ID
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: 1B2c3D4e5F6g7H8i9J0kL"
                  value={newDriveFileId}
                  onChange={(e) => setNewDriveFileId(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm font-mono focus:ring-2 focus:ring-sky-500 outline-none"
                />
                <p className="text-[10px] text-slate-400 mt-1">
                  ID dari link Google Drive: drive.google.com/file/d/<strong>[FILE_ID]</strong>/view
                </p>
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 border border-slate-300 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-lg text-xs font-bold shadow-xs cursor-pointer"
                >
                  Terbitkan LKPD
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
