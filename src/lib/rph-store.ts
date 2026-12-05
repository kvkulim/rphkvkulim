import { STAFF_PP1_LIST } from "@/data/staff-pp1";

export type AliranType = "SVM" | "DVM";
export type ReviewStatus = "Menunggu Semakan" | "Disahkan" | "Perlu Pembetulan";

export interface RphSubmission {
  id: string;
  aliran: AliranType;
  minggu: string;
  pensyarah: string;
  penyeliaPP1: string;
  program: string;
  kodKursus: string;
  namaKursus: string;
  tarikhHantar: string;
  failPdfNama: string;
  pautanDrive?: string;
  status: ReviewStatus;
  ulasanPenyelia: string;
  tarikhSemak?: string;
}

const STORAGE_KEY = "kvkulim_rph_submissions_v1";

function createSeedSubmissions(): RphSubmission[] {
  const sampleIndices = [14, 15, 58, 64, 65, 66, 72, 80, 97, 101];
  const statuses: ReviewStatus[] = [
    "Disahkan",
    "Menunggu Semakan",
    "Disahkan",
    "Menunggu Semakan",
    "Perlu Pembetulan",
    "Disahkan",
    "Menunggu Semakan",
    "Disahkan",
    "Menunggu Semakan",
    "Disahkan",
  ];

  const results: RphSubmission[] = [];
  sampleIndices.forEach((idx, i) => {
    const staff = STAFF_PP1_LIST[idx];
    if (!staff) return;
    const isDvm = i % 2 === 0;
    const status = statuses[i % statuses.length];
    results.push({
      id: `RPH-2026-M12-${staff.bil}`,
      aliran: isDvm ? "DVM" : "SVM",
      minggu: "M12",
      pensyarah: staff.nama,
      penyeliaPP1: staff.penyeliaPP1,
      program: isDvm
        ? "DIPLOMA PENGURUSAN PERNIAGAAN"
        : "SIJIL VOKASIONAL MALAYSIA",
      kodKursus: isDvm ? "UBF1153" : "SVM-AKD",
      namaKursus: isDvm ? "PRINSIP PERAKAUNAN" : "MODUL TERAS VOKASIONAL",
      tarikhHantar: "2026-04-16 09:30",
      failPdfNama: isDvm
        ? `RPH_DVM_M12_${staff.nama.split(" ")[0]}.pdf`
        : `RPH_SVM_M12_${staff.nama.split(" ")[0]}.pdf`,
      pautanDrive: isDvm
        ? "https://drive.google.com/drive/folders/1GmZxZD3-M0-TWyQghf_Z22yjK9gKMcEG"
        : "https://classroom.google.com/",
      status,
      ulasanPenyelia:
        status === "Disahkan"
          ? "RPH lengkap dan selaras dengan silibus semasa."
          : status === "Perlu Pembetulan"
          ? "Sila lengkapkan bahagian refleksi PdP minggu ini."
          : "",
      tarikhSemak: status !== "Menunggu Semakan" ? "2026-04-16 14:15" : undefined,
    });
  });
  return results;
}

export function loadSubmissions(): RphSubmission[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seed = createSeedSubmissions();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(raw) as RphSubmission[];
  } catch {
    return createSeedSubmissions();
  }
}

export function saveSubmissions(items: RphSubmission[]): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function addSubmission(item: RphSubmission): RphSubmission[] {
  const current = loadSubmissions();
  const next = [item, ...current];
  saveSubmissions(next);
  return next;
}

export function updateSubmissionReview(
  id: string,
  status: ReviewStatus,
  ulasanPenyelia: string
): RphSubmission[] {
  const current = loadSubmissions();
  const now = new Date().toISOString().slice(0, 16).replace("T", " ");
  const next = current.map((item) =>
    item.id === id
      ? { ...item, status, ulasanPenyelia, tarikhSemak: now }
      : item
  );
  saveSubmissions(next);
  return next;
}

export function resetDemoSubmissions(): RphSubmission[] {
  const seed = createSeedSubmissions();
  saveSubmissions(seed);
  return seed;
}
