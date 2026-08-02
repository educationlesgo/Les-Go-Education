import React from 'react';
import { UserRole } from '../types';

interface HeaderProps {
  role: UserRole;
  onOpenSwitchRole: () => void;
  isConnectedToSupabase: boolean;
}

export const Header: React.FC<HeaderProps> = ({ role, onOpenSwitchRole, isConnectedToSupabase }) => {
  const getRoleLabel = () => {
    switch (role) {
      case 'admin':
        return { label: 'Administrator', icon: 'fa-user-shield', bg: 'bg-purple-700 text-purple-100 border-purple-500' };
      case 'tutor':
        return { label: 'Tutor Les Go', icon: 'fa-chalkboard-teacher', bg: 'bg-amber-700 text-amber-100 border-amber-500' };
      default:
        return { label: 'Wali Siswa / Publik', icon: 'fa-user-group', bg: 'bg-sky-700 text-sky-100 border-sky-500' };
    }
  };

  const roleInfo = getRoleLabel();

  return (
    <header className="h-16 bg-sky-600 text-white flex items-center justify-between px-4 sm:px-6 shadow-md border-b border-sky-700 no-print flex-shrink-0">
      {/* Brand & Logo */}
      <div className="flex items-center space-x-3">
        <div className="bg-white p-2 rounded-lg shadow-sm flex items-center justify-center w-10 h-10">
          <i className="fa-solid fa-graduation-cap text-sky-600 text-xl"></i>
        </div>
        <div>
          <h1 className="font-bold text-lg sm:text-xl leading-tight tracking-tight flex items-center gap-2">
            Les Go Education
            <span className="hidden md:inline-block text-[10px] bg-sky-500/80 text-sky-5 px-2 py-0.5 rounded font-mono font-medium">
              v2.1 SPA
            </span>
          </h1>
          <p className="text-xs text-sky-100 opacity-90 hidden sm:block">
            Sistem Informasi, Jurnal Tutor, LKPD & Portal Rapor Siswa
          </p>
        </div>
      </div>

      {/* Role Badge & Switch Button */}
      <div className="flex items-center space-x-3">
        {/* DB Connection Indicator */}
        <div className="hidden lg:flex items-center text-[11px] bg-sky-700/60 px-2.5 py-1 rounded-full border border-sky-500/60 text-sky-100 space-x-1.5">
          <span className={`w-2 h-2 rounded-full ${isConnectedToSupabase ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`}></span>
          <span>{isConnectedToSupabase ? 'Cloud DB Realtime' : 'LocalStorage Mode'}</span>
        </div>

        {/* Current Role Pill */}
        <div className={`flex items-center rounded-full px-3 py-1 space-x-2 text-xs font-semibold border ${roleInfo.bg}`}>
          <i className={`fa-solid ${roleInfo.icon}`}></i>
          <span className="hidden xs:inline">{roleInfo.label}</span>
        </div>

        {/* Switch Role Button */}
        <button
          onClick={onOpenSwitchRole}
          className="text-xs bg-white text-sky-700 hover:bg-sky-50 font-bold px-3 py-1.5 rounded shadow-xs transition duration-150 flex items-center gap-1.5 cursor-pointer"
        >
          <i className="fa-solid fa-right-to-bracket text-sky-600"></i>
          <span>{role === 'wali' ? 'Masuk Role' : 'Ganti Role'}</span>
        </button>
      </div>
    </header>
  );
};
