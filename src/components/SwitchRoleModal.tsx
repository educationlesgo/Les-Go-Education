import React, { useState } from 'react';
import { UserRole, RolePasswords } from '../types';

interface SwitchRoleModalProps {
  currentRole: UserRole;
  passwords: RolePasswords;
  onSelectRole: (role: UserRole) => void;
  onClose: () => void;
}

export const SwitchRoleModal: React.FC<SwitchRoleModalProps> = ({
  currentRole,
  passwords,
  onSelectRole,
  onClose
}) => {
  const [targetRole, setTargetRole] = useState<UserRole>(currentRole);
  const [enteredPass, setEnteredPass] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleConfirmSwitch = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (targetRole === 'wali') {
      onSelectRole('wali');
      onClose();
      return;
    }

    if (targetRole === 'tutor') {
      if (enteredPass === passwords.tutor) {
        onSelectRole('tutor');
        onClose();
      } else {
        setErrorMsg('Kata sandi Tutor salah. Silakan coba lagi (Default: tutor123).');
      }
      return;
    }

    if (targetRole === 'admin') {
      if (enteredPass === passwords.admin) {
        onSelectRole('admin');
        onClose();
      } else {
        setErrorMsg('Kata sandi Administrator salah. Silakan coba lagi (Default: admin123).');
      }
      return;
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
        <div className="flex justify-between items-center pb-3 border-b border-slate-200 mb-4">
          <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
            <i className="fa-solid fa-user-gear text-sky-600"></i>
            Pilih Akses Role Pengguna
          </h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 text-xl font-bold p-1 cursor-pointer"
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleConfirmSwitch} className="space-y-4">
          <div className="space-y-2">
            {/* Role 1: Wali Siswa / Publik */}
            <label
              onClick={() => {
                setTargetRole('wali');
                setErrorMsg('');
              }}
              className={`flex items-center justify-between p-3.5 rounded-xl border-2 cursor-pointer transition ${
                targetRole === 'wali'
                  ? 'border-sky-600 bg-sky-50/60 font-bold'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center font-bold">
                  <i className="fa-solid fa-user-group"></i>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800">Wali Siswa / Publik</p>
                  <p className="text-[10px] text-slate-500">Akses Laporan Siswa, Cetak Rapor & LKPD</p>
                </div>
              </div>
              <input
                type="radio"
                name="role"
                checked={targetRole === 'wali'}
                onChange={() => setTargetRole('wali')}
                className="accent-sky-600"
              />
            </label>

            {/* Role 2: Tutor */}
            <label
              onClick={() => {
                setTargetRole('tutor');
                setErrorMsg('');
              }}
              className={`flex items-center justify-between p-3.5 rounded-xl border-2 cursor-pointer transition ${
                targetRole === 'tutor'
                  ? 'border-amber-600 bg-amber-50/60 font-bold'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                  <i className="fa-solid fa-chalkboard-teacher"></i>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800">Tutor Pengajar</p>
                  <p className="text-[10px] text-slate-500">Input Jurnal, Evaluasi & LKPD</p>
                </div>
              </div>
              <input
                type="radio"
                name="role"
                checked={targetRole === 'tutor'}
                onChange={() => setTargetRole('tutor')}
                className="accent-amber-600"
              />
            </label>

            {/* Role 3: Admin */}
            <label
              onClick={() => {
                setTargetRole('admin');
                setErrorMsg('');
              }}
              className={`flex items-center justify-between p-3.5 rounded-xl border-2 cursor-pointer transition ${
                targetRole === 'admin'
                  ? 'border-purple-600 bg-purple-50/60 font-bold'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-800 flex items-center justify-center font-bold">
                  <i className="fa-solid fa-user-shield"></i>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800">Administrator</p>
                  <p className="text-[10px] text-slate-500">Akses Penuh Master Data, Pengaturan & DB</p>
                </div>
              </div>
              <input
                type="radio"
                name="role"
                checked={targetRole === 'admin'}
                onChange={() => setTargetRole('admin')}
                className="accent-purple-600"
              />
            </label>
          </div>

          {/* Password Input for Tutor or Admin */}
          {targetRole !== 'wali' && (
            <div className="pt-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Kata Sandi Access ({targetRole === 'tutor' ? 'Tutor' : 'Admin'}):
              </label>
              <input
                type="password"
                required
                placeholder={targetRole === 'admin' ? 'Default: admin123' : 'Default: tutor123'}
                value={enteredPass}
                onChange={(e) => setEnteredPass(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
              />
            </div>
          )}

          {errorMsg && (
            <p className="text-xs font-bold text-rose-600 bg-rose-50 p-2.5 rounded-lg border border-rose-200">
              <i className="fa-solid fa-circle-exclamation mr-1"></i>
              {errorMsg}
            </p>
          )}

          <div className="flex justify-end space-x-3 pt-3 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-slate-300 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-lg text-xs font-bold shadow-xs cursor-pointer"
            >
              Masuk Role
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
