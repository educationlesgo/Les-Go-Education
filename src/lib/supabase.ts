import { createClient, SupabaseClient } from '@supabase/supabase-js';
import {
  ProfileLembaga,
  Siswa,
  Tutor,
  Mapel,
  JurnalEntry,
  EvaluasiMenyeluruh,
  LKPDItem,
  CustomTab,
  RolePasswords
} from '../types';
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
} from '../data/initialData';

export const DEFAULT_SUPABASE_URL = 'https://wkdlaggzyrsdfqwcbzkq.supabase.co';
export const SUPABASE_KEY = 'YOUR_SUPABASE_ANON_KEY'; // Placeholder key

// Key names for LocalStorage fallback
const STORAGE_KEYS = {
  SUPABASE_CONFIG: 'lesgo_supabase_config',
  PROFILE: 'lesgo_profile',
  SISWA: 'lesgo_siswa',
  TUTOR: 'lesgo_tutor',
  MAPEL: 'lesgo_mapel',
  JURNAL: 'lesgo_jurnal',
  EVALUASI: 'lesgo_evaluasi',
  LKPD: 'lesgo_lkpd',
  CUSTOM_TABS: 'lesgo_custom_tabs',
  PASSWORDS: 'lesgo_passwords'
};

let supabaseClient: SupabaseClient | null = null;
let isConnectedToSupabase = false;

// Initialize Supabase Client dynamically
export function initSupabase(url: string = DEFAULT_SUPABASE_URL, key: string = SUPABASE_KEY): { client: SupabaseClient | null; isConnected: boolean } {
  if (!key || key === 'YOUR_SUPABASE_ANON_KEY' || key.trim() === '') {
    supabaseClient = null;
    isConnectedToSupabase = false;
    return { client: null, isConnected: false };
  }

  try {
    supabaseClient = createClient(url, key);
    isConnectedToSupabase = true;
    return { client: supabaseClient, isConnected: true };
  } catch (err) {
    console.warn('Supabase initialization failed, using LocalStorage fallback:', err);
    supabaseClient = null;
    isConnectedToSupabase = false;
    return { client: null, isConnected: false };
  }
}

export function getSupabaseStatus(): { isConnected: boolean; url: string; key: string } {
  const savedConfig = localStorage.getItem(STORAGE_KEYS.SUPABASE_CONFIG);
  let url = DEFAULT_SUPABASE_URL;
  let key = SUPABASE_KEY;
  if (savedConfig) {
    try {
      const parsed = JSON.parse(savedConfig);
      url = parsed.url || DEFAULT_SUPABASE_URL;
      key = parsed.key || SUPABASE_KEY;
    } catch (e) {
      // ignore
    }
  }
  return { isConnected: isConnectedToSupabase && key !== 'YOUR_SUPABASE_ANON_KEY', url, key };
}

// LocalStorage Helper Getters with Default Initial Data
export function getLocalData<T>(key: string, defaultValue: T): T {
  try {
    const data = localStorage.getItem(key);
    if (!data) {
      localStorage.setItem(key, JSON.stringify(defaultValue));
      return defaultValue;
    }
    return JSON.parse(data);
  } catch (e) {
    return defaultValue;
  }
}

export function setLocalData<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('LocalStorage write error:', e);
  }
}

// Data Repository API (Supabase with LocalStorage Fallback)

// 1. Profile
export async function fetchProfile(): Promise<ProfileLembaga> {
  const status = getSupabaseStatus();
  if (status.isConnected && supabaseClient) {
    try {
      const { data, error } = await supabaseClient.from('profile_lesgo').select('*').single();
      if (!error && data) return data as ProfileLembaga;
    } catch (e) {
      console.warn('Supabase profile fetch error, fallback to local:', e);
    }
  }
  return getLocalData<ProfileLembaga>(STORAGE_KEYS.PROFILE, INITIAL_PROFILE);
}

export async function saveProfile(profile: ProfileLembaga): Promise<ProfileLembaga> {
  setLocalData(STORAGE_KEYS.PROFILE, profile);
  const status = getSupabaseStatus();
  if (status.isConnected && supabaseClient) {
    try {
      await supabaseClient.from('profile_lesgo').upsert(profile);
    } catch (e) {
      console.warn('Supabase profile save error:', e);
    }
  }
  return profile;
}

