import React, { useState } from 'react';
import { RolePasswords, CustomTab } from '../types';
import { saveSupabaseConfig, getSupabaseStatus } from '../lib/supabase';

interface TabAdminSettingsProps {
  passwords: RolePasswords;
  customTabs: CustomTab[];
  onSavePasswords: (newPasswords: RolePasswords) => void;
  onSaveCustomTabs: (newTabs: CustomTab[]) => void;
  onResetDataToDefault: () => void;
}

export const TabAdminSettings: React.FC<TabAdminSettingsProps> = ({
  passwords,
  customTabs,
  onSavePasswords,
  onSaveCustomTabs,
  onResetDataToDefault
}) => {
  // Password state
  const [adminPass, setAdminPass] = useState(passwords.admin);
  const [tutorPass, setTutorPass] = useState(passwords.tutor);

  // Supabase Config state
  const status = getSupabaseStatus();
  const [supaUrl, setSupaUrl] = useState(status.url);
  const [supaKey, setSupaKey] = useState(status.key);
  const [supaMsg, setSupaMsg] = useState('');

  // Custom Tab state
  const [newTabTitle, setNewTabTitle] = useState('');
  const [newTabIcon, setNewTabIcon] = useState('fa-calendar-days');
  const [newTabContent, setNewTabContent] = useState('');

  const handleSavePasswordsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminPass || !tutorPass) {
      alert('Kata sandi tidak boleh kosong.');
      return;
    }
    onSavePasswords({ admin: adminPass, tutor: tutorPass });
    alert('Kata sandi role Admin dan Tutor berhasil diperbarui!');
  };

  const handleSaveSupabaseConfigSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveSupabaseConfig(supaUrl.trim(), supaKey.trim());
    setSupaMsg('Konfigurasi Supabase berhasil disimpan! Inisialisasi dikirim ke database.');
    setTimeout(() => setSupaMsg(''), 4000);
  };

  const handleAddCustomTabSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTabTitle.trim()) return;

    const newTab: CustomTab = {
      id: 'ct-' + Date.now(),
      title: newTabTitle.trim(),
      icon: newTabIcon.trim() || 'fa-star',
      content: newTabContent.trim() || '<p>Konten tab baru</p>',
      isVisible: true
    };

    onSaveCustomTabs([...customTabs, newTab]);
    setNewTabTitle('');
    setNewTabContent('');
    alert(`Tab kustom "${newTab.title}" berhasil ditambahkan ke navbar!`);
  };

  const handleToggleTabVisibility = (id: string) => {
    const updated = customTabs.map((t) =>
      t.id === id ? { ...t, isVisible: !t.isVisible } : t
    );
    onSaveCustomTabs(updated);
  };

  const handleDeleteCustomTab = (id: string, title: string) => {
    if (confirm(`Hapus tab kustom "${title}"?`)) {
      onSaveCustomTabs(customTabs.filter((t) => t.id !== id));
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Banner */}
      <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <i className="fa-solid fa-sliders text-sky-600"></i>
            Pengaturan Tab & Akses Sistem (Khusus Admin)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Kelola kata sandi role, pendaftaran tab kustom dinamis, dan koneksi Supabase real-time
          </p>
        </div>
        <span className="bg-purple-100 text-purple-800 border border-purple-200 font-extrabold text-xs px-3 py-1 rounded-full">
          Super Administrator
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* SECTION 1: Ubah Kata Sandi Role */}
        <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider pb-3 border-b border-slate-100 flex items-center gap-2">
            <i className="fa-solid fa-key text-sky-600"></i>
            1. Ubah Kata Sandi Role
          </h3>

          <form onSubmit={handleSavePasswordsSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">
                Password Role Administrator (Default: admin123)
              </label>
              <div className="relative">
                <i className="fa-solid fa-user-shield absolute left-3 top-3 text-slate-400 text-xs"></i>
                <input
                  type="text"
                  required
                  value={adminPass}
                  onChange={(e) => setAdminPass(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg pl-8 pr-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 outline-none font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">
                Password Role Tutor (Default: tutor123)
              </label>
              <div className="relative">
                <i className="fa-solid fa-chalkboard-user absolute left-3 top-3 text-slate-400 text-xs"></i>
                <input
                  type="text"
                  required
                  value={tutorPass}
                  onChange={(e) => setTutorPass(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg pl-8 pr-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 outline-none font-mono"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl text-xs shadow-xs transition cursor-pointer flex items-center justify-center gap-2"
            >
              <i className="fa-solid fa-lock flex-shrink-0"></i>
              <span>Simpan Kata Sandi Baru</span>
            </button>
          </form>
        </div>

        {/* SECTION 2: Supabase Integration & Status */}
        <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider pb-3 border-b border-slate-100 flex items-center gap-2">
            <i className="fa-solid fa-database text-sky-600"></i>
            2. Integrasi Database Supabase JS Client v2
          </h3>

          <form onSubmit={handleSaveSupabaseConfigSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Project URL Supabase</label>
              <input
                type="text"
                required
                value={supaUrl}
                onChange={(e) => setSupaUrl(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-xs font-mono focus:ring-2 focus:ring-sky-500 outline-none bg-slate-50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">
                Supabase Anon API Key (SUPABASE_KEY)
              </label>
              <textarea
                rows={2}
                required
                value={supaKey}
                onChange={(e) => setSupaKey(e.target.value)}
                placeholder="YOUR_SUPABASE_ANON_KEY"
                className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-mono focus:ring-2 focus:ring-sky-500 outline-none"
              ></textarea>
            </div>

            {supaMsg && (
              <p className="text-xs font-bold text-emerald-700 bg-emerald-50 p-2.5 rounded-lg border border-emerald-200">
                <i className="fa-solid fa-circle-check mr-1.5"></i>
                {supaMsg}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-2.5 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-xl text-xs shadow-xs transition cursor-pointer flex items-center justify-center gap-2"
            >
              <i className="fa-solid fa-plug"></i>
              <span>Hubungkan / Simpan Supabase Key</span>
            </button>
          </form>
        </div>
      </div>

      {/* SECTION 3: Dynamic Custom Tabs Management */}
      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-xs space-y-6">
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider pb-3 border-b border-slate-100 flex items-center gap-2">
          <i className="fa-solid fa-folder-plus text-sky-600"></i>
          3. Tambah Tab Dinamis Kustom Ke Navbar
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Form Add Custom Tab */}
          <form onSubmit={handleAddCustomTabSubmit} className="lg:col-span-5 space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Judul Tab Baru</label>
              <input
                type="text"
                required
                placeholder="Contoh: Jadwal Les / Pengumuman"
                value={newTabTitle}
                onChange={(e) => setNewTabTitle(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Ikon FontAwesome (Class)</label>
              <input
                type="text"
                placeholder="fa-calendar-days"
                value={newTabIcon}
                onChange={(e) => setNewTabIcon(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 outline-none font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">
                Konten Halaman (HTML / Text)
              </label>
              <textarea
                rows={4}
                placeholder="<p>Tuliskan pengumuman atau konten tab kustom di sini...</p>"
                value={newTabContent}
                onChange={(e) => setNewTabContent(e.target.value)}
                className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-mono focus:ring-2 focus:ring-sky-500 outline-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-lg text-xs shadow-xs transition cursor-pointer"
            >
              + Tambah Tab Dinamis
            </button>
          </form>

          {/* List of Custom Tabs */}
          <div className="lg:col-span-7 space-y-3">
            <label className="block text-xs font-bold text-slate-600 uppercase mb-1">
              Daftar Tab Kustom Terdaftar ({customTabs.length})
            </label>

            {customTabs.length === 0 ? (
              <p className="text-xs text-slate-400 italic py-6 text-center border border-dashed rounded-lg">
                Belum ada tab kustom dinamis yang dibuat.
              </p>
            ) : (
              <div className="space-y-2 max-h-[300px] overflow-y-auto">
                {customTabs.map((ct) => (
                  <div
                    key={ct.id}
                    className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center font-bold">
                        <i className={`fa-solid ${ct.icon || 'fa-star'}`}></i>
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-800">{ct.title}</h4>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            ct.isVisible ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          {ct.isVisible ? 'Tampil di Navbar' : 'Tersembunyi'}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleToggleTabVisibility(ct.id)}
                        className={`px-2.5 py-1 rounded text-xs font-bold transition cursor-pointer ${
                          ct.isVisible ? 'bg-slate-200 hover:bg-slate-300 text-slate-700' : 'bg-emerald-600 text-white'
                        }`}
                      >
                        {ct.isVisible ? 'Sembunyikan' : 'Tampilkan'}
                      </button>

                      <button
                        onClick={() => handleDeleteCustomTab(ct.id, ct.title)}
                        className="p-1.5 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded text-xs font-bold cursor-pointer"
                      >
                        <i className="fa-solid fa-trash-can"></i>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Reset Data to Initial Dummy State Option */}
      <div className="bg-rose-50 border border-rose-200 rounded-xl p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h4 className="text-sm font-bold text-rose-900">Reset Data Ke Dummy Default</h4>
          <p className="text-xs text-rose-700">
            Kembalikan seluruh data jurnal, siswa, tutor, dan profile ke sampel dummy awal.
          </p>
        </div>
        <button
          onClick={() => {
            if (confirm('Apakah Anda yakin ingin mereset seluruh data ke data sampel awal?')) {
              onResetDataToDefault();
            }
          }}
          className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-lg text-xs shadow-xs cursor-pointer flex-shrink-0"
        >
          Reset Data Awal
        </button>
      </div>
    </div>
  );
};
