import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  FolderUp,
  GraduationCap,
  ShieldCheck,
  Users,
} from "lucide-react";
import { PORTAL_LINKS } from "@/data/kvkulim";
import { STAFF_PP1_LIST, UNIQUE_SUPERVISORS_PP1 } from "@/data/staff-pp1";

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-kv-navy via-kv-blue to-slate-900 text-white">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-amber-300 text-xs font-semibold mb-5">
              <GraduationCap className="w-4 h-4" />
              Kolej Vokasional Kulim • KPM [KHA5002]
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight mb-4">
              Portal Rancangan Pengajaran Harian (RPH)
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed mb-8">
              Platform bersepadu bertaraf IPT &amp; TVET untuk pengurusan,
              penghantaran mingguan, penjanaan PDF{" "}
              <span className="font-semibold text-amber-300">BKT-03-03a</span>,
              dan semakan Penyelia (PP1) bagi aliran{" "}
              <span className="font-semibold text-white">SVM</span> dan{" "}
              <span className="font-semibold text-white">DVM</span>.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/hantar-rph"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-kv-gold hover:bg-amber-500 text-kv-navy font-bold text-sm shadow-lg transition-all"
              >
                <FileText className="w-4 h-4" />
                Hantar / Jana RPH Sekarang
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/penyelia"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm transition-all"
              >
                <ShieldCheck className="w-4 h-4 text-amber-300" />
                Log Masuk Penyelia (PP1)
              </Link>
            </div>
          </div>

          {/* KPI Strip */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl bg-white/10 backdrop-blur border border-white/15 p-4">
              <div className="text-xs text-slate-300 font-medium">
                Jumlah Pensyarah (PYD)
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                {STAFF_PP1_LIST.length}
              </div>
              <div className="text-[11px] text-amber-300 mt-1">
                Rekod Rasmi KHA5002
              </div>
            </div>
            <div className="rounded-2xl bg-white/10 backdrop-blur border border-white/15 p-4">
              <div className="text-xs text-slate-300 font-medium">
                Pegawai Penilai (PP1)
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                {UNIQUE_SUPERVISORS_PP1.length}
              </div>
              <div className="text-[11px] text-amber-300 mt-1">
                Penyelia RPH Bertauliah
              </div>
            </div>
            <div className="rounded-2xl bg-white/10 backdrop-blur border border-white/15 p-4">
              <div className="text-xs text-slate-300 font-medium">
                Aliran Pengajian
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                SVM &amp; DVM
              </div>
              <div className="text-[11px] text-emerald-300 mt-1">
                DELIMa + BKT-03-03a
              </div>
            </div>
            <div className="rounded-2xl bg-white/10 backdrop-blur border border-white/15 p-4">
              <div className="text-xs text-slate-300 font-medium">
                Kekerapan Penghantaran
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                Mingguan
              </div>
              <div className="text-[11px] text-slate-200 mt-1">
                Minggu 1 – Minggu 17
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dual Track Section: SVM vs DVM */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* SVM Card */}
          <div className="card-institutional p-6 sm:p-8 border-t-4 border-t-sky-600">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="inline-block px-2.5 py-1 rounded-lg bg-sky-50 text-sky-700 text-xs font-bold mb-2">
                  ALIRAN 1 • SIJIL VOKASIONAL MALAYSIA
                </span>
                <h2 className="text-xl font-extrabold text-kv-navy">
                  RPH SVM (Google Classroom DELIMa)
                </h2>
              </div>
              <div className="w-11 h-11 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
                <BookOpen className="w-6 h-6" />
              </div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed mb-5">
              Pensyarah Sijil Vokasional Malaysia (SVM) menyediakan dan
              menghantar RPH mingguan secara terus melalui{" "}
              <strong className="text-slate-800">Google Classroom</strong>{" "}
              menggunakan ID rasmi{" "}
              <code className="px-1.5 py-0.5 rounded bg-slate-100 text-sky-800 text-xs">
                @moe-dl.edu.my
              </code>
              .
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={PORTAL_LINKS.svmClassroom}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors"
              >
                Buka Google Classroom (DELIMa)
                <ExternalLink className="w-4 h-4" />
              </a>
              <Link
                href="/panduan"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold transition-colors"
              >
                Panduan SVM
              </Link>
            </div>
          </div>

          {/* DVM Card */}
          <div className="card-institutional p-6 sm:p-8 border-t-4 border-t-indigo-700">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="inline-block px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-bold mb-2">
                  ALIRAN 2 • DIPLOMA VOKASIONAL MALAYSIA
                </span>
                <h2 className="text-xl font-extrabold text-kv-navy">
                  RPH DVM (BKT-03-03a &amp; Google Drive)
                </h2>
              </div>
              <div className="w-11 h-11 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                <FileSpreadsheet className="w-6 h-6" />
              </div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed mb-5">
              Pensyarah Diploma Vokasional Malaysia (DVM) mengisi Lesson Plan{" "}
              <strong className="text-slate-800">BKT-03-03a</strong>, menjana
              fail PDF, dan memuat naik fail PDF RPH mingguan ke folder rasmi{" "}
              <strong className="text-slate-800">Google Drive KV Kulim</strong>.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/hantar-rph?tab=dvm"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-sm font-semibold transition-colors"
              >
                <FileText className="w-4 h-4" />
                Jana PDF BKT-03-03a
              </Link>
              <a
                href={PORTAL_LINKS.dvmDriveFolder}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
              >
                <FolderUp className="w-4 h-4" />
                Upload PDF ke Drive
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Modules Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="mb-6">
          <h2 className="text-2xl font-extrabold text-kv-navy">
            Modul Utama Portal
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Akses pantas untuk pensyarah, penyelia (PP1), dan pentadbiran Unit RPH.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link
            href="/penyelia"
            className="card-institutional p-6 hover:shadow-md hover:border-kv-blue/40 transition-all group"
          >
            <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-kv-navy group-hover:text-kv-blue transition-colors">
              Portal Semakan Penyelia (PP1)
            </h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Log masuk khas Penyelia untuk menyemak status penghantaran mingguan
              pensyarah di bawah seliaan PP1, memberi ulasan, dan mengeksport laporan.
            </p>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-kv-blue mt-4">
              Log Masuk Penyelia <ArrowRight className="w-4 h-4" />
            </span>
          </Link>

          <Link
            href="/laporan"
            className="card-institutional p-6 hover:shadow-md hover:border-kv-blue/40 transition-all group"
          >
            <div className="w-11 h-11 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center mb-4">
              <BarChart3 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-kv-navy group-hover:text-kv-blue transition-colors">
              Laporan Admin (PP1)
            </h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Pantau laporan mingguan &amp; keseluruhan bagi melihat penilai PP1 yang
              telah atau belum menyemak RPH anak buahnya.
            </p>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-kv-blue mt-4">
              Buka Laporan Admin <ArrowRight className="w-4 h-4" />
            </span>
          </Link>

          <Link
            href="/organisasi"
            className="card-institutional p-6 hover:shadow-md hover:border-kv-blue/40 transition-all group"
          >
            <div className="w-11 h-11 rounded-xl bg-blue-100 text-kv-blue flex items-center justify-center mb-4">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-kv-navy group-hover:text-kv-blue transition-colors">
              Carta Organisasi &amp; Direktori PP1
            </h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Paparan Carta Organisasi Unit RPH KV Kulim berserta senarai lengkap{" "}
              {STAFF_PP1_LIST.length} pensyarah dan padanan Penyelia PP1 masing-masing.
            </p>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-kv-blue mt-4">
              Lihat Direktori <ArrowRight className="w-4 h-4" />
            </span>
          </Link>

          <Link
            href="/panduan"
            className="card-institutional p-6 hover:shadow-md hover:border-kv-blue/40 transition-all group"
          >
            <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
              <CalendarClock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-kv-navy group-hover:text-kv-blue transition-colors">
              Panduan &amp; Takwim Penghantaran
            </h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Tatacara lengkap mengisi RPH SVM (DELIMa) dan RPH DVM (BKT-03-03a),
              format penamaan fail PDF, serta jadual semakan mingguan.
            </p>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-kv-blue mt-4">
              Baca Panduan <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </section>

      {/* Workflow Summary Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
              <CheckCircle2 className="w-4 h-4" />
              Piawaian Kualiti Akademik KV Kulim
            </div>
            <h3 className="text-xl font-extrabold text-kv-navy">
              Aliran Kerja Mingguan Yang Seragam &amp; Telus
            </h3>
            <p className="text-sm text-slate-600 max-w-2xl">
              Setiap pensyarah menghantar RPH mengikut minggu akademik semasa dan
              disemak terus oleh Pegawai Penilai 1 (PP1) bagi memastikan pematuhan
              kurikulum TVET dan audit akademik kolej.
            </p>
          </div>
          <Link
            href="/hantar-rph"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-kv-navy hover:bg-kv-blue text-white font-semibold text-sm transition-colors"
          >
            Mulakan Penghantaran
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