// 2. Siswa
export async function fetchSiswa(): Promise<Siswa[]> {
  const status = getSupabaseStatus();
  if (status.isConnected && supabaseClient) {
    try {
      const { data, error } = await supabaseClient.from('siswa').select('*').order('nama');
      if (!error && data && data.length > 0) return data as Siswa[];
    } catch (e) {
      console.warn('Supabase siswa fetch error:', e);
    }
  }
  return getLocalData<Siswa[]>(STORAGE_KEYS.SISWA, INITIAL_SISWA);
}

export async function saveSiswaList(list: Siswa[]): Promise<void> {
  setLocalData(STORAGE_KEYS.SISWA, list);
  const status = getSupabaseStatus();
  if (status.isConnected && supabaseClient) {
    try {
      await supabaseClient.from('siswa').upsert(list);
    } catch (e) {
      console.warn('Supabase siswa save error:', e);
    }
  }
}

// 3. Tutor
export async function fetchTutor(): Promise<Tutor[]> {
  const status = getSupabaseStatus();
  if (status.isConnected && supabaseClient) {
    try {
      const { data, error } = await supabaseClient.from('tutor').select('*').order('nama');
      if (!error && data && data.length > 0) return data as Tutor[];
    } catch (e) {
      console.warn('Supabase tutor fetch error:', e);
    }
  }
  return getLocalData<Tutor[]>(STORAGE_KEYS.TUTOR, INITIAL_TUTOR);
}

export async function saveTutorList(list: Tutor[]): Promise<void> {
  setLocalData(STORAGE_KEYS.TUTOR, list);
  const status = getSupabaseStatus();
  if (status.isConnected && supabaseClient) {
    try {
      await supabaseClient.from('tutor').upsert(list);
    } catch (e) {
      console.warn('Supabase tutor save error:', e);
    }
  }
}

// 4. Mapel
export async function fetchMapel(): Promise<Mapel[]> {
  const status = getSupabaseStatus();
  if (status.isConnected && supabaseClient) {
    try {
      const { data, error } = await supabaseClient.from('mapel').select('*').order('nama');
      if (!error && data && data.length > 0) return data as Mapel[];
    } catch (e) {
      console.warn('Supabase mapel fetch error:', e);
    }
  }
  return getLocalData<Mapel[]>(STORAGE_KEYS.MAPEL, INITIAL_MAPEL);
}

export async function saveMapelList(list: Mapel[]): Promise<void> {
  setLocalData(STORAGE_KEYS.MAPEL, list);
  const status = getSupabaseStatus();
  if (status.isConnected && supabaseClient) {
    try {
      await supabaseClient.from('mapel').upsert(list);
    } catch (e) {
      console.warn('Supabase mapel save error:', e);
    }
  }
}

// 5. Jurnal Entries
export async function fetchJurnal(): Promise<JurnalEntry[]> {
  const status = getSupabaseStatus();
  if (status.isConnected && supabaseClient) {
    try {
      const { data, error } = await supabaseClient.from('jurnal').select('*').order('tanggal', { ascending: false });
      if (!error && data && data.length > 0) return data as JurnalEntry[];
    } catch (e) {
      console.warn('Supabase jurnal fetch error:', e);
    }
  }
  return getLocalData<JurnalEntry[]>(STORAGE_KEYS.JURNAL, INITIAL_JURNAL);
}

export async function saveJurnalEntry(entry: JurnalEntry): Promise<JurnalEntry[]> {
  const current = await fetchJurnal();
  const existingIdx = current.findIndex(j => j.id === entry.id);
  let updated: JurnalEntry[];
  if (existingIdx >= 0) {
    updated = [...current];
    updated[existingIdx] = entry;
  } else {
    updated = [entry, ...current];
  }
  setLocalData(STORAGE_KEYS.JURNAL, updated);

  const status = getSupabaseStatus();
  if (status.isConnected && supabaseClient) {
    try {
      await supabaseClient.from('jurnal').upsert(entry);
    } catch (e) {
      console.warn('Supabase jurnal save error:', e);
    }
  }
  return updated;
}

export async function deleteJurnalEntry(id: string): Promise<JurnalEntry[]> {
  const current = await fetchJurnal();
  const updated = current.filter(j => j.id !== id);
  setLocalData(STORAGE_KEYS.JURNAL, updated);

  const status = getSupabaseStatus();
  if (status.isConnected && supabaseClient) {
    try {
      await supabaseClient.from('jurnal').delete().eq('id', id);
    } catch (e) {
      console.warn('Supabase jurnal delete error:', e);
    }
  }
  return updated;
}

