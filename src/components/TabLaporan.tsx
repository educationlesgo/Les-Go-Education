import React, { useState, useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { JurnalEntry, Siswa, Mapel, EvaluasiMenyeluruh } from '../types';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface TabLaporanProps {
  jurnalList: JurnalEntry[];
  siswaList: Siswa[];
  mapelList: Mapel[];
  evaluasiList: EvaluasiMenyeluruh[];
}

export const TabLaporan: React.FC<TabLaporanProps> = ({
  jurnalList,
  siswaList,
  mapelList,
  evaluasiList
}) => {
  const [selectedSiswa, setSelectedSiswa] = useState<string>(siswaList[0]?.nama || '');
  const [selectedMapel, setSelectedMapel] = useState<string>('ALL');
  const [selectedTopikFilter, setSelectedTopikFilter] = useState<string>('ALL');

  // Filter journals for selected student and selected mapel
  const studentJournals = useMemo(() => {
    return jurnalList
      .filter((j) => {
        const matchStudent = j.siswaNama === selectedSiswa;
        const matchMapel = selectedMapel === 'ALL' || j.mapelNama === selectedMapel;
        const matchTopik = selectedTopikFilter === 'ALL' || j.topik === selectedTopikFilter;
        return matchStudent && matchMapel && matchTopik;
      })
      .sort((a, b) => new Date(a.tanggal).getTime() - new Date(b.tanggal).getTime());
  }, [jurnalList, selectedSiswa, selectedMapel, selectedTopikFilter]);

  // Extract unique topics for dropdown filter
  const availableTopiks = useMemo(() => {
    const list = jurnalList
      .filter((j) => j.siswaNama === selectedSiswa && (selectedMapel === 'ALL' || j.mapelNama === selectedMapel))
      .map((j) => j.topik);
    return Array.from(new Set(list));
  }, [jurnalList, selectedSiswa, selectedMapel]);

  // Find active student object
  const activeSiswaObj = siswaList.find((s) => s.nama === selectedSiswa);

  // Find active tutor overall summary narrative
  const activeSummaryObj = evaluasiList.find((e) => {
    const matchS = e.siswaNama === selectedSiswa;
    const matchM = selectedMapel === 'ALL' ? true : e.mapelNama === selectedMapel;
    return matchS && matchM;
  });

  // Calculate statistics
  const totalSesi = studentJournals.length;
  const avgScore = totalSesi > 0
    ? (studentJournals.reduce((acc, curr) => acc + curr.skor, 0) / totalSesi).toFixed(1)
    : '0';
  const highestScore = totalSesi > 0
    ? Math.max(...studentJournals.map((j) => j.skor))
    : 0;

  // Prepare Chart.js Dataset per topic or overall line
  // Group journals by topic for multi-line view if selectedMapel is set
  const chartData = useMemo(() => {
    if (studentJournals.length === 0) {
      return {
        labels: ['Tidak ada data'],
        datasets: []
      };
    }

    // Chart labels: Date + Topik
    const labels = studentJournals.map((j) => {
      const parts = j.tanggal.split('-');
      const formattedDate = `${parts[2]}/${parts[1]}`;
      return `${formattedDate} (${j.topik})`;
    });

    const scores = studentJournals.map((j) => j.skor);

    return {
      labels,
      datasets: [
        {
          label: `Perkembangan Nilai - ${selectedSiswa}`,
          data: scores,
          borderColor: '#0284c7', // Sky Blue 600
          backgroundColor: 'rgba(2, 132, 199, 0.1)',
          fill: true,
          tension: 0.35,
          pointRadius: 6,
          pointHoverRadius: 8,
          pointBackgroundColor: '#0284c7',
          pointBorderColor: '#ffffff',
          pointBorderWidth: 2
        }
      ]
    };
  }, [studentJournals, selectedSiswa]);

  const chartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          font: { family: 'Plus Jakarta Sans', size: 12, weight: 'bold' }
        }
      },
      tooltip: {
        backgroundColor: '#0f172a',
        titleFont: { family: 'Plus Jakarta Sans', size: 12, weight: 'bold' },
        bodyFont: { family: 'Plus Jakarta Sans', size: 12 },
        padding: 10,
        displayColors: false,
        callbacks: {
          label: (context) => `Skor Pemahaman: ${context.parsed.y} / 100`
        }
      }
    },
    scales: {
      y: {
        min: 0,
        max: 100,
        ticks: {
          stepSize: 20,
          font: { family: 'Plus Jakarta Sans', size: 11 }
        },
        grid: {
          color: '#e2e8f0'
        }
      },
      x: {
        ticks: {
          font: { family: 'Plus Jakarta Sans', size: 10 },
          maxRotation: 45,
          minRotation: 0
        },
        grid: {
          display: false
        }
      }
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-8">
      {/* Top Filter Bar */}
      <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <i className="fa-solid fa-chart-line text-sky-600"></i>
            Laporan Perkembangan & Grafik Siswa
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Akses bebas wali siswa untuk melihat grafik nilai, riwayat sesi, dan narasi evaluasi tutor
          </p>
        </div>

        {/* Dropdowns Selector */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Siswa Selector */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-0.5">Pilih Siswa</label>
            <select
              value={selectedSiswa}
              onChange={(e) => {
                setSelectedSiswa(e.target.value);
                setSelectedTopikFilter('ALL');
              }}
              className="border border-slate-300 rounded-lg px-3 py-1.5 text-xs sm:text-sm font-bold bg-slate-50 focus:ring-2 focus:ring-sky-500 outline-none min-w-[160px]"
            >
              {siswaList.map((s) => (
                <option key={s.id} value={s.nama}>
                  {s.nama} ({s.kelas})
                </option>
              ))}
            </select>
          </div>

          {/* Mapel Selector */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-0.5">Mata Pelajaran</label>
            <select
              value={selectedMapel}
              onChange={(e) => {
                setSelectedMapel(e.target.value);
                setSelectedTopikFilter('ALL');
              }}
              className="border border-slate-300 rounded-lg px-3 py-1.5 text-xs sm:text-sm font-bold bg-slate-50 focus:ring-2 focus:ring-sky-500 outline-none min-w-[140px]"
            >
              <option value="ALL">Semua Mapel</option>
              {mapelList.map((m) => (
                <option key={m.id} value={m.nama}>
                  {m.nama}
                </option>
              ))}
            </select>
          </div>

          {/* Topic Filter Selector */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-0.5">Spesifik Topik</label>
            <select
              value={selectedTopikFilter}
              onChange={(e) => setSelectedTopikFilter(e.target.value)}
              className="border border-slate-300 rounded-lg px-3 py-1.5 text-xs sm:text-sm font-bold bg-slate-50 focus:ring-2 focus:ring-sky-500 outline-none min-w-[140px]"
            >
              <option value="ALL">Semua Topik</option>
              {availableTopiks.map((topik, idx) => (
                <option key={idx} value={topik}>
                  {topik}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Card 1: Rata-Rata */}
        <div className="bg-white p-5 rounded-xl shadow-xs border-l-4 border-l-sky-500 border-y border-r border-slate-200">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Rata-Rata Nilai</p>
          <div className="flex items-baseline space-x-2 mt-1">
            <h3 className="text-3xl font-extrabold text-slate-800">{avgScore}</h3>
            <span className="text-xs font-bold text-slate-400">/ 100</span>
          </div>
          <p className="text-xs text-emerald-600 font-semibold mt-1 flex items-center gap-1">
            <i className="fa-solid fa-circle-check"></i>
            Nilai Tertinggi: {highestScore}
          </p>
        </div>

        {/* Card 2: Kehadiran / Sesi */}
        <div className="bg-white p-5 rounded-xl shadow-xs border-l-4 border-l-amber-500 border-y border-r border-slate-200">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Sesi Bimbingan</p>
          <div className="flex items-baseline space-x-2 mt-1">
            <h3 className="text-3xl font-extrabold text-slate-800">{totalSesi}</h3>
            <span className="text-xs font-bold text-slate-400">pertemuan</span>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Siswa: <strong className="text-slate-800">{selectedSiswa}</strong> ({activeSiswaObj?.kelas})
          </p>
        </div>

        {/* Card 3: Status Progres */}
        <div className="bg-white p-5 rounded-xl shadow-xs border-l-4 border-l-indigo-500 border-y border-r border-slate-200">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Status Bimbingan</p>
          <div className="flex items-center space-x-2 mt-1">
            <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-extrabold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              Aktif Bimbingan
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-2">
            Mata Pelajaran: {selectedMapel === 'ALL' ? 'Seluruh Mapel' : selectedMapel}
          </p>
        </div>
      </div>

      {/* Main Content Grid: Chart & Tutor Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Chart Visualization (8 cols on LG) */}
        <div className="lg:col-span-8 bg-white rounded-xl p-6 border border-slate-200 shadow-xs flex flex-col min-h-[380px]">
          <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold text-slate-800">Visualisasi Grafik Nilai</h3>
              <p className="text-xs text-slate-500">
                Tren peningkatan pemahaman materi secara riil
              </p>
            </div>
            <span className="bg-sky-50 text-sky-700 text-xs font-bold px-3 py-1 rounded-full border border-sky-100">
              Chart.js Visual
            </span>
          </div>

          {/* Chart Container */}
          <div className="flex-1 relative w-full min-h-[260px]">
            {studentJournals.length === 0 ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400">
                <i className="fa-solid fa-chart-area text-4xl mb-2"></i>
                <p className="text-xs font-semibold">Belum ada data jurnal nilai untuk filter ini</p>
              </div>
            ) : (
              <Line data={chartData} options={chartOptions} />
            )}
          </div>
        </div>

        {/* Tutor Analysis & Overall Summary (4 cols on LG) */}
        <div className="lg:col-span-4 bg-white rounded-xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider pb-2 border-b border-slate-100 mb-3 flex items-center gap-2">
              <i className="fa-solid fa-user-pen text-sky-600"></i>
              Analisis Tutor (Overall Summary)
            </h3>

            {activeSummaryObj ? (
              <div className="bg-sky-50/70 p-4 rounded-xl border border-sky-100 space-y-2">
                <div className="flex justify-between items-center text-[11px] font-bold text-sky-900">
                  <span>{activeSummaryObj.siswaNama}</span>
                  <span>{activeSummaryObj.mapelNama}</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed italic">
                  "{activeSummaryObj.ringkasan}"
                </p>
              </div>
            ) : (
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-xs text-slate-500 italic">
                Belum ada catatan evaluasi menyeluruh spesifik dari tutor untuk mapel ini. Catatan per-materi tetap tercatat di riwayat jurnal bawah.
              </div>
            )}
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <p className="text-[11px] font-bold text-slate-500 uppercase mb-1">Catatan Orang Tua</p>
            <p className="text-xs text-slate-600">
              Untuk diskusi mengenai hasil bimbingan, Bapak/Ibu dapat menghubungi koordinator atau tutor melalui nomor WhatsApp di menu Profil.
            </p>
          </div>
        </div>
      </div>

      {/* History Table */}
      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-xs">
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
          <i className="fa-solid fa-list-numeric text-sky-600"></i>
          Rincian Riwayat Nilai & Materi
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-500 border-b border-slate-200 font-bold uppercase">
                <th className="py-2.5 px-3">Tanggal</th>
                <th className="py-2.5 px-3">Mata Pelajaran</th>
                <th className="py-2.5 px-3">Topik / Materi</th>
                <th className="py-2.5 px-3">Skor Pemahaman</th>
                <th className="py-2.5 px-3">Catatan Pembimbing</th>
                <th className="py-2.5 px-3">Tutor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {studentJournals.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-slate-400 italic">
                    Belum ada riwayat bimbingan untuk siswa ini.
                  </td>
                </tr>
              ) : (
                studentJournals.map((j) => (
                  <tr key={j.id} className="hover:bg-slate-50">
                    <td className="py-2.5 px-3 font-semibold text-slate-700 whitespace-nowrap">{j.tanggal}</td>
                    <td className="py-2.5 px-3 font-bold text-sky-900">{j.mapelNama}</td>
                    <td className="py-2.5 px-3 font-semibold text-slate-800">{j.topik}</td>
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      <span
                        className={`px-2.5 py-1 rounded-md font-extrabold text-xs border ${
                          j.skor >= 85
                            ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                            : j.skor >= 70
                            ? 'bg-sky-100 text-sky-800 border-sky-300'
                            : 'bg-amber-100 text-amber-800 border-amber-300'
                        }`}
                      >
                        {j.skor} / 100
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-slate-600 italic">{j.catatan || '-'}</td>
                    <td className="py-2.5 px-3 font-medium text-slate-500 whitespace-nowrap">{j.tutorNama}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
