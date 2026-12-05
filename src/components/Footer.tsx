import Link from "next/link";
import { PORTAL_LINKS } from "@/data/kvkulim";

export default function Footer() {
  return (
    <footer className="bg-kv-navy text-slate-300 border-t border-slate-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-white font-bold text-base mb-2">
            Kolej Vokasional Kulim [KHA5002]
          </h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Jalan Junjong, 09000 Kulim, Kedah Darul Aman.
            <br />
            Tel: 04-4905432 • Faks: 04-4952660
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm mb-3">
            Pautan Portal
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/hantar-rph" className="hover:text-amber-300 transition-colors">
                Hantar &amp; Jana RPH (SVM / DVM)
              </Link>
            </li>
            <li>
              <Link href="/penyelia" className="hover:text-amber-300 transition-colors">
                Portal Semakan Penyelia (PP1)
              </Link>
            </li>
            <li>
              <Link href="/organisasi" className="hover:text-amber-300 transition-colors">
                Carta Organisasi &amp; Senarai PP1
              </Link>
            </li>
            <li>
              <Link href="/panduan" className="hover:text-amber-300 transition-colors">
                Panduan Mengisi RPH
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm mb-3">
            Integrasi Google Workspace
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href={PORTAL_LINKS.svmClassroom}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-300 transition-colors"
              >
                Google Classroom (RPH SVM - DELIMa) ↗
              </a>
            </li>
            <li>
              <a
                href={PORTAL_LINKS.dvmDriveFolder}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-300 transition-colors"
              >
                Google Drive Upload PDF RPH DVM ↗
              </a>
            </li>
            <li>
              <Link href="/laporan" className="hover:text-amber-300 transition-colors">
                Laporan Mingguan &amp; Keseluruhan Admin
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800/80 py-4 px-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} Unit RPH Kolej Vokasional Kulim. Dibangunkan untuk piawaian TVET &amp; IPT.
      </div>
    </footer>
  );
}