// 6. Evaluasi Menyeluruh
export async function fetchEvaluasi(): Promise<EvaluasiMenyeluruh[]> {
  const status = getSupabaseStatus();
  if (status.isConnected && supabaseClient) {
    try {
      const { data, error } = await supabaseClient.from('evaluasi').select('*');
      if (!error && data && data.length > 0) return data as EvaluasiMenyeluruh[];
    } catch (e) {
      console.warn('Supabase evaluasi fetch error:', e);
    }
  }
  return getLocalData<EvaluasiMenyeluruh[]>(STORAGE_KEYS.EVALUASI, INITIAL_EVALUASI);
}

export async function saveEvaluasi(entry: EvaluasiMenyeluruh): Promise<EvaluasiMenyeluruh[]> {
  const current = await fetchEvaluasi();
  const existingIdx = current.findIndex(
    e => e.siswaNama === entry.siswaNama && e.mapelNama === entry.mapelNama
  );
  let updated: EvaluasiMenyeluruh[];
  if (existingIdx >= 0) {
    updated = [...current];
    updated[existingIdx] = entry;
  } else {
    updated = [entry, ...current];
  }
  setLocalData(STORAGE_KEYS.EVALUASI, updated);

  const status = getSupabaseStatus();
  if (status.isConnected && supabaseClient) {
    try {
      await supabaseClient.from('evaluasi').upsert(entry);
    } catch (e) {
      console.warn('Supabase evaluasi save error:', e);
    }
  }
  return updated;
}

// 7. LKPD
export async function fetchLKPD(): Promise<LKPDItem[]> {
  const status = getSupabaseStatus();
  if (status.isConnected && supabaseClient) {
    try {
      const { data, error } = await supabaseClient.from('lkpd').select('*').order('createdAt', { ascending: false });
      if (!error && data && data.length > 0) return data as LKPDItem[];
    } catch (e) {
      console.warn('Supabase lkpd fetch error:', e);
    }
  }
  return getLocalData<LKPDItem[]>(STORAGE_KEYS.LKPD, INITIAL_LKPD);
}

export async function saveLKPD(item: LKPDItem): Promise<LKPDItem[]> {
  const current = await fetchLKPD();
  const updated = [item, ...current];
  setLocalData(STORAGE_KEYS.LKPD, updated);

  const status = getSupabaseStatus();
  if (status.isConnected && supabaseClient) {
    try {
      await supabaseClient.from('lkpd').insert(item);
    } catch (e) {
      console.warn('Supabase lkpd save error:', e);
    }
  }
  return updated;
}

export async function deleteLKPD(id: string): Promise<LKPDItem[]> {
  const current = await fetchLKPD();
  const updated = current.filter(item => item.id !== id);
  setLocalData(STORAGE_KEYS.LKPD, updated);

  const status = getSupabaseStatus();
  if (status.isConnected && supabaseClient) {
    try {
      await supabaseClient.from('lkpd').delete().eq('id', id);
    } catch (e) {
      console.warn('Supabase lkpd delete error:', e);
    }
  }
  return updated;
}

// 8. Custom Tabs
export async function fetchCustomTabs(): Promise<CustomTab[]> {
  return getLocalData<CustomTab[]>(STORAGE_KEYS.CUSTOM_TABS, INITIAL_CUSTOM_TABS);
}

export async function saveCustomTabs(tabs: CustomTab[]): Promise<void> {
  setLocalData(STORAGE_KEYS.CUSTOM_TABS, tabs);
}

// 9. Role Passwords
export function fetchRolePasswords(): RolePasswords {
  return getLocalData<RolePasswords>(STORAGE_KEYS.PASSWORDS, INITIAL_ROLE_PASSWORDS);
}

export function saveRolePasswords(passwords: RolePasswords): void {
  setLocalData(STORAGE_KEYS.PASSWORDS, passwords);
}

// 10. Save Supabase Configuration
export function saveSupabaseConfig(url: string, key: string): void {
  localStorage.setItem(STORAGE_KEYS.SUPABASE_CONFIG, JSON.stringify({ url, key }));
  initSupabase(url, key);
}
