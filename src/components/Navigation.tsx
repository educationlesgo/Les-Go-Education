import React from 'react';
import { UserRole, CustomTab } from '../types';

interface NavigationProps {
  activeTab: number | string;
  setActiveTab: (tabId: number | string) => void;
  role: UserRole;
  customTabs: CustomTab[];
  onOpenSwitchRole: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  setActiveTab,
  role,
  customTabs,
  onOpenSwitchRole
}) => {
  const tabs = [
    { id: 1, label: 'Profil', icon: 'fa-university', roleRequired: 'wali' },
    { id: 2, label: 'Portal Jurnal', icon: 'fa-book-open', roleRequired: 'tutor' },
    { id: 3, label: 'Evaluasi & Master', icon: 'fa-folder-open', roleRequired: 'tutor' },
    { id: 4, label: 'Laporan & Grafik', icon: 'fa-chart-line', roleRequired: 'wali' },
    { id: 5, label: 'Cetak Rapor A4', icon: 'fa-print', roleRequired: 'wali' },
    { id: 6, label: 'Bahan Ajar (LKPD)', icon: 'fa-file-pdf', roleRequired: 'wali' },
    { id: 7, label: 'Pengaturan & Access', icon: 'fa-sliders', roleRequired: 'admin' }
  ];

  const handleTabClick = (tabId: number | string, roleRequired: string) => {
    // Check role restriction
    if (roleRequired === 'admin' && role !== 'admin') {
      alert('Akses terbatas: Tab ini khusus untuk Administrator. Silakan ganti role ke Admin.');
      onOpenSwitchRole();
      return;
    }
    if (roleRequired === 'tutor' && role === 'wali') {
      alert('Akses terbatas: Tab ini memerlukan akses Tutor atau Admin. Silakan ganti role.');
      onOpenSwitchRole();
      return;
    }
    setActiveTab(tabId);
  };

  return (
    <nav className="bg-white border-b border-slate-200 shadow-xs px-3 sm:px-6 overflow-x-auto no-print flex-shrink-0">
      <div className="flex space-x-1 sm:space-x-4 min-w-max items-center h-12 text-xs sm:text-sm font-medium text-slate-600">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const isRestricted = (tab.roleRequired === 'admin' && role !== 'admin') ||
                             (tab.roleRequired === 'tutor' && role === 'wali');

          return (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id, tab.roleRequired)}
              className={`flex items-center space-x-2 px-3 py-3 border-b-2 transition duration-150 cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'border-sky-600 text-sky-600 font-bold bg-sky-50/50'
                  : 'border-transparent text-slate-600 hover:text-sky-600 hover:bg-slate-50'
              }`}
            >
              <i className={`fa-solid ${tab.icon} ${isActive ? 'text-sky-600' : 'text-slate-400'}`}></i>
              <span>{tab.label}</span>
              {isRestricted && (
                <i className="fa-solid fa-lock text-[10px] text-slate-300 ml-1" title="Akses terbatas"></i>
              )}
            </button>
          );
        })}

        {/* Custom Dynamic Tabs */}
        {customTabs.filter(ct => ct.isVisible).map((ct) => {
          const isActive = activeTab === ct.id;
          return (
            <button
              key={ct.id}
              onClick={() => setActiveTab(ct.id)}
              className={`flex items-center space-x-2 px-3 py-3 border-b-2 transition duration-150 cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'border-sky-600 text-sky-600 font-bold bg-sky-50/50'
                  : 'border-transparent text-slate-600 hover:text-sky-600 hover:bg-slate-50'
              }`}
            >
              <i className={`fa-solid ${ct.icon || 'fa-star'} ${isActive ? 'text-sky-600' : 'text-slate-400'}`}></i>
              <span>{ct.title}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
