"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BarChart3,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Download,
  Lock,
  LogOut,
  Search,
  ShieldAlert,
  Users,
} from "lucide-react";
import { ACADEMIC_WEEKS } from "@/data/kvkulim";
import { STAFF_PP1_LIST, UNIQUE_SUPERVISORS_PP1 } from "@/data/staff-pp1";
import { loadSubmissions, RphSubmission } from "@/lib/rph-store";

const ADMIN_DEMO_PIN = "adminkvkulim2026";
const ADMIN_ROLES = [
  "Penyelaras Unit RPH — Encik Mior Muhammad Mahadhir bin Zahari",
  "Timbalan Pengarah Akademik — Encik Mohamad Zaki bin Abdullah",
  "Pengarah — Puan Hajah Ruzaina binti Ahmad @ Abdul Razak",
  "AJK RPH DVM — Puan Nur Azizah binti Nozori",
  "AJK RPH SVM — Puan Hazira binti Abdul Latif",
];

interface SupervisorReportRow {
  penyelia: string;
  jawatanPP1: string;
  totalAnakBuah: number;
  totalHantar: number;
  sudahDisemak: number;
  disahkan: number;
  pembetulan: number;
  belumDisemak: number;
  peratusSemak: number;
  statusLabel: "Selesai Semua" | "Dalam Proses" | "Belum Semak" | "Tiada Hantaran";
  anakBuahDetails: {
    bil: number;
    nama: string;
    gred: string;
    submissions: RphSubmission[];
  }[];
}

