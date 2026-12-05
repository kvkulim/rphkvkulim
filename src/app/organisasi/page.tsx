"use client";

import { useMemo, useState } from "react";
import { Image as ImageIcon, Search, Users } from "lucide-react";
import { ORG_CHART_UNIT_RPH } from "@/data/kvkulim";
import { STAFF_PP1_LIST, UNIQUE_SUPERVISORS_PP1 } from "@/data/staff-pp1";

export default function OrganisasiPage() {
  const [search, setSearch] = useState("");
  const [selectedPP1, setSelectedPP1] = useState("SEMUA");
  const [showPoster, setShowPoster] = useState(false);

  const filteredStaff = useMemo(() => {
    const q = search.trim().toLowerCase();
    return STAFF_PP1_LIST.filter((item) => {
      if (selectedPP1 !== "SEMUA" && item.penyeliaPP1 !== selectedPP1) {
        return false;
      }
      if (!q) return true;
      return (
        item.nama.toLowerCase().includes(q) ||
        item.penyeliaPP1.toLowerCase().includes(q) ||
        item.jawatan.toLowerCase().includes(q)
      );
    });
  }, [search, selectedPP1]);

  const level1 = ORG_CHART_UNIT_RPH.filter((m) => m.level === 1);
  const level2 = ORG_CHART_UNIT_RPH.filter((m) => m.level === 2);
  const level3 = ORG_CHART_UNIT_RPH.filter((m) => m.level === 3);
  const level4 = ORG_CHART_UNIT_RPH.filter((m) => m.level === 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-kv-navy text-amber-300 text-xs font-bold mb-2">
            STRUKTUR &amp; DIREKTORI RASMI KHA5002
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-kv-navy">
            Carta Organisasi &amp; Senarai Pensyarah (PP1)
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Carta Organisasi Unit RPH berserta senarai lengkap {STAFF_PP1_LIST.length}{" "}
            pensyarah dan Pegawai Penilai 1 (PP1) masing-masing.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowPoster((v) => !v)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-kv-navy text-xs font-bold shadow-sm transition-colors self-start"
        >
          <ImageIcon className="w-4 h-4 text-kv-blue" />
          {showPoster ? "Tutup Poster Asal" : "Lihat Poster Carta Rasmi"}
        </button>
      </div>

      {showPoster && (
        <div className="card-institutional p-4 sm:p-6 flex flex-col items-center">
          <img
            src={
              process.env.NODE_ENV === "production"
                ? "/rphkvkulim/images/carta-organisasi.jpg"
                : "/images/carta-organisasi.jpg"
            }
            alt="Carta Organisasi Unit RPH KV Kulim"
            className="max-h-[650px] w-auto rounded-xl shadow-md border border-slate-200"
          />
        </div>
      )}

      {/* Interactive Org Chart */}
      <section className="card-institutional p-6 sm:p-8">
        <h2 className="text-lg font-extrabold text-kv-navy text-center mb-6">
          Carta Organisasi Unit RPH Kolej Vokasional Kulim
        </h2>

        <div className="flex flex-col items-center space-y-5">
          {/* Level 1: Pengarah */}
          {level1.map((m) => (
            <div
              key={m.id}
              className="w-full max-w-md rounded-2xl bg-gradient-to-r from-kv-navy to-kv-blue text-white p-4 text-center shadow-md"
            >
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                {m.role}
              </div>
              <div className="text-sm sm:text-base font-extrabold mt-1">
                {m.name}
              </div>
            </div>
          ))}

          <div className="w-0.5 h-5 bg-slate-300" />

          {/* Level 2: TPA */}
          {level2.map((m) => (
            <div
              key={m.id}
              className="w-full max-w-md rounded-2xl bg-slate-800 text-white p-4 text-center shadow-sm"
            >
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                {m.role}
              </div>
              <div className="text-sm sm:text-base font-bold mt-1">
                {m.name}
              </div>
            </div>
          ))}

          <div className="w-0.5 h-5 bg-slate-300" />

          {/* Level 3: Penyelaras */}
          {level3.map((m) => (
            <div
              key={m.id}
              className="w-full max-w-md rounded-2xl bg-amber-50 border-2 border-kv-gold p-4 text-center"
            >
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
                {m.role}
              </div>
              <div className="text-sm sm:text-base font-extrabold text-kv-navy mt-1">
                {m.name}
              </div>
            </div>
          ))}

          <div className="w-0.5 h-5 bg-slate-300" />

          {/* Level 4: AJK DVM & AJK SVM */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl">
            {level4.map((m) => (
              <div
                key={m.id}
                className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-center"
              >
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-kv-navy text-white text-[10px] font-bold mb-1.5">
                  {m.badge}
                </span>
                <div className="text-xs font-bold uppercase text-kv-blue">
                  {m.role}
                </div>
                <div className="text-sm font-extrabold text-kv-navy mt-1">
                  {m.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Directory Table */}
      <section className="card-institutional p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Users className="w-5 h-5 text-kv-blue" />
            <div>
              <h2 className="text-lg font-extrabold text-kv-navy">
                Direktori Pensyarah &amp; Penyelia (PP1 Sahaja)
              </h2>
              <p className="text-xs text-slate-500">
                Memaparkan {filteredStaff.length} daripada {STAFF_PP1_LIST.length}{" "}
                rekod rasmi.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari nama pensyarah / PP1..."
                className="pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-sm w-full sm:w-64"
              />
            </div>

            <select
              value={selectedPP1}
              onChange={(e) => setSelectedPP1(e.target.value)}
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white font-semibold"
            >
              <option value="SEMUA">
                Semua Penyelia PP1 ({UNIQUE_SUPERVISORS_PP1.length})
              </option>
              {UNIQUE_SUPERVISORS_PP1.map((pp1) => (
                <option key={pp1} value={pp1}>
                  PP1: {pp1}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-kv-navy text-white text-xs uppercase">
                <th className="py-3 px-4 w-14">Bil</th>
                <th className="py-3 px-4">Nama Pensyarah (PYD)</th>
                <th className="py-3 px-4">Jawatan &amp; Gred</th>
                <th className="py-3 px-4">Penyelia (PP1)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStaff.map((row) => (
                <tr key={row.bil} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 font-semibold text-slate-500">
                    {row.bil}
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-bold text-kv-navy">{row.nama}</div>
                    {row.status !== "BERKHIDMAT DI SEKOLAH" && (
                      <span className="inline-block mt-0.5 px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-bold">
                        {row.status}
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-600">
                    <div>{row.jawatan}</div>
                    <div className="font-semibold text-slate-500">{row.gred}</div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-bold text-kv-blue">
                      {row.penyeliaPP1}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {row.jawatanPP1}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
