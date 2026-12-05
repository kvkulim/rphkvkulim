export const PORTAL_LINKS = {
  svmClassroom: "https://classroom.google.com/",
  dvmDriveFolder:
    "https://drive.google.com/drive/folders/1GmZxZD3-M0-TWyQghf_Z22yjK9gKMcEG",
  canvaReference: "https://rphkvkulim.my.canva.site/web-integrasi-rph-kv-kulim",
};

export interface OrgMember {
  id: string;
  role: string;
  name: string;
  level: 1 | 2 | 3 | 4;
  badge?: string;
}

export const ORG_CHART_UNIT_RPH: OrgMember[] = [
  {
    id: "pengarah",
    role: "Pengarah",
    name: "Puan Hajah Ruzaina binti Ahmad @ Abdul Razak",
    level: 1,
    badge: "Penaung",
  },
  {
    id: "tpa",
    role: "Timbalan Pengarah Akademik",
    name: "Encik Mohamad Zaki bin Abdullah",
    level: 2,
    badge: "Penasihat",
  },
  {
    id: "penyelaras",
    role: "Penyelaras Unit RPH",
    name: "Encik Mior Muhammad Mahadhir bin Zahari",
    level: 3,
    badge: "Penyelaras",
  },
  {
    id: "ajk-dvm",
    role: "AJK RPH DVM",
    name: "Puan Nur Azizah binti Nozori",
    level: 4,
    badge: "Aliran DVM",
  },
  {
    id: "ajk-svm",
    role: "AJK RPH SVM",
    name: "Puan Hazira binti Abdul Latif",
    level: 4,
    badge: "Aliran SVM",
  },
];

export const DVM_PROGRAMMES = [
  "DIPLOMA PENGURUSAN PERNIAGAAN",
  "DIPLOMA TEKNOLOGI MAKLUMAT",
  "DIPLOMA TEKNOLOGI ELEKTRIK",
  "DIPLOMA TEKNOLOGI ELEKTRONIK",
  "DIPLOMA TEKNOLOGI PEMESINAN INDUSTRI",
  "DIPLOMA TEKNOLOGI KIMPALAN",
  "DIPLOMA TEKNOLOGI AUTOMOTIF",
  "DIPLOMA TEKNOLOGI PENYEJUKAN DAN PENYAMANAN UDARA",
  "DIPLOMA TEKNOLOGI PEMBINAAN",
];

export const ACADEMIC_WEEKS = Array.from({ length: 17 }, (_, i) => ({
  code: `M${i + 1}`,
  label: `Minggu ${i + 1}`,
}));
