"use client";

import { useState, useMemo } from "react";
import {
  CheckCircle2,
  ExternalLink,
  FileDown,
  FileText,
  FolderUp,
  Info,
  Send,
  Sparkles,
} from "lucide-react";
import {
  ACADEMIC_WEEKS,
  DVM_PROGRAMMES,
  PORTAL_LINKS,
} from "@/data/kvkulim";
import { STAFF_PP1_LIST } from "@/data/staff-pp1";
import { generateRphDvmPdf } from "@/lib/generate-rph-dvm-pdf";
import { addSubmission } from "@/lib/rph-store";

export default function HantarRphPage() {
  const [activeTab, setActiveTab] = useState<"dvm" | "svm">("dvm");

  // Shared lecturer selector
  const [selectedPensyarah, setSelectedPensyarah] = useState(
    "MUHAMMAD FARIZ BIN CHE NOH"
  );
  const selectedStaff = useMemo(
    () => STAFF_PP1_LIST.find((s) => s.nama === selectedPensyarah),
    [selectedPensyarah]
  );

  // DVM BKT-03-03a Form State
  const [programme, setProgramme] = useState("DIPLOMA PENGURUSAN PERNIAGAAN");
  const [course, setCourse] = useState("PRINSIP PERAKAUNAN");
  const [semester, setSemester] = useState("1");
  const [code, setCode] = useState("UBF1153");
  const [tahun, setTahun] = useState("2026");
  const [credit, setCredit] = useState("3");
  const [week, setWeek] = useState("M1");
  const [courseContent, setCourseContent] = useState(
    "1. PENGENALAN KEPADA PERAKAUNAN (C1)\n1.1 Definisi Perakaunan\n   1.1.1 Definisi dan tujuan perakaunan\n   1.1.2 Pengguna Maklumat Perakaunan\n   1.1.3 Bidang Perakaunan dan Badan Perakaunan di Malaysia\n1.2 Konsep dan asas perakaunan\n1.3 Kitaran perakaunan"
  );
  const [practicalWork, setPracticalWork] = useState(
    "1. Prepare resource documents\n2. Search examples of resource documents online"
  );
  const [f2fLectures, setF2fLectures] = useState("2");
  const [f2fPractical, setF2fPractical] = useState("");
  const [f2fTutorial, setF2fTutorial] = useState("1");
  const [f2fAssessment, setF2fAssessment] = useState("");
  const [nonF2fAssignment, setNonF2fAssignment] = useState("");
  const [nonF2fSelfLearning, setNonF2fSelfLearning] = useState("5");
  const [nonF2fTestPrep, setNonF2fTestPrep] = useState("");
  const [reflection, setReflection] = useState(
    "Kira-kira 22/25 orang pelajar dapat menerangkan konsep, asas dan kitaran perakaunan melalui pertanyaan lisan dengan baik. Selebihnya akan dibimbing di kelas akan datang."
  );
  const [statusChecks, setStatusChecks] = useState({
    mesyuaratKursus: false,
    programKolej: false,
    aktivitiLuar: false,
    cutiRehatSakit: false,
    pembelajaranDalamTalian: false,
  });

  // SVM Log State
  const [svmWeek, setSvmWeek] = useState("M12");
  const [svmKursus, setSvmKursus] = useState("MODUL TERAS VOKASIONAL");
  const [notif, setNotif] = useState<string | null>(null);

  const handleGenerateAndLogDvm = (e: React.FormEvent) => {
    e.preventDefault();
    const penyelia = selectedStaff?.penyeliaPP1 ?? "BELUM DITETAPKAN";

    generateRphDvmPdf({
      programme,
      course,
      semester,
      code,
      tahun,
      credit,
      week,
      courseContent,
      practicalWork,
      f2fLectures,
      f2fPractical,
      f2fTutorial,
      f2fAssessment,
      nonF2fAssignment,
      nonF2fSelfLearning,
      nonF2fTestPrep,
      reflection,
      statusChecks,
      pensyarah: selectedPensyarah,
      penyeliaPP1: penyelia,
    });

    const safeName = selectedPensyarah.split(" ")[0] || "Pensyarah";
    addSubmission({
      id: `RPH-DVM-${week}-${Date.now()}`,
      aliran: "DVM",
      minggu: week,
      pensyarah: selectedPensyarah,
      penyeliaPP1: penyelia,
      program: programme,
      kodKursus: code,
      namaKursus: course,
      tarikhHantar: new Date().toISOString().slice(0, 16).replace("T", " "),
      failPdfNama: `RPH_DVM_${week}_${code}_${safeName}.pdf`,
      pautanDrive: PORTAL_LINKS.dvmDriveFolder,
      status: "Menunggu Semakan",
      ulasanPenyelia: "",
    });

    setNotif(
      `PDF BKT-03-03a berjaya dijana & dimuat turun! Rekod penghantaran telah dihantar ke senarai semakan Penyelia PP1 (${penyelia}). Sila muat naik fail PDF tersebut ke Google Drive KV Kulim.`
    );
  };

  const handleLogSvm = (e: React.FormEvent) => {
    e.preventDefault();
    const penyelia = selectedStaff?.penyeliaPP1 ?? "BELUM DITETAPKAN";
    const safeName = selectedPensyarah.split(" ")[0] || "Pensyarah";
    addSubmission({
      id: `RPH-SVM-${svmWeek}-${Date.now()}`,
      aliran: "SVM",
      minggu: svmWeek,
      pensyarah: selectedPensyarah,
      penyeliaPP1: penyelia,
      program: "SIJIL VOKASIONAL MALAYSIA (SVM)",
      kodKursus: "SVM-DELIMA",
      namaKursus: svmKursus,
      tarikhHantar: new Date().toISOString().slice(0, 16).replace("T", " "),
      failPdfNama: `GoogleClassroom_SVM_${svmWeek}_${safeName}.pdf`,
      pautanDrive: PORTAL_LINKS.svmClassroom,
      status: "Menunggu Semakan",
      ulasanPenyelia: "",
    });
    setNotif(
      `Rekod penghantaran RPH SVM (${svmWeek}) telah dicatat untuk semakan Penyelia PP1 (${penyelia}). Pastikan anda juga telah menekan 'Turn In' di Google Classroom DELIMa.`
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full bg-kv-navy text-amber-300 text-xs font-bold mb-2">
          MODUL PENGHANTARAN MINGGUAN
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-kv-navy">
          Hantar &amp; Jana RPH (SVM &amp; DVM)
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Pilih aliran pengajian anda. Nama Penyelia (PP1) akan dipadankan secara automatik mengikut rekod rasmi KV Kulim.
        </p>
      </div>

      {/* Tab Switcher */}
      <div className="flex flex-wrap gap-3 mb-6">
        <button
          type="button"
          onClick={() => {
            setActiveTab("dvm");
            setNotif(null);
          }}
          className={`px-5 py-3 rounded-xl text-sm font-bold transition-all ${
            activeTab === "dvm"
              ? "bg-indigo-700 text-white shadow-md"
              : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
          }`}
        >
          Aliran DVM (BKT-03-03a &amp; Google Drive PDF)
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTab("svm");
            setNotif(null);
          }}
          className={`px-5 py-3 rounded-xl text-sm font-bold transition-all ${
            activeTab === "svm"
              ? "bg-sky-600 text-white shadow-md"
              : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
          }`}
        >
          Aliran SVM (Google Classroom DELIMa)
        </button>
      </div>

      {notif && (
        <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div>{notif}</div>
        </div>
      )}

      {/* Lecturer & Auto PP1 Card */}
      <div className="card-institutional p-5 sm:p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-slate-600 mb-1.5">
              Nama Pensyarah (129 Rekod Rasmi PYD)
            </label>
            <select
              value={selectedPensyarah}
              onChange={(e) => setSelectedPensyarah(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold text-kv-navy bg-white focus:outline-none focus:ring-2 focus:ring-kv-blue"
            >
              {STAFF_PP1_LIST.map((staff) => (
                <option key={staff.bil} value={staff.nama}>
                  {staff.bil}. {staff.nama} ({staff.gred})
                </option>
              ))}
            </select>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5">
            <div className="text-[11px] font-bold uppercase text-slate-500">
              Penyelia (Pegawai Penilai 1 / PP1)
            </div>
            <div className="text-sm font-extrabold text-kv-navy mt-0.5">
              {selectedStaff?.penyeliaPP1 || "-"}
            </div>
            <div className="text-xs text-slate-500">
              {selectedStaff?.jawatanPP1 || ""}
            </div>
          </div>
        </div>
      </div>

      {activeTab === "dvm" ? (
        <div className="space-y-6">
          {/* Quick Integration Bar */}
          <div className="rounded-2xl bg-indigo-50 border border-indigo-200 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-indigo-700 shrink-0 mt-0.5" />
              <div className="text-sm text-indigo-950">
                <p className="font-bold">
                  Folder Muat Naik PDF RPH DVM (Google Drive KV Kulim)
                </p>
                <p className="text-indigo-800 mt-0.5">
                  Lengkapkan borang Lesson Plan BKT-03-03a di bawah untuk menjana fail PDF, kemudian muat naik PDF tersebut ke folder Google Drive rasmi.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <a
                href={PORTAL_LINKS.dvmDriveFolder}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-colors"
              >
                <FolderUp className="w-4 h-4" />
                Upload PDF ke Google Drive
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Built-in BKT-03-03a Lesson Plan Form */}
          <form
            onSubmit={handleGenerateAndLogDvm}
            className="card-institutional p-6 sm:p-8 space-y-6"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700">
                  <Sparkles className="w-4 h-4" />
                  PENJANA PDF RASMI BKT-03-03a (LANDSCAPE A4)
                </div>
                <h2 className="text-xl font-extrabold text-kv-navy mt-1">
                  Borang Lesson Plan (RPH DVM)
                </h2>
              </div>
              <span className="hidden sm:inline-block text-xs font-mono bg-slate-100 px-2.5 py-1 rounded-lg text-slate-600">
                BKT-03-03a
              </span>
            </div>

            {/* Metadata Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Programme
                </label>
                <select
                  value={programme}
                  onChange={(e) => setProgramme(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
                >
                  {DVM_PROGRAMMES.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Week
                </label>
                <select
                  value={week}
                  onChange={(e) => setWeek(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white font-semibold"
                >
                  {ACADEMIC_WEEKS.map((w) => (
                    <option key={w.code} value={w.code}>
                      {w.code} ({w.label})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Course
                </label>
                <input
                  type="text"
                  required
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Code
                </label>
                <input
                  type="text"
                  required
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm uppercase"
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Semester
                  </label>
                  <input
                    type="text"
                    value={semester}
                    onChange={(e) => setSemester(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-sm text-center"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Tahun
                  </label>
                  <input
                    type="text"
                    value={tahun}
                    onChange={(e) => setTahun(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-sm text-center"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Credit
                  </label>
                  <input
                    type="text"
                    value={credit}
                    onChange={(e) => setCredit(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-sm text-center"
                  />
                </div>
              </div>
            </div>

            {/* Course Content & Practical */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Course Content (Topik &amp; Subtopik)
                </label>
                <textarea
                  rows={6}
                  value={courseContent}
                  onChange={(e) => setCourseContent(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Topics of Practical Work
                </label>
                <textarea
                  rows={6}
                  value={practicalWork}
                  onChange={(e) => setPracticalWork(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            {/* F2F & Non-F2F Hours */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <div>
                <h3 className="text-xs font-extrabold uppercase text-kv-navy mb-2.5">
                  F2F Interaction (Jam)
                </h3>
                <div className="grid grid-cols-4 gap-2">
                  <div>
                    <label className="block text-[11px] text-slate-600 mb-1">
                      Lectures
                    </label>
                    <input
                      type="text"
                      value={f2fLectures}
                      onChange={(e) => setF2fLectures(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-2 py-1.5 text-sm text-center bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-600 mb-1">
                      Practical
                    </label>
                    <input
                      type="text"
                      value={f2fPractical}
                      onChange={(e) => setF2fPractical(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-2 py-1.5 text-sm text-center bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-600 mb-1">
                      Tutorial
                    </label>
                    <input
                      type="text"
                      value={f2fTutorial}
                      onChange={(e) => setF2fTutorial(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-2 py-1.5 text-sm text-center bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-600 mb-1">
                      Assessment
                    </label>
                    <input
                      type="text"
                      value={f2fAssessment}
                      onChange={(e) => setF2fAssessment(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-2 py-1.5 text-sm text-center bg-white"
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-extrabold uppercase text-kv-navy mb-2.5">
                  Non F2F Interaction (Jam)
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[11px] text-slate-600 mb-1">
                      Assignment
                    </label>
                    <input
                      type="text"
                      value={nonF2fAssignment}
                      onChange={(e) => setNonF2fAssignment(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-2 py-1.5 text-sm text-center bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-600 mb-1">
                      Self Learning
                    </label>
                    <input
                      type="text"
                      value={nonF2fSelfLearning}
                      onChange={(e) => setNonF2fSelfLearning(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-2 py-1.5 text-sm text-center bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-600 mb-1">
                      Test Preparation
                    </label>
                    <input
                      type="text"
                      value={nonF2fTestPrep}
                      onChange={(e) => setNonF2fTestPrep(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-2 py-1.5 text-sm text-center bg-white"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Reflection & Status Checkboxes */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Reflection
                </label>
                <textarea
                  rows={5}
                  value={reflection}
                  onChange={(e) => setReflection(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-2">
                  Catatan / Status PdP (Tandakan jika berkaitan)
                </label>
                <div className="space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-200 text-sm">
                  {[
                    { key: "mesyuaratKursus", label: "Mesyuarat / Kursus" },
                    { key: "programKolej", label: "Program Kolej" },
                    { key: "aktivitiLuar", label: "Aktiviti Luar" },
                    { key: "cutiRehatSakit", label: "Cuti Rehat / Cuti Sakit" },
                    {
                      key: "pembelajaranDalamTalian",
                      label: "Pembelajaran Secara Dalam Talian",
                    },
                  ].map((item) => {
                    const k = item.key as keyof typeof statusChecks;
                    return (
                      <label
                        key={item.key}
                        className="flex items-center gap-2.5 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={statusChecks[k]}
                          onChange={(e) =>
                            setStatusChecks((prev) => ({
                              ...prev,
                              [k]: e.target.checked,
                            }))
                          }
                          className="w-4 h-4 rounded text-indigo-700"
                        />
                        <span className="text-slate-700">{item.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Submit Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
              <p className="text-xs text-slate-500">
                Selepas PDF dimuat turun, sila klik{" "}
                <strong>Upload PDF ke Google Drive</strong> untuk simpanan rasmi kolej.
              </p>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white font-bold text-sm shadow-md transition-colors"
              >
                <FileDown className="w-4 h-4" />
                Jana &amp; Muat Turun PDF (BKT-03-03a)
              </button>
            </div>
          </form>
        </div>
      ) : (
        /* SVM Tab */
        <div className="card-institutional p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <span className="inline-block px-2.5 py-1 rounded-lg bg-sky-50 text-sky-700 text-xs font-bold mb-1.5">
                GOOGLE CLASSROOM • ID DELIMA (@moe-dl.edu.my)
              </span>
              <h2 className="text-xl font-extrabold text-kv-navy">
                Penghantaran RPH SVM
              </h2>
            </div>
            <a
              href={PORTAL_LINKS.svmClassroom}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-sm transition-colors"
            >
              <FileText className="w-4 h-4" />
              Buka Google Classroom (DELIMa)
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <form onSubmit={handleLogSvm} className="space-y-4">
            <p className="text-sm text-slate-600">
              Setelah menghantar RPH SVM di dalam Google Classroom menggunakan ID
              DELIMa, anda boleh merekodkan status penghantaran di bawah supaya
              Penyelia PP1 anda dapat melihat status mingguan di portal ini.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Minggu Akademik
                </label>
                <select
                  value={svmWeek}
                  onChange={(e) => setSvmWeek(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm bg-white font-semibold"
                >
                  {ACADEMIC_WEEKS.map((w) => (
                    <option key={w.code} value={w.code}>
                      {w.code} ({w.label})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Nama Kursus / Mata Pelajaran SVM
                </label>
                <input
                  type="text"
                  required
                  value={svmKursus}
                  onChange={(e) => setSvmKursus(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
                />
              </div>
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-kv-navy hover:bg-kv-blue text-white font-bold text-sm transition-colors"
            >
              <Send className="w-4 h-4" />
              Rekod Penghantaran RPH SVM
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
