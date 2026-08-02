import React, { useState, useEffect } from 'react';
import {
  ProfileLembaga,
  Siswa,
  Tutor,
  Mapel,
  JurnalEntry,
  EvaluasiMenyeluruh,
  LKPDItem,
  CustomTab,
  RolePasswords,
  UserRole
} from './types';
import {
  initSupabase,
  getSupabaseStatus,
  fetchProfile,
  saveProfile,
  fetchSiswa,
  saveSiswaList,
  fetchTutor,
  saveTutorList,
  fetchMapel,
  saveMapelList,
  fetchJurnal,
  saveJurnalEntry,
  deleteJurnalEntry,
  fetchEvaluasi,
  saveEvaluasi,
  fetchLKPD,
  saveLKPD,
  deleteLKPD,
  fetchCustomTabs,
  saveCustomTabs,
  fetchRolePasswords,
  saveRolePasswords
} from './lib/supabase';
import {
  INITIAL_PROFILE,
  INITIAL_SISWA,
  INITIAL_TUTOR,
  INITIAL_MAPEL,
  INITIAL_JURNAL,
  INITIAL_EVALUASI,
  INITIAL_LKPD,
  INITIAL_CUSTOM_TABS,
  INITIAL_ROLE_PASSWORDS
} from './data/initialData';

import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { TabProfil } from './components/TabProfil';
import { TabJurnal } from './components/TabJurnal';
import { TabEvaluasiMaster } from './components/TabEvaluasiMaster';
import { TabLaporan } from './components/TabLaporan';
import { TabCetakRapor } from './components/TabCetakRapor';
import { TabLKPD } from './components/TabLKPD';
import { TabAdminSettings } from './components/TabAdminSettings';
import { SwitchRoleModal } from './components/SwitchRoleModal';

