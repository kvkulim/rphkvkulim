"use client";

import { useState, useMemo } from "react";
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  FileDown,
  FileText,
  FolderUp,
  Info,
  Plus,
  Send,
  Sparkles,
  Trash2,
} from "lucide-react";
import {
  ACADEMIC_WEEKS,
  DVM_PROGRAMMES,
  PORTAL_LINKS,
  SVM_HARI_OPTIONS,
  SVM_PROGRAM_LIST,
  SVM_TAHUN_SEMESTER_OPTIONS,
} from "@/data/kvkulim";
import { STAFF_PP1_LIST } from "@/data/staff-pp1";
import { generateRphDvmPdf } from "@/lib/generate-rph-dvm-pdf";
import {
  generateRphSvmCombinedPdf,
  SvmDailySlot,
} from "@/lib/generate-rph-svm-pdf";
import { addSubmission } from "@/lib/rph-store";

function createDefaultSvmSlot(hari = "Ahad"): SvmDailySlot {
  return {
    id: `slot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    tarikh: new Date().toISOString().slice(0, 10),
    hari,
    masaMula: "8.00 pagi",
    masaTamat: "9.00 pagi",
    kehadiranHadir: "",
    kehadiranJumlah: "",
    tahunSemester: SVM_TAHUN_SEMESTER_OPTIONS[0],
    program: SVM_PROGRAM_LIST[0],
    kursus: "",
    tema: "",
    tajuk: "",
    standardKandungan: "",
    standardPembelajaran: "",
    bahanSumber: "1. \n2. ",
    aktiviti: "1. \n2. \n3. ",
    refleksi: "",
    pentaksiran: {
      ujian: false,
      amali: false,
      latihan: false,
      lembaranKerja: false,
      pemerhatian: false,
      kuiz: false,
      lisan: false,
      lainLain: false,
      lainLainNyatakan: "",
    },
    catatan: "",
    kelasGantiMasa: "",
    kelasGantiTingkatan: "",
    kelasGantiSubjek: "",
    kelasGantiGuru: "",
  };
}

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

  // SVM State (DELIMa vs Non-DELIMa Multi-Day Builder)
  const [svmMode, setSvmMode] = useState<"no-delima" | "delima">("no-delima");
  const [svmWeek, setSvmWeek] = useState("M12");
  const [svmKursus, setSvmKursus] = useState("MODUL TERAS VOKASIONAL");
  const [svmSlots, setSvmSlots] = useState<SvmDailySlot[]>([
    createDefaultSvmSlot("Ahad"),
  ]);
  const [notif, setNotif] = useState<string | null>(null);

  const handleUpdateSvmSlot = (
    id: string,
    patch: Partial<SvmDailySlot>
  ) => {
    setSvmSlots((prev) =>
      prev.map((slot) => (slot.id === id ? { ...slot, ...patch } : slot))
    );
  };

  const handleAddSvmSlot = () => {
    const nextDay =
      SVM_HARI_OPTIONS[svmSlots.length % SVM_HARI_OPTIONS.length] || "Ahad";
    setSvmSlots((prev) => [...prev, createDefaultSvmSlot(nextDay)]);
  };

  const handleDuplicateSvmSlot = (slot: SvmDailySlot) => {
    setSvmSlots((prev) => [
      ...prev,
      {
        ...slot,
        id: `slot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        pentaksiran: { ...slot.pentaksiran },
      },
    ]);
  };

  const handleRemoveSvmSlot = (id: string) => {
    setSvmSlots((prev) =>
      prev.length > 1 ? prev.filter((s) => s.id !== id) : prev
    );
  };

  const handleGenerateSvmPdf = (e: React.FormEvent) => {
    e.preventDefault();
    const penyelia = selectedStaff?.penyeliaPP1 ?? "BELUM DITETAPKAN";

    generateRphSvmCombinedPdf({
      minggu: svmWeek,
      pensyarah: selectedPensyarah,
      penyeliaPP1: penyelia,
      slots: svmSlots,
    });

    const safeName = selectedPensyarah.split(" ")[0] || "Pensyarah";
    const subjectSummary = Array.from(
      new Set(svmSlots.map((s) => s.kursus || s.program).filter(Boolean))
    ).join(", ");

    addSubmission({
      id: `RPH-SVM-${svmWeek}-${Date.now()}`,
      aliran: "SVM",
      minggu: svmWeek,
      pensyarah: selectedPensyarah,
      penyeliaPP1: penyelia,
      program: "SIJIL VOKASIONAL MALAYSIA (SVM)",
      kodKursus: `${svmSlots.length} Slot PdP`,
      namaKursus: subjectSummary || "RPH SVM GABUNGAN MINGGUAN",
      tarikhHantar: new Date().toISOString().slice(0, 16).replace("T", " "),
      failPdfNama: `RPH_SVM_${svmWeek}_${safeName}.pdf`,
      pautanDrive: PORTAL_LINKS.dvmDriveFolder,
      status: "Menunggu Semakan",
      ulasanPenyelia: "",
    });

    setNotif(
      `1 Fail PDF RPH SVM (${svmSlots.length} slot hari/subjek) berjaya dijana & dimuat turun! Sila muat naik fail PDF tersebut ke Google Drive KV Kulim.`
    );
  };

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
        <div className="space-y-6">
          {/* Sub-mode Switcher: Tiada DELIMa vs Ada DELIMa */}
          <div className="card-institutional p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="inline-block px-2.5 py-1 rounded-lg bg-sky-50 text-sky-700 text-xs font-bold mb-1">
                ALIRAN SIJIL VOKASIONAL MALAYSIA (SVM)
              </span>
              <h2 className="text-lg font-extrabold text-kv-navy">
                Pilih Kaedah Penghantaran RPH SVM
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSvmMode("no-delima")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                  svmMode === "no-delima"
                    ? "bg-sky-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                Tiada Akaun DELIMa (Jana 1 PDF + Drive)
              </button>
              <button
                type="button"
                onClick={() => setSvmMode("delima")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                  svmMode === "delima"
                    ? "bg-kv-navy text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                Ada Akaun DELIMa (Google Classroom)
              </button>
            </div>
          </div>

          {svmMode === "no-delima" ? (
            <div className="space-y-6">
              {/* Drive Upload Banner */}
              <div className="rounded-2xl bg-sky-50 border border-sky-200 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
                  <div className="text-sm text-sky-950">
                    <p className="font-bold">
                      Penjana RPH SVM Mingguan (Semua Hari &amp; Subjek → 1 Fail PDF)
                    </p>
                    <p className="text-sky-800 mt-0.5">
                      Isi semua hari dan subjek yang diajar pada minggu ini. Apabila siap, klik <strong>Jana 1 Fail PDF</strong> dan muat naik ke folder Google Drive yang sama.
                    </p>
                  </div>
                </div>
                <a
                  href={PORTAL_LINKS.dvmDriveFolder}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-colors shrink-0"
                >
                  <FolderUp className="w-4 h-4" />
                  Upload PDF ke Google Drive
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <form onSubmit={handleGenerateSvmPdf} className="space-y-6">
                {/* Minggu & Ringkasan */}
                <div className="card-institutional p-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="w-full sm:w-64">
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
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-2 rounded-xl">
                      Jumlah Slot: {svmSlots.length} Hari / Subjek
                    </span>
                    <button
                      type="button"
                      onClick={handleAddSvmSlot}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      Tambah Hari / Subjek
                    </button>
                  </div>
                </div>

                {/* Dynamic Slots */}
                {svmSlots.map((slot, idx) => (
                  <div
                    key={slot.id}
                    className="card-institutional p-6 space-y-5 border-l-4 border-l-sky-600"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                      <h3 className="text-base font-extrabold text-kv-navy">
                        Slot #{idx + 1} — {slot.hari} ({slot.tarikh || "Tarikh"})
                      </h3>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => handleDuplicateSvmSlot(slot)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          Salin Slot
                        </button>
                        {svmSlots.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveSvmSlot(slot.id)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Padam
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Row 1: Tarikh, Hari, Masa, Kehadiran */}
                    <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          Tarikh
                        </label>
                        <input
                          type="date"
                          value={slot.tarikh}
                          onChange={(e) =>
                            handleUpdateSvmSlot(slot.id, { tarikh: e.target.value })
                          }
                          className="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          Hari
                        </label>
                        <select
                          value={slot.hari}
                          onChange={(e) =>
                            handleUpdateSvmSlot(slot.id, { hari: e.target.value })
                          }
                          className="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-xs bg-white font-semibold"
                        >
                          {SVM_HARI_OPTIONS.map((h) => (
                            <option key={h} value={h}>
                              {h}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          Masa Mula
                        </label>
                        <input
                          type="text"
                          value={slot.masaMula}
                          onChange={(e) =>
                            handleUpdateSvmSlot(slot.id, { masaMula: e.target.value })
                          }
                          placeholder="8.00 pagi"
                          className="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          Masa Tamat
                        </label>
                        <input
                          type="text"
                          value={slot.masaTamat}
                          onChange={(e) =>
                            handleUpdateSvmSlot(slot.id, { masaTamat: e.target.value })
                          }
                          placeholder="9.00 pagi"
                          className="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          Hadir
                        </label>
                        <input
                          type="text"
                          value={slot.kehadiranHadir}
                          onChange={(e) =>
                            handleUpdateSvmSlot(slot.id, {
                              kehadiranHadir: e.target.value,
                            })
                          }
                          placeholder="24"
                          className="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-xs text-center"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          Jumlah Pelajar
                        </label>
                        <input
                          type="text"
                          value={slot.kehadiranJumlah}
                          onChange={(e) =>
                            handleUpdateSvmSlot(slot.id, {
                              kehadiranJumlah: e.target.value,
                            })
                          }
                          placeholder="25"
                          className="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-xs text-center"
                        />
                      </div>
                    </div>

                    {/* Row 2: Tahun/Sem, Program, Kursus */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          Tahun / Semester
                        </label>
                        <select
                          value={slot.tahunSemester}
                          onChange={(e) =>
                            handleUpdateSvmSlot(slot.id, {
                              tahunSemester: e.target.value,
                            })
                          }
                          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs bg-white"
                        >
                          {SVM_TAHUN_SEMESTER_OPTIONS.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          Program / Bidang
                        </label>
                        <select
                          value={slot.program}
                          onChange={(e) =>
                            handleUpdateSvmSlot(slot.id, { program: e.target.value })
                          }
                          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs bg-white"
                        >
                          {SVM_PROGRAM_LIST.map((p) => (
                            <option key={p} value={p}>
                              {p}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          Kod &amp; Nama Kursus / Mata Pelajaran
                        </label>
                        <input
                          type="text"
                          required
                          value={slot.kursus}
                          onChange={(e) =>
                            handleUpdateSvmSlot(slot.id, { kursus: e.target.value })
                          }
                          placeholder="cth: ETE1013 SINGLE PHASE DRAWING / A01101 BAHASA MELAYU"
                          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                        />
                      </div>
                    </div>

                    {/* Row 3: Tema & Tajuk */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          Tema (jika berkenaan)
                        </label>
                        <input
                          type="text"
                          value={slot.tema}
                          onChange={(e) =>
                            handleUpdateSvmSlot(slot.id, { tema: e.target.value })
                          }
                          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          Tajuk
                        </label>
                        <input
                          type="text"
                          value={slot.tajuk}
                          onChange={(e) =>
                            handleUpdateSvmSlot(slot.id, { tajuk: e.target.value })
                          }
                          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                        />
                      </div>
                    </div>

                    {/* Row 4: Standard Kandungan & Standard Pembelajaran */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          Standard Kandungan
                        </label>
                        <textarea
                          rows={3}
                          value={slot.standardKandungan}
                          onChange={(e) =>
                            handleUpdateSvmSlot(slot.id, {
                              standardKandungan: e.target.value,
                            })
                          }
                          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          Standard Pembelajaran
                        </label>
                        <textarea
                          rows={3}
                          value={slot.standardPembelajaran}
                          onChange={(e) =>
                            handleUpdateSvmSlot(slot.id, {
                              standardPembelajaran: e.target.value,
                            })
                          }
                          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                        />
                      </div>
                    </div>

                    {/* Row 5: Bahan Sumber & Aktiviti */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          Bahan Sumber Pembelajaran
                        </label>
                        <textarea
                          rows={4}
                          value={slot.bahanSumber}
                          onChange={(e) =>
                            handleUpdateSvmSlot(slot.id, {
                              bahanSumber: e.target.value,
                            })
                          }
                          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          Aktiviti / Proses Pembelajaran
                        </label>
                        <textarea
                          rows={4}
                          value={slot.aktiviti}
                          onChange={(e) =>
                            handleUpdateSvmSlot(slot.id, { aktiviti: e.target.value })
                          }
                          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                        />
                      </div>
                    </div>

                    {/* Row 6: Refleksi & Pentaksiran */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          Refleksi
                        </label>
                        <textarea
                          rows={5}
                          value={slot.refleksi}
                          onChange={(e) =>
                            handleUpdateSvmSlot(slot.id, { refleksi: e.target.value })
                          }
                          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                        />
                      </div>

                      <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-2">
                        <div className="text-[11px] font-bold text-kv-navy uppercase">
                          Pentaksiran dan Penilaian
                        </div>
                        <div className="grid grid-cols-2 gap-1.5 text-xs">
                          {(
                            [
                              ["ujian", "Ujian / Peperiksaan"],
                              ["amali", "Amali / Eksperimen"],
                              ["latihan", "Latihan / Kerja Rumah"],
                              ["lembaranKerja", "Lembaran Kerja"],
                              ["pemerhatian", "Pemerhatian"],
                              ["kuiz", "Kuiz"],
                              ["lisan", "Lisan"],
                              ["lainLain", "Lain-lain"],
                            ] as const
                          ).map(([key, label]) => (
                            <label
                              key={key}
                              className="flex items-center gap-2 cursor-pointer"
                            >
                              <input
                                type="checkbox"
                                checked={slot.pentaksiran[key]}
                                onChange={(e) =>
                                  handleUpdateSvmSlot(slot.id, {
                                    pentaksiran: {
                                      ...slot.pentaksiran,
                                      [key]: e.target.checked,
                                    },
                                  })
                                }
                                className="w-3.5 h-3.5 rounded text-sky-600"
                              />
                              <span>{label}</span>
                            </label>
                          ))}
                        </div>
                        {slot.pentaksiran.lainLain && (
                          <input
                            type="text"
                            value={slot.pentaksiran.lainLainNyatakan}
                            onChange={(e) =>
                              handleUpdateSvmSlot(slot.id, {
                                pentaksiran: {
                                  ...slot.pentaksiran,
                                  lainLainNyatakan: e.target.value,
                                },
                              })
                            }
                            placeholder="Nyatakan pentaksiran lain..."
                            className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs bg-white"
                          />
                        )}
                      </div>
                    </div>

                    {/* Row 7: Catatan & Kelas Ganti */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          Catatan (Sebab tidak dapat melaksanakan PdPc)
                        </label>
                        <input
                          type="text"
                          value={slot.catatan}
                          onChange={(e) =>
                            handleUpdateSvmSlot(slot.id, { catatan: e.target.value })
                          }
                          placeholder="Kosongkan jika PdPc berjalan seperti biasa"
                          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={slot.kelasGantiMasa}
                          onChange={(e) =>
                            handleUpdateSvmSlot(slot.id, {
                              kelasGantiMasa: e.target.value,
                            })
                          }
                          placeholder="Kelas Ganti: Masa"
                          className="rounded-xl border border-slate-300 px-2.5 py-2 text-xs"
                        />
                        <input
                          type="text"
                          value={slot.kelasGantiTingkatan}
                          onChange={(e) =>
                            handleUpdateSvmSlot(slot.id, {
                              kelasGantiTingkatan: e.target.value,
                            })
                          }
                          placeholder="Kelas Ganti: Tingkatan/Kelas"
                          className="rounded-xl border border-slate-300 px-2.5 py-2 text-xs"
                        />
                        <input
                          type="text"
                          value={slot.kelasGantiSubjek}
                          onChange={(e) =>
                            handleUpdateSvmSlot(slot.id, {
                              kelasGantiSubjek: e.target.value,
                            })
                          }
                          placeholder="Kelas Ganti: Mata Pelajaran"
                          className="rounded-xl border border-slate-300 px-2.5 py-2 text-xs"
                        />
                        <input
                          type="text"
                          value={slot.kelasGantiGuru}
                          onChange={(e) =>
                            handleUpdateSvmSlot(slot.id, {
                              kelasGantiGuru: e.target.value,
                            })
                          }
                          placeholder="Kelas Ganti: Nama Guru Ganti"
                          className="rounded-xl border border-slate-300 px-2.5 py-2 text-xs"
                        />
                      </div>
                    </div>
                  </div>
                ))}

                {/* Bottom Action Bar */}
                <div className="card-institutional p-5 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={handleAddSvmSlot}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-kv-navy font-bold text-xs transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    Tambah Hari / Subjek Lagi ({svmSlots.length} slot)
                  </button>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={PORTAL_LINKS.dvmDriveFolder}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors"
                    >
                      <FolderUp className="w-4 h-4" />
                      Upload PDF ke Google Drive
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-md transition-colors"
                    >
                      <FileDown className="w-4 h-4" />
                      Jana 1 Fail PDF ({svmSlots.length} Slot Hari &amp; Subjek)
                    </button>
                  </div>
                </div>
              </form>
            </div>
          ) : (
            <div className="card-institutional p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
                <div>
                  <span className="inline-block px-2.5 py-1 rounded-lg bg-sky-50 text-sky-700 text-xs font-bold mb-1.5">
                    GOOGLE CLASSROOM • ID DELIMA (@moe-dl.edu.my)
                  </span>
                  <h2 className="text-xl font-extrabold text-kv-navy">
                    Penghantaran RPH SVM (Ada Akaun DELIMa)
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
      )}
    </div>
  );
}
