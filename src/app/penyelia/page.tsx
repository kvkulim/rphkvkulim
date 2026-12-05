"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  LogOut,
  RotateCcw,
  ShieldCheck,
  Users,
} from "lucide-react";
import { STAFF_PP1_LIST, UNIQUE_SUPERVISORS_PP1 } from "@/data/staff-pp1";
import {
  loadSubmissions,
  resetDemoSubmissions,
  ReviewStatus,
  RphSubmission,
  updateSubmissionReview,
} from "@/lib/rph-store";
import { ACADEMIC_WEEKS } from "@/data/kvkulim";

const DEMO_PIN = "kvkulim2026";

export default function PenyeliaPage() {
  const [selectedSupervisor, setSelectedSupervisor] = useState(
    UNIQUE_SUPERVISORS_PP1[0] || ""
  );
  const [pinInput, setPinInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [loggedInSupervisor, setLoggedInSupervisor] = useState<string | null>(
    null
  );

  const [submissions, setSubmissions] = useState<RphSubmission[]>([]);
  const [filterWeek, setFilterWeek] = useState<string>("SEMUA");
  const [filterAliran, setFilterAliran] = useState<string>("SEMUA");
  const [activeReviewId, setActiveReviewId] = useState<string | null>(null);
  const [reviewNote, setReviewNote] = useState("");

  useEffect(() => {
    setSubmissions(loadSubmissions());
    const saved = window.sessionStorage.getItem("kvkulim_pp1_user");
    if (saved) setLoggedInSupervisor(saved);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() !== DEMO_PIN) {
      setAuthError("Kata laluan tidak sah. Sila gunakan kata laluan lalai penyelia.");
      return;
    }
    setAuthError("");
    setLoggedInSupervisor(selectedSupervisor);
    window.sessionStorage.setItem("kvkulim_pp1_user", selectedSupervisor);
  };

  const handleLogout = () => {
    setLoggedInSupervisor(null);
    setPinInput("");
    window.sessionStorage.removeItem("kvkulim_pp1_user");
  };

  // Pensyarah di bawah seliaan PP1 yang sedang log masuk
  const supervisees = useMemo(() => {
    if (!loggedInSupervisor) return [];
    return STAFF_PP1_LIST.filter(
      (s) => s.penyeliaPP1 === loggedInSupervisor
    );
  }, [loggedInSupervisor]);

  const superviseeNames = useMemo(
    () => new Set(supervisees.map((s) => s.nama)),
    [supervisees]
  );

  // Rekod RPH yang berkaitan dengan seliaan PP1 ini
  const mySubmissions = useMemo(() => {
    return submissions.filter((sub) => {
      const underMe =
        sub.penyeliaPP1 === loggedInSupervisor ||
        superviseeNames.has(sub.pensyarah);
      if (!underMe) return false;
      if (filterWeek !== "SEMUA" && sub.minggu !== filterWeek) return false;
      if (filterAliran !== "SEMUA" && sub.aliran !== filterAliran) return false;
      return true;
    });
  }, [submissions, loggedInSupervisor, superviseeNames, filterWeek, filterAliran]);

  const stats = useMemo(() => {
    const disahkan = mySubmissions.filter((s) => s.status === "Disahkan").length;
    const menunggu = mySubmissions.filter(
      (s) => s.status === "Menunggu Semakan"
    ).length;
    const pembetulan = mySubmissions.filter(
      (s) => s.status === "Perlu Pembetulan"
    ).length;
    return { total: mySubmissions.length, disahkan, menunggu, pembetulan };
  }, [mySubmissions]);

  const handleReviewAction = (id: string, status: ReviewStatus) => {
    const updated = updateSubmissionReview(id, status, reviewNote);
    setSubmissions(updated);
    setActiveReviewId(null);
    setReviewNote("");
  };

  const handleExportCsv = () => {
    const headers = [
      "ID",
      "Aliran",
      "Minggu",
      "Pensyarah",
      "Penyelia PP1",
      "Kod Kursus",
      "Kursus",
      "Status",
      "Ulasan Penyelia",
      "Tarikh Hantar",
    ];
    const rows = mySubmissions.map((s) =>
      [
        s.id,
        s.aliran,
        s.minggu,
        s.pensyarah,
        s.penyeliaPP1,
        s.kodKursus,
        s.namaKursus,
        s.status,
        s.ulasanPenyelia,
        s.tarikhHantar,
      ]
        .map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`)
        .join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Laporan_Semakan_RPH_${loggedInSupervisor?.replace(/\s+/g, "_")}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!loggedInSupervisor) {
    return (
      <div className="max-w-lg mx-auto px-4 py-14">
        <div className="card-institutional p-7 sm:p-8">
          <div className="w-12 h-12 rounded-2xl bg-kv-navy text-amber-300 flex items-center justify-center mb-4">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-extrabold text-kv-navy">
            Log Masuk Penyelia (PP1)
          </h1>
          <p className="text-sm text-slate-600 mt-1 mb-6">
            Pilih nama anda daripada senarai Pegawai Penilai 1 (PP1) untuk menyemak
            penghantaran RPH pensyarah di bawah seliaan anda.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                Nama Penyelia (PP1)
              </label>
              <select
                value={selectedSupervisor}
                onChange={(e) => setSelectedSupervisor(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold text-kv-navy bg-white"
              >
                {UNIQUE_SUPERVISORS_PP1.map((sup) => (
                  <option key={sup} value={sup}>
                    {sup}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                Kata Laluan Penyelia
              </label>
              <input
                type="password"
                required
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Masukkan kata laluan..."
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
              Log Masuk ke Dashboard Penyelia
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Top Bar */}
      <div className="card-institutional p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-block px-2.5 py-1 rounded-lg bg-amber-100 text-amber-800 text-xs font-bold mb-1.5">
            PORTAL SEMAKAN PENYELIA (PP1)
          </span>
          <h1 className="text-xl sm:text-2xl font-extrabold text-kv-navy">
            {loggedInSupervisor}
          </h1>
          <p className="text-sm text-slate-600">
            Menyelia seramai <strong>{supervisees.length} orang pensyarah</strong>{" "}
            di bawah rekod PP1 rasmi KV Kulim.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
          >
            <Download className="w-4 h-4" />
            Eksport CSV
          </button>
          <button
            type="button"
            onClick={() => setSubmissions(resetDemoSubmissions())}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Set Semula Demo
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Log Keluar
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card-institutional p-4">
          <div className="text-xs font-semibold text-slate-500">
            Jumlah Rekod RPH
          </div>
          <div className="text-2xl font-extrabold text-kv-navy mt-1">
            {stats.total}
          </div>
        </div>
        <div className="card-institutional p-4">
          <div className="text-xs font-semibold text-emerald-700">
            Disahkan
          </div>
          <div className="text-2xl font-extrabold text-emerald-700 mt-1">
            {stats.disahkan}
          </div>
        </div>
        <div className="card-institutional p-4">
          <div className="text-xs font-semibold text-amber-700">
            Menunggu Semakan
          </div>
          <div className="text-2xl font-extrabold text-amber-700 mt-1">
            {stats.menunggu}
          </div>
        </div>
        <div className="card-institutional p-4">
          <div className="text-xs font-semibold text-rose-700">
            Perlu Pembetulan
          </div>
          <div className="text-2xl font-extrabold text-rose-700 mt-1">
            {stats.pembetulan}
          </div>
        </div>
      </div>

      {/* Main Grid: Submissions + Supervisee Roster */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Submissions */}
        <div className="lg:col-span-2 card-institutional p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold text-kv-navy">
              Senarai Penghantaran RPH untuk Semakan
            </h2>
            <div className="flex gap-2">
              <select
                value={filterAliran}
                onChange={(e) => setFilterAliran(e.target.value)}
                className="rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold bg-white"
              >
                <option value="SEMUA">Semua Aliran</option>
                <option value="DVM">DVM Sahaja</option>
                <option value="SVM">SVM Sahaja</option>
              </select>
              <select
                value={filterWeek}
                onChange={(e) => setFilterWeek(e.target.value)}
                className="rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold bg-white"
              >
                <option value="SEMUA">Semua Minggu</option>
                {ACADEMIC_WEEKS.map((w) => (
                  <option key={w.code} value={w.code}>
                    {w.code}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {mySubmissions.length === 0 ? (
            <div className="text-center py-10 text-sm text-slate-500 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
              Tiada rekod penghantaran RPH ditemui untuk penapis semasa di bawah seliaan anda.
              <br />
              <span className="text-xs">
                (Pensyarah di bawah seliaan anda boleh menghantar RPH di halaman &ldquo;Hantar &amp; Jana RPH&rdquo;.)
              </span>
            </div>
          ) : (
            <div className="space-y-3">
              {mySubmissions.map((sub) => (
                <div
                  key={sub.id}
                  className="p-4 rounded-2xl border border-slate-200 bg-slate-50/60 space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${
                            sub.aliran === "DVM"
                              ? "bg-indigo-100 text-indigo-800"
                              : "bg-sky-100 text-sky-800"
                          }`}
                        >
                          {sub.aliran}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-slate-200 text-slate-800 text-[11px] font-bold">
                          {sub.minggu}
                        </span>
                        <span className="text-xs text-slate-500">
                          {sub.tarikhHantar}
                        </span>
                      </div>
                      <h3 className="text-sm font-extrabold text-kv-navy">
                        {sub.pensyarah}
                      </h3>
                      <p className="text-xs text-slate-600">
                        {sub.kodKursus} • {sub.namaKursus}
                      </p>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                        sub.status === "Disahkan"
                          ? "bg-emerald-100 text-emerald-800"
                          : sub.status === "Perlu Pembetulan"
                          ? "bg-rose-100 text-rose-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {sub.status === "Disahkan" && (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      )}
                      {sub.status === "Menunggu Semakan" && (
                        <Clock className="w-3.5 h-3.5" />
                      )}
                      {sub.status === "Perlu Pembetulan" && (
                        <AlertCircle className="w-3.5 h-3.5" />
                      )}
                      {sub.status}
                    </span>
                  </div>

                  {sub.ulasanPenyelia && (
                    <div className="text-xs bg-white border border-slate-200 rounded-xl p-2.5 text-slate-700">
                      <strong>Ulasan Penyelia:</strong> {sub.ulasanPenyelia}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    {sub.pautanDrive && (
                      <a
                        href={sub.pautanDrive}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-kv-blue hover:underline"
                      >
                        Buka Fail / Folder ({sub.failPdfNama})
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setActiveReviewId(
                          activeReviewId === sub.id ? null : sub.id
                        );
                        setReviewNote(sub.ulasanPenyelia || "");
                      }}
                      className="px-3 py-1.5 rounded-lg bg-kv-navy hover:bg-kv-blue text-white text-xs font-bold transition-colors"
                    >
                      {activeReviewId === sub.id ? "Tutup" : "Semak & Sahkan"}
                    </button>
                  </div>

                  {activeReviewId === sub.id && (
                    <div className="pt-3 border-t border-slate-200 space-y-2.5">
                      <textarea
                        rows={2}
                        value={reviewNote}
                        onChange={(e) => setReviewNote(e.target.value)}
                        placeholder="Tulis ulasan semakan penyelia..."
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs bg-white"
                      />
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => handleReviewAction(sub.id, "Disahkan")}
                          className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                        >
                          Sahkan RPH
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleReviewAction(sub.id, "Perlu Pembetulan")
                          }
                          className="px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold"
                        >
                          Minta Pembetulan
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Supervisee List */}
        <div className="card-institutional p-6 space-y-4 h-fit">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-kv-blue" />
            <h2 className="text-base font-extrabold text-kv-navy">
              Pensyarah Seliaan PP1 ({supervisees.length})
            </h2>
          </div>
          <div className="divide-y divide-slate-100 max-h-[520px] overflow-y-auto pr-1">
            {supervisees.map((person, idx) => (
              <div key={person.bil} className="py-2.5">
                <div className="text-xs font-bold text-kv-navy">
                  {idx + 1}. {person.nama}
                </div>
                <div className="text-[11px] text-slate-500">
                  {person.jawatan} • {person.gred}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
