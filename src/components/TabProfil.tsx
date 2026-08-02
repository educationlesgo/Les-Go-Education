import React, { useState } from 'react';
import { ProfileLembaga, UserRole } from '../types';

interface TabProfilProps {
  profile: ProfileLembaga;
  role: UserRole;
  onUpdateProfile: (newProfile: ProfileLembaga) => void;
}

export const TabProfil: React.FC<TabProfilProps> = ({ profile, role, onUpdateProfile }) => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [formData, setFormData] = useState<ProfileLembaga>(profile);

  const handleOpenEdit = () => {
    setFormData(profile);
    setIsEditModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(formData);
    setIsEditModalOpen(false);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-8">
      {/* Hero Header Banner */}
      <div className="bg-gradient-to-r from-sky-600 via-sky-500 to-sky-700 text-white rounded-2xl p-6 sm:p-8 shadow-md relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 opacity-10 pointer-events-none flex items-center pr-10">
          <i className="fa-solid fa-graduation-cap text-9xl"></i>
        </div>

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="inline-flex items-center gap-2 bg-sky-800/50 backdrop-blur-xs text-sky-100 text-xs font-semibold px-3 py-1 rounded-full mb-3 border border-sky-400/30">
              <i className="fa-solid fa-star text-amber-300"></i>
              Bimbingan Belajar & Privat SD - SMP
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{profile.nama}</h2>
            <p className="text-sky-100 text-sm sm:text-base mt-1 max-w-2xl font-medium opacity-95">
              {profile.tagline}
            </p>
          </div>

          {(role === 'admin' || role === 'tutor') && (
            <button
              onClick={handleOpenEdit}
              className="bg-white text-sky-700 hover:bg-sky-50 font-bold px-4 py-2 rounded-xl text-xs sm:text-sm shadow-md transition duration-150 flex items-center gap-2 cursor-pointer flex-shrink-0"
            >
              <i className="fa-solid fa-pen-to-square"></i>
              <span>Edit Profil Lembaga</span>
            </button>
          )}
        </div>
      </div>

      {/* Grid: Description & Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Main Content: Deskripsi & Visi Misi */}
        <div className="md:col-span-2 space-y-6">
          {/* Deskripsi */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-xs">
            <h3 className="text-base font-bold text-slate-800 mb-3 flex items-center gap-2 border-b border-slate-100 pb-2">
              <i className="fa-solid fa-circle-info text-sky-600"></i>
              Tentang Les Go Education
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
              {profile.deskripsi}
            </p>
          </div>

          {/* Visi & Misi */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-sky-50/60 rounded-xl p-5 border border-sky-100 shadow-xs">
              <div className="w-9 h-9 rounded-lg bg-sky-600 text-white flex items-center justify-center mb-3">
                <i className="fa-solid fa-compass text-base"></i>
              </div>
              <h4 className="text-sm font-bold text-sky-900 uppercase tracking-wide mb-2">Visi Lembaga</h4>
              <p className="text-xs text-slate-700 leading-relaxed font-medium">{profile.visi}</p>
            </div>

            <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 shadow-xs">
              <div className="w-9 h-9 rounded-lg bg-slate-800 text-white flex items-center justify-center mb-3">
                <i className="fa-solid fa-bullseye text-base"></i>
              </div>
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-2">Misi Utama</h4>
              <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-line font-medium">{profile.misi}</p>
            </div>
          </div>
        </div>

        {/* Sidebar Info: Alamat, Jam Operasional, Kontak */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-slate-800 border-b border-slate-100 pb-2 flex items-center gap-2">
              <i className="fa-solid fa-address-book text-sky-600"></i>
              Informasi Kontak
            </h3>

            {/* Alamat */}
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                <i className="fa-solid fa-location-dot text-sm"></i>
              </div>
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase">Alamat Pusat</p>
                <p className="text-xs text-slate-800 font-medium">{profile.alamat}</p>
              </div>
            </div>

            {/* Kontak Telepon */}
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                <i className="fa-solid fa-phone text-sm"></i>
              </div>
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase">Telepon / WhatsApp</p>
                <p className="text-xs text-slate-800 font-bold">{profile.telepon}</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                <i className="fa-solid fa-envelope text-sm"></i>
              </div>
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase">Email Resmi</p>
                <p className="text-xs text-slate-800 font-medium break-all">{profile.email}</p>
              </div>
            </div>

            {/* Jam Operasional */}
            <div className="flex items-start gap-3 pt-2 border-t border-slate-100">
              <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                <i className="fa-solid fa-clock text-sm"></i>
              </div>
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase">Jam Operasional</p>
                <p className="text-xs text-slate-800 font-bold">{profile.jamOperasional}</p>
              </div>
            </div>

            {/* Direct WhatsApp CTA Button */}
            <a
              href={`https://wa.me/${profile.telepon.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-xs transition cursor-pointer"
            >
              <i className="fa-brands fa-whatsapp text-base"></i>
              <span>Hubungi Admin via WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Edit Profil Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 my-8">
            <div className="flex justify-between items-center pb-4 border-b border-slate-200 mb-4">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <i className="fa-solid fa-pen-to-square text-sky-600"></i>
                Edit Profil Les Go Education
              </h3>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-xl font-bold p-1 cursor-pointer"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Nama Lembaga</label>
                <input
                  type="text"
                  required
                  value={formData.nama}
                  onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Tagline / Sub-judul</label>
                <input
                  type="text"
                  required
                  value={formData.tagline}
                  onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Deskripsi Ringkas</label>
                <textarea
                  rows={3}
                  required
                  value={formData.deskripsi}
                  onChange={(e) => setFormData({ ...formData, deskripsi: e.target.value })}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                ></textarea>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Visi</label>
                  <textarea
                    rows={3}
                    value={formData.visi}
                    onChange={(e) => setFormData({ ...formData, visi: e.target.value })}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                  ></textarea>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Misi</label>
                  <textarea
                    rows={3}
                    value={formData.misi}
                    onChange={(e) => setFormData({ ...formData, misi: e.target.value })}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                  ></textarea>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Alamat</label>
                  <input
                    type="text"
                    value={formData.alamat}
                    onChange={(e) => setFormData({ ...formData, alamat: e.target.value })}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Telepon / WA</label>
                  <input
                    type="text"
                    value={formData.telepon}
                    onChange={(e) => setFormData({ ...formData, telepon: e.target.value })}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Jam Operasional</label>
                  <input
                    type="text"
                    value={formData.jamOperasional}
                    onChange={(e) => setFormData({ ...formData, jamOperasional: e.target.value })}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 border border-slate-300 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-lg text-xs font-bold shadow-xs cursor-pointer"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