export default function LaporanAdminPage() {
  const [selectedAdmin, setSelectedAdmin] = useState(ADMIN_ROLES[0]);
  const [pinInput, setPinInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [loggedInAdmin, setLoggedInAdmin] = useState<string | null>(null);

  const [submissions, setSubmissions] = useState<RphSubmission[]>([]);
  const [mode, setMode] = useState<"mingguan" | "keseluruhan">("mingguan");
  const [selectedWeek, setSelectedWeek] = useState<string>("M12");
  const [filterAliran, setFilterAliran] = useState<string>("SEMUA");
  const [searchPP1, setSearchPP1] = useState<string>("");
  const [expandedPP1, setExpandedPP1] = useState<string | null>(null);

  useEffect(() => {
    setSubmissions(loadSubmissions());
    const saved = window.sessionStorage.getItem("kvkulim_admin_user");
    if (saved) setLoggedInAdmin(saved);
  }, []);

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() !== ADMIN_DEMO_PIN) {
      setAuthError("Kata laluan Admin tidak sah. Sila cuba lagi.");
      return;
    }
    setAuthError("");
    setLoggedInAdmin(selectedAdmin);
    window.sessionStorage.setItem("kvkulim_admin_user", selectedAdmin);
  };

  const handleAdminLogout = () => {
    setLoggedInAdmin(null);
    setPinInput("");
    window.sessionStorage.removeItem("kvkulim_admin_user");
  };

  const filteredSubmissions = useMemo(() => {
    return submissions.filter((sub) => {
      if (mode === "mingguan" && sub.minggu !== selectedWeek) return false;
      if (filterAliran !== "SEMUA" && sub.aliran !== filterAliran) return false;
      return true;
    });
  }, [submissions, mode, selectedWeek, filterAliran]);

  const supervisorRows = useMemo<SupervisorReportRow[]>(() => {
    const q = searchPP1.trim().toLowerCase();

    return UNIQUE_SUPERVISORS_PP1.filter((pp1) =>
      q ? pp1.toLowerCase().includes(q) : true
    ).map((pp1) => {
      const anakBuah = STAFF_PP1_LIST.filter((s) => s.penyeliaPP1 === pp1);
      const jawatanPP1 = anakBuah[0]?.jawatanPP1 ?? "";
      const anakBuahNames = new Set(anakBuah.map((a) => a.nama));

      const pp1Subs = filteredSubmissions.filter(
        (sub) => sub.penyeliaPP1 === pp1 || anakBuahNames.has(sub.pensyarah)
      );

      const disahkan = pp1Subs.filter((s) => s.status === "Disahkan").length;
      const pembetulan = pp1Subs.filter(
        (s) => s.status === "Perlu Pembetulan"
      ).length;
      const sudahDisemak = disahkan + pembetulan;
      const belumDisemak = pp1Subs.filter(
        (s) => s.status === "Menunggu Semakan"
      ).length;
      const totalHantar = pp1Subs.length;
      const peratusSemak =
        totalHantar > 0 ? Math.round((sudahDisemak / totalHantar) * 100) : 0;

      let statusLabel: SupervisorReportRow["statusLabel"] = "Tiada Hantaran";
      if (totalHantar > 0) {
        if (belumDisemak === 0) statusLabel = "Selesai Semua";
        else if (sudahDisemak > 0) statusLabel = "Dalam Proses";
        else statusLabel = "Belum Semak";
      }

      const anakBuahDetails = anakBuah.map((staff) => ({
        bil: staff.bil,
        nama: staff.nama,
        gred: staff.gred,
        submissions: pp1Subs.filter((s) => s.pensyarah === staff.nama),
      }));

      return {
        penyelia: pp1,
        jawatanPP1,
        totalAnakBuah: anakBuah.length,
        totalHantar,
        sudahDisemak,
        disahkan,
        pembetulan,
        belumDisemak,
        peratusSemak,
        statusLabel,
        anakBuahDetails,
      };
    });
  }, [filteredSubmissions, searchPP1]);

  const overallStats = useMemo(() => {
    const totalHantar = filteredSubmissions.length;
    const sudahDisemak = filteredSubmissions.filter(
      (s) => s.status === "Disahkan" || s.status === "Perlu Pembetulan"
    ).length;
    const belumDisemak = filteredSubmissions.filter(
      (s) => s.status === "Menunggu Semakan"
    ).length;
    const peratusSemak =
      totalHantar > 0 ? Math.round((sudahDisemak / totalHantar) * 100) : 0;
    const penyeliaSelesai = supervisorRows.filter(
      (r) => r.statusLabel === "Selesai Semua"
    ).length;

    return {
      totalHantar,
      sudahDisemak,
      belumDisemak,
      peratusSemak,
      penyeliaSelesai,
    };
  }, [filteredSubmissions, supervisorRows]);

  const handleExportAdminCsv = () => {
    const headers = [
      "Penyelia (PP1)",
      "Jawatan PP1",
      "Bil Anak Buah",
      "RPH Dihantar",
      "Sudah Disemak",
      "Disahkan",
      "Perlu Pembetulan",
      "Belum Disemak",
      "Peratus Semakan (%)",
      "Status",
    ];
    const rows = supervisorRows.map((r) =>
      [
        r.penyelia,
        r.jawatanPP1,
        r.totalAnakBuah,
        r.totalHantar,
        r.sudahDisemak,
        r.disahkan,
        r.pembetulan,
        r.belumDisemak,
        r.peratusSemak,
        r.statusLabel,
      ]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download =
      mode === "mingguan"
        ? `Laporan_Admin_RPH_${selectedWeek}.csv`
        : "Laporan_Admin_RPH_Keseluruhan.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!loggedInAdmin) {
    return (
      <div className="max-w-lg mx-auto px-4 py-14">
        <div className="card-institutional p-7 sm:p-8">
          <div className="w-12 h-12 rounded-2xl bg-kv-navy text-amber-300 flex items-center justify-center mb-4">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-extrabold text-kv-navy">
            Log Masuk Admin Unit RPH
          </h1>
          <p className="text-sm text-slate-600 mt-1 mb-6">
            Akses terhad kepada Pentadbir &amp; Jawatankuasa Unit RPH KV Kulim
            untuk memantau laporan semakan Pegawai Penilai (PP1).
          </p>

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                Peranan / Pentadbir
              </label>
              <select
                value={selectedAdmin}
                onChange={(e) => setSelectedAdmin(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold text-kv-navy bg-white"
              >
                {ADMIN_ROLES.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                Kata Laluan Admin
              </label>
              <input
                type="password"
                required
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Masukkan kata laluan admin..."
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
              />
            </div>

            {authError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                {authError}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-kv-navy hover:bg-kv-blue text-white font-bold text-sm transition-colors"
            >
              Log Masuk ke Laporan Admin
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-kv-navy text-amber-300 text-xs font-bold mb-2">
            PEMANTAUAN PENGURUSAN &amp; ADMIN • {loggedInAdmin}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-kv-navy">
            Laporan Mingguan &amp; Keseluruhan Semakan Penilai (PP1)
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Pantau sama ada setiap Pegawai Penilai 1 (PP1) telah menyemak RPH
            pensyarah di bawah seliaan masing-masing.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 self-start">
          <button
            type="button"
            onClick={handleExportAdminCsv}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-colors"
          >
            <Download className="w-4 h-4" />
            Eksport Laporan Admin (CSV)
          </button>
          <button
            type="button"
            onClick={handleAdminLogout}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Log Keluar
          </button>
        </div>
      </div>

      {/* Mode & Filters */}
      <div className="card-institutional p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setMode("mingguan")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
              mode === "mingguan"
                ? "bg-kv-navy text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            Laporan Mingguan
          </button>
          <button
            type="button"
            onClick={() => setMode("keseluruhan")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
              mode === "keseluruhan"
                ? "bg-kv-navy text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            Laporan Keseluruhan (Semua Minggu)
          </button>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {mode === "mingguan" && (
            <select
              value={selectedWeek}
              onChange={(e) => setSelectedWeek(e.target.value)}
              className="rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold bg-white text-kv-navy"
            >
              {ACADEMIC_WEEKS.map((w) => (
                <option key={w.code} value={w.code}>
                  {w.code} ({w.label})
                </option>
              ))}
            </select>
          )}
          <select
            value={filterAliran}
            onChange={(e) => setFilterAliran(e.target.value)}
            className="rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold bg-white"
          >
            <option value="SEMUA">Semua Aliran (SVM &amp; DVM)</option>
            <option value="DVM">Aliran DVM Sahaja</option>
            <option value="SVM">Aliran SVM Sahaja</option>
          </select>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchPP1}
              onChange={(e) => setSearchPP1(e.target.value)}
              placeholder="Cari nama Penilai PP1..."
              className="pl-8 pr-3 py-2 rounded-xl border border-slate-300 text-xs w-52"
            />
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card-institutional p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Jumlah Penghantaran RPH</span>
            <BarChart3 className="w-4 h-4 text-kv-blue" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-kv-navy mt-1">
            {overallStats.totalHantar}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            {mode === "mingguan" ? `Minggu ${selectedWeek}` : "Semua Minggu"}
          </div>
        </div>

        <div className="card-institutional p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-emerald-700">
            <span>Sudah Disemak Penilai</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-700 mt-1">
            {overallStats.sudahDisemak}
          </div>
          <div className="text-[11px] text-emerald-700 font-semibold mt-1">
            {overallStats.peratusSemak}% kadar semakan selesai
          </div>
        </div>

        <div className="card-institutional p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-amber-700">
            <span>Belum Disemak (Menunggu)</span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-amber-700 mt-1">
            {overallStats.belumDisemak}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            Perlu tindakan PP1
          </div>
        </div>

        <div className="card-institutional p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-kv-navy">
            <span>Penilai PP1 Selesai 100%</span>
            <Users className="w-4 h-4 text-kv-blue" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-kv-navy mt-1">
            {overallStats.penyeliaSelesai} / {UNIQUE_SUPERVISORS_PP1.length}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            Penilai telah semak semua hantaran
          </div>
        </div>
      </div>

      {/* PP1 Supervision Table */}
      <div className="card-institutional p-6 space-y-4">
        <div>
          <h2 className="text-lg font-extrabold text-kv-navy">
            Status Semakan Mengikut Pegawai Penilai (PP1)
          </h2>
          <p className="text-xs text-slate-500">
            Klik &ldquo;Lihat Anak Buah&rdquo; pada mana-mana baris untuk melihat senarai pensyarah di bawah seliaan PP1 tersebut.
          </p>
        </div>

        <div className="space-y-3">
          {supervisorRows.map((row) => {
            const isExpanded = expandedPP1 === row.penyelia;
            return (
              <div
                key={row.penyelia}
                className="rounded-2xl border border-slate-200 overflow-hidden bg-white"
              >
                <div className="p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-extrabold text-kv-navy">
                        {row.penyelia}
                      </h3>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          row.statusLabel === "Selesai Semua"
                            ? "bg-emerald-100 text-emerald-800"
                            : row.statusLabel === "Dalam Proses"
                            ? "bg-amber-100 text-amber-800"
                            : row.statusLabel === "Belum Semak"
                            ? "bg-rose-100 text-rose-800"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {row.statusLabel}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {row.jawatanPP1} • Seliaan:{" "}
                      <strong>{row.totalAnakBuah} orang pensyarah</strong>
                    </p>
                  </div>

                  {/* Counters & Progress */}
                  <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs">
                    <div className="text-center">
                      <div className="text-slate-500">Hantar</div>
                      <div className="font-extrabold text-kv-navy text-sm">
                        {row.totalHantar}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-emerald-700">Disemak</div>
                      <div className="font-extrabold text-emerald-700 text-sm">
                        {row.sudahDisemak}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-rose-700">Belum</div>
                      <div className="font-extrabold text-rose-700 text-sm">
                        {row.belumDisemak}
                      </div>
                    </div>
                    <div className="w-28">
                      <div className="flex justify-between text-[11px] font-bold mb-1">
                        <span>Kemajuan</span>
                        <span>{row.peratusSemak}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            row.peratusSemak === 100
                              ? "bg-emerald-600"
                              : row.peratusSemak > 0
                              ? "bg-amber-500"
                              : "bg-slate-400"
                          }`}
                          style={{ width: `${row.peratusSemak}%` }}
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedPP1(isExpanded ? null : row.penyelia)
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-kv-navy font-bold text-xs transition-colors"
                    >
                      Lihat Anak Buah
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="border-t border-slate-200 bg-slate-50 p-4">
                    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-slate-100 text-slate-700 uppercase">
                            <th className="py-2.5 px-3">Bil</th>
                            <th className="py-2.5 px-3">Nama Pensyarah (Anak Buah)</th>
                            <th className="py-2.5 px-3">Gred</th>
                            <th className="py-2.5 px-3">Status Penghantaran &amp; Semakan</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {row.anakBuahDetails.map((ab, idx) => (
                            <tr key={ab.bil}>
                              <td className="py-2.5 px-3 text-slate-500">
                                {idx + 1}
                              </td>
                              <td className="py-2.5 px-3 font-bold text-kv-navy">
                                {ab.nama}
                              </td>
                              <td className="py-2.5 px-3 text-slate-600">
                                {ab.gred}
                              </td>
                              <td className="py-2.5 px-3">
                                {ab.submissions.length === 0 ? (
                                  <span className="inline-flex items-center gap-1 text-slate-400">
                                    <ShieldAlert className="w-3.5 h-3.5" />
                                    Tiada rekod hantaran ({mode === "mingguan" ? selectedWeek : "Keseluruhan"})
                                  </span>
                                ) : (
                                  <div className="flex flex-wrap gap-1.5">
                                    {ab.submissions.map((s) => (
                                      <span
                                        key={s.id}
                                        className={`px-2 py-0.5 rounded-md font-semibold ${
                                          s.status === "Disahkan"
                                            ? "bg-emerald-100 text-emerald-800"
                                            : s.status === "Perlu Pembetulan"
                                            ? "bg-rose-100 text-rose-800"
                                            : "bg-amber-100 text-amber-800"
                                        }`}
                                      >
                                        {s.minggu} ({s.aliran}): {s.status}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
