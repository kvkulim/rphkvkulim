"use client";

import { useState } from "react";
import {
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  FileSpreadsheet,
  HelpCircle,
} from "lucide-react";
import { PORTAL_LINKS } from "@/data/kvkulim";

export default function PanduanPage() {
  const [tab, setTab] = useState<"svm" | "dvm">("dvm");

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <span className="inline-block px-3 py-1 rounded-full bg-kv-navy text-amber-300 text-xs font-bold mb-2">
          PANDUAN PENGGUNA &amp; SOP
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-kv-navy">
          Panduan Mengisi &amp; Menghantar RPH
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Rujukan lengkap tatacara penyediaan RPH mingguan bagi aliran SVM dan DVM
          di Kolej Vokasional Kulim.
        </p>
      </div>

      {/* Tab */}
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => setTab("dvm")}
          className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-colors ${
            tab === "dvm"
              ? "bg-indigo-700 text-white"
              : "bg-white border border-slate-200 text-slate-700"
          }`}
        >
          Panduan RPH DVM (BKT-03-03a)
        </button>
        <button
          type="button"
          onClick={() => setTab("svm")}
          className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-colors ${
            tab === "svm"
              ? "bg-sky-600 text-white"
              : "bg-white border border-slate-200 text-slate-700"
          }`}
        >
          Panduan RPH SVM (DELIMa)
        </button>
      </div>

      {tab === "dvm" ? (
        <div className="card-institutional p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
            <FileSpreadsheet className="w-6 h-6 text-indigo-700" />
            <h2 className="text-xl font-extrabold text-kv-navy">
              Tatacara Penyediaan RPH DVM (Lesson Plan BKT-03-03a)
            </h2>
          </div>

          <ol className="space-y-4 text-sm text-slate-700 list-decimal pl-5">
            <li>
              <strong>Lengkapkan Maklumat Kursus:</strong> Pastikan{" "}
              <em>Programme</em>, <em>Course</em>, <em>Code</em>,{" "}
              <em>Semester</em>, <em>Tahun</em>, dan <em>Credit</em> diisi
              tepat mengikut Silibus / Syllabus DVM terkini.
            </li>
            <li>
              <strong>Isi Kandungan Mingguan &amp; Jam Interaksi:</strong>{" "}
              Masukkan topik/subtopik di ruangan <em>Course Content</em>,{" "}
              <em>Topics of Practical Work</em> (jika ada amali), serta jam{" "}
              <em>F2F Interaction</em> dan <em>Non F2F Interaction</em>.
            </li>
            <li>
              <strong>Tulis Refleksi PdP:</strong> Catat bilangan pelajar yang
              mencapai objektif serta tindakan susulan di ruangan{" "}
              <em>Reflection</em>. Tandakan status aktiviti kolej/cuti jika
              berkaitan.
            </li>
            <li>
              <strong>Jana &amp; Eksport Fail PDF:</strong> Gunakan menu{" "}
              <strong>Hantar &amp; Jana RPH</strong> di portal ini (atau sistem
              Apps Script sedia ada) untuk mengeksport fail PDF berformat{" "}
              <code>BKT-03-03a</code>.
            </li>
            <li>
              <strong>Muat Naik ke Google Drive KV Kulim:</strong> Namakan fail
              dengan format jelas (contoh:{" "}
              <code>RPH_DVM_M12_UBF1153_NAMA.pdf</code>) dan muat naik ke{" "}
              <a
                href={PORTAL_LINKS.dvmDriveFolder}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-700 font-bold hover:underline inline-flex items-center gap-1"
              >
                Folder Google Drive RPH DVM <ExternalLink className="w-3.5 h-3.5" />
              </a>
              .
            </li>
          </ol>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Kaedah A: Ada DELIMa */}
          <div className="card-institutional p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
              <BookOpen className="w-6 h-6 text-sky-600" />
              <h2 className="text-xl font-extrabold text-kv-navy">
                Kaedah A: Pensyarah SVM Ada Akaun DELIMa (Google Classroom)
              </h2>
            </div>

            <ol className="space-y-3 text-sm text-slate-700 list-decimal pl-5">
              <li>
                <strong>Log Masuk ID DELIMa:</strong> Gunakan akaun rasmi Google
                DELIMa (<code>@moe-dl.edu.my</code>) untuk mengakses Google
                Classroom Unit RPH KV Kulim.
              </li>
              <li>
                <strong>Pilih Tugasan Minggu Semasa:</strong> Buka kelas semakan
                mengikut penyelia PP1 masing-masing dan pilih tugasan minggu
                semasa (cth: Minggu 1 – Minggu 20).
              </li>
              <li>
                <strong>Muat Naik &amp; Tekan &ldquo;Turn In&rdquo;:</strong>{" "}
                Lampirkan RPH SVM anda dan pastikan anda menekan butang{" "}
                <em>Turn In</em> sebelum tarikh akhir mingguan.
              </li>
            </ol>
          </div>

          {/* Kaedah B: Tiada DELIMa */}
          <div className="card-institutional p-6 sm:p-8 space-y-5 border-t-4 border-t-sky-600">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-md bg-sky-100 text-sky-800 text-[11px] font-bold mb-1">
                  KHAS UNTUK TIADA AKAUN DELIMA
                </span>
                <h2 className="text-xl font-extrabold text-kv-navy">
                  Kaedah B: Pensyarah SVM Tiada Akaun DELIMa (Jana 1 PDF + Google Drive)
                </h2>
              </div>
              <a
                href={PORTAL_LINKS.dvmDriveFolder}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shrink-0 self-start"
              >
                Folder Google Drive <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <ol className="space-y-3.5 text-sm text-slate-700 list-decimal pl-5">
              <li>
                <strong>Buka Halaman Hantar &amp; Jana RPH:</strong> Pilih tab{" "}
                <strong>Aliran SVM</strong> dan pastikan mod{" "}
                <strong>&ldquo;Tiada Akaun DELIMa (Jana 1 PDF + Drive)&rdquo;</strong>{" "}
                dipilih.
              </li>
              <li>
                <strong>Pilih Nama &amp; Minggu:</strong> Pilih nama anda
                daripada senarai rasmi (nama <strong>Penyelia PP1</strong> akan
                dipadankan automatik) dan pilih <strong>Minggu Akademik</strong>.
              </li>
              <li>
                <strong>Isi Slot Hari &amp; Subjek Pertama:</strong> Lengkapkan
                maklumat <em>Tarikh, Hari, Masa, Kehadiran, Tahun/Semester,
                Program, Kod/Nama Kursus, Tajuk, Standard Kandungan, Standard
                Pembelajaran, Bahan Sumber, Aktiviti, Refleksi</em> dan tandakan
                kotak <em>Pentaksiran &amp; Penilaian</em>.
              </li>
              <li>
                <strong>Tambah Semua Hari Mengajar &amp; Subjek:</strong> Klik
                butang <strong>&ldquo;+ Tambah Hari / Subjek&rdquo;</strong> (atau{" "}
                <strong>&ldquo;Salin Slot&rdquo;</strong>) untuk memasukkan
                kesemua hari dan mata pelajaran yang diajar pada minggu tersebut.
              </li>
              <li>
                <strong>Jana 1 Fail PDF Gabungan:</strong> Klik{" "}
                <strong>&ldquo;Jana 1 Fail PDF&rdquo;</strong>. Portal akan
                menggabungkan kesemua hari dan subjek menjadi{" "}
                <strong>1 fail PDF sahaja</strong> (<code>RPH_SVM_M12_NAMA.pdf</code>).
              </li>
              <li>
                <strong>Muat Naik ke Google Drive:</strong> Klik butang{" "}
                <strong>&ldquo;Upload PDF ke Google Drive&rdquo;</strong> dan
                muat naik fail PDF gabungan tersebut ke dalam folder Google Drive
                rasmi KV Kulim (folder yang sama seperti pensyarah DVM).
              </li>
            </ol>
          </div>
        </div>
      )}

      {/* Schedule & FAQ */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card-institutional p-6 space-y-3">
          <div className="flex items-center gap-2 text-kv-navy font-extrabold">
            <CalendarDays className="w-5 h-5 text-kv-blue" />
            <h3>Jadual Penghantaran Mingguan</h3>
          </div>
          <ul className="space-y-2 text-sm text-slate-600">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Penghantaran RPH: Setiap minggu mengikut takwim akademik</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Semakan oleh Penyelia (PP1): Selepas penghantaran mingguan</span>
            </li>
          </ul>
        </div>

        <div className="card-institutional p-6 space-y-3">
          <div className="flex items-center gap-2 text-kv-navy font-extrabold">
            <HelpCircle className="w-5 h-5 text-amber-600" />
            <h3>Soalan Lazim (FAQ)</h3>
          </div>
          <div className="text-sm text-slate-600 space-y-2">
            <p>
              <strong>Siapakah penyelia RPH saya?</strong> Penyelia anda ialah{" "}
              <strong>Pegawai Penilai 1 (PP1)</strong> seperti dalam senarai
              rasmi di halaman <em>Organisasi &amp; PP1</em>.
            </p>
            <p>
              <strong>Bagaimana jika pensyarah SVM tiada akaun DELIMa?</strong>{" "}
              Gunakan mod <em>Tiada Akaun DELIMa</em> di tab SVM halaman{" "}
              <em>Hantar &amp; Jana RPH</em> untuk mengisi semua hari/subjek,
              menjana 1 fail PDF gabungan, dan memuat naik ke Google Drive yang
              sama seperti DVM.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