export default function App() {
  // Global State
  const [activeTab, setActiveTab] = useState<number | string>(1);
  const [role, setRole] = useState<UserRole>('wali');
  const [isSwitchRoleOpen, setIsSwitchRoleOpen] = useState(false);
  const [isConnectedToSupabase, setIsConnectedToSupabase] = useState(false);

  // Entities state
  const [profile, setProfile] = useState<ProfileLembaga>(INITIAL_PROFILE);
  const [siswaList, setSiswaList] = useState<Siswa[]>(INITIAL_SISWA);
  const [tutorList, setTutorList] = useState<Tutor[]>(INITIAL_TUTOR);
  const [mapelList, setMapelList] = useState<Mapel[]>(INITIAL_MAPEL);
  const [jurnalList, setJurnalList] = useState<JurnalEntry[]>(INITIAL_JURNAL);
  const [evaluasiList, setEvaluasiList] = useState<EvaluasiMenyeluruh[]>(INITIAL_EVALUASI);
  const [lkpdList, setLkpdList] = useState<LKPDItem[]>(INITIAL_LKPD);
  const [customTabs, setCustomTabs] = useState<CustomTab[]>(INITIAL_CUSTOM_TABS);
  const [passwords, setPasswords] = useState<RolePasswords>(INITIAL_ROLE_PASSWORDS);

  // Initialize Data on Mount
  useEffect(() => {
    const status = getSupabaseStatus();
    const initRes = initSupabase(status.url, status.key);
    setIsConnectedToSupabase(initRes.isConnected);

    async function loadData() {
      try {
        const p = await fetchProfile();
        setProfile(p);
        const s = await fetchSiswa();
        setSiswaList(s);
        const t = await fetchTutor();
        setTutorList(t);
        const m = await fetchMapel();
        setMapelList(m);
        const j = await fetchJurnal();
        setJurnalList(j);
        const e = await fetchEvaluasi();
        setEvaluasiList(e);
        const l = await fetchLKPD();
        setLkpdList(l);
        const ct = await fetchCustomTabs();
        setCustomTabs(ct);
        const pass = fetchRolePasswords();
        setPasswords(pass);
      } catch (err) {
        console.warn('Error loading initial state:', err);
      }
    }

    loadData();
  }, []);

  // Handlers
  const handleUpdateProfile = async (newProfile: ProfileLembaga) => {
    setProfile(newProfile);
    await saveProfile(newProfile);
  };

  const handleAddJurnal = async (entry: JurnalEntry) => {
    const updated = await saveJurnalEntry(entry);
    setJurnalList(updated);
  };

  const handleDeleteJurnal = async (id: string) => {
    const updated = await deleteJurnalEntry(id);
    setJurnalList(updated);
  };

  const handleSaveEvaluasi = async (entry: EvaluasiMenyeluruh) => {
    const updated = await saveEvaluasi(entry);
    setEvaluasiList(updated);
  };

  const handleSaveSiswaList = async (list: Siswa[]) => {
    setSiswaList(list);
    await saveSiswaList(list);
  };

  const handleSaveTutorList = async (list: Tutor[]) => {
    setTutorList(list);
    await saveTutorList(list);
  };

  const handleSaveMapelList = async (list: Mapel[]) => {
    setMapelList(list);
    await saveMapelList(list);
  };

  const handleAddLKPD = async (item: LKPDItem) => {
    const updated = await saveLKPD(item);
    setLkpdList(updated);
  };

  const handleDeleteLKPD = async (id: string) => {
    const updated = await deleteLKPD(id);
    setLkpdList(updated);
  };

  const handleSavePasswords = (newPasswords: RolePasswords) => {
    setPasswords(newPasswords);
    saveRolePasswords(newPasswords);
  };

  const handleSaveCustomTabs = async (tabs: CustomTab[]) => {
    setCustomTabs(tabs);
    await saveCustomTabs(tabs);
  };

  const handleResetDataToDefault = () => {
    localStorage.clear();
    setProfile(INITIAL_PROFILE);
    setSiswaList(INITIAL_SISWA);
    setTutorList(INITIAL_TUTOR);
    setMapelList(INITIAL_MAPEL);
    setJurnalList(INITIAL_JURNAL);
    setEvaluasiList(INITIAL_EVALUASI);
    setLkpdList(INITIAL_LKPD);
    setCustomTabs(INITIAL_CUSTOM_TABS);
    setPasswords(INITIAL_ROLE_PASSWORDS);
    alert('Data berhasil di-reset ke data sampel awal.');
  };

  // Find active custom tab if any
  const activeCustomTabObj = customTabs.find((ct) => ct.id === activeTab);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 antialiased selection:bg-sky-100 selection:text-sky-800">
      {/* Header Bar */}
      <Header
        role={role}
        onOpenSwitchRole={() => setIsSwitchRoleOpen(true)}
        isConnectedToSupabase={isConnectedToSupabase}
      />

      {/* Navigation Tabs Bar */}
      <Navigation
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        role={role}
        customTabs={customTabs}
        onOpenSwitchRole={() => setIsSwitchRoleOpen(true)}
      />

      {/* Main View Area */}
      <main className="flex-1 p-4 sm:p-6 overflow-y-auto">
        {/* TAB 1: Profil */}
        {activeTab === 1 && (
          <TabProfil
            profile={profile}
            role={role}
            onUpdateProfile={handleUpdateProfile}
          />
        )}

        {/* TAB 2: Portal Jurnal */}
        {activeTab === 2 && (
          <TabJurnal
            jurnalList={jurnalList}
            siswaList={siswaList}
            tutorList={tutorList}
            mapelList={mapelList}
            onAddJurnal={handleAddJurnal}
            onDeleteJurnal={handleDeleteJurnal}
          />
        )}

        {/* TAB 3: Evaluasi & Master */}
        {activeTab === 3 && (
          <TabEvaluasiMaster
            evaluasiList={evaluasiList}
            siswaList={siswaList}
            tutorList={tutorList}
            mapelList={mapelList}
            role={role}
            onSaveEvaluasi={handleSaveEvaluasi}
            onSaveSiswaList={handleSaveSiswaList}
            onSaveTutorList={handleSaveTutorList}
            onSaveMapelList={handleSaveMapelList}
          />
        )}

        {/* TAB 4: Laporan & Grafik */}
        {activeTab === 4 && (
          <TabLaporan
            jurnalList={jurnalList}
            siswaList={siswaList}
            mapelList={mapelList}
            evaluasiList={evaluasiList}
          />
        )}

        {/* TAB 5: Cetak Rapor A4 */}
        {activeTab === 5 && (
          <TabCetakRapor
            profile={profile}
            siswaList={siswaList}
            jurnalList={jurnalList}
            evaluasiList={evaluasiList}
          />
        )}

        {/* TAB 6: Bahan Ajar (LKPD) */}
        {activeTab === 6 && (
          <TabLKPD
            lkpdList={lkpdList}
            mapelList={mapelList}
            role={role}
            onAddLKPD={handleAddLKPD}
            onDeleteLKPD={handleDeleteLKPD}
          />
        )}

        {/* TAB 7: Pengaturan & Access */}
        {activeTab === 7 && (
          <TabAdminSettings
            passwords={passwords}
            customTabs={customTabs}
            onSavePasswords={handleSavePasswords}
            onSaveCustomTabs={handleSaveCustomTabs}
            onResetDataToDefault={handleResetDataToDefault}
          />
        )}

        {/* DYNAMIC CUSTOM TAB VIEW */}
        {activeCustomTabObj && (
          <div className="max-w-5xl mx-auto space-y-6">
            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-xs">
              <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
                <i className={`fa-solid ${activeCustomTabObj.icon || 'fa-star'} text-sky-600`}></i>
                {activeCustomTabObj.title}
              </h2>

              <div
                className="prose prose-slate max-w-none text-slate-700 text-sm leading-relaxed"
                dangerouslySetInnerHTML={{ __html: activeCustomTabObj.content }}
              />
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-3 px-6 text-xs text-slate-500 no-print flex flex-col sm:flex-row justify-between items-center gap-2">
        <div className="flex items-center space-x-2">
          <i className="fa-solid fa-graduation-cap text-sky-600"></i>
          <span className="font-bold text-slate-700">Les Go Education</span>
          <span>© 2026 • Sistem Informasi Terpadu</span>
        </div>

        <div className="flex items-center space-x-4">
          <span className="text-[11px] font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-600">
            Role: <strong className="uppercase text-sky-700">{role}</strong>
          </span>
          <div className="flex items-center space-x-1.5 text-[11px]">
            <span
              className={`w-2 h-2 rounded-full ${
                isConnectedToSupabase ? 'bg-emerald-500' : 'bg-amber-500'
              }`}
            ></span>
            <span>{isConnectedToSupabase ? 'Database Realtime Active' : 'Offline / LocalStorage'}</span>
          </div>
        </div>
      </footer>

      {/* Modal Switch Role */}
      {isSwitchRoleOpen && (
        <SwitchRoleModal
          currentRole={role}
          passwords={passwords}
          onSelectRole={(r) => setRole(r)}
          onClose={() => setIsSwitchRoleOpen(false)}
        />
      )}
    </div>
  );
}
