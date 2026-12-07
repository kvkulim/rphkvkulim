import { jsPDF } from "jspdf";

export interface SvmPentaksiran {
  ujian: boolean;
  amali: boolean;
  latihan: boolean;
  lembaranKerja: boolean;
  pemerhatian: boolean;
  kuiz: boolean;
  lisan: boolean;
  lainLain: boolean;
  lainLainNyatakan: string;
}

export interface SvmDailySlot {
  id: string;
  tarikh: string;
  hari: string;
  masaMula: string;
  masaTamat: string;
  kehadiranHadir: string;
  kehadiranJumlah: string;
  tahunSemester: string;
  program: string;
  kursus: string;
  tema: string;
  tajuk: string;
  standardKandungan: string;
  standardPembelajaran: string;
  bahanSumber: string;
  aktiviti: string;
  refleksi: string;
  pentaksiran: SvmPentaksiran;
  catatan: string;
  kelasGantiMasa: string;
  kelasGantiTingkatan: string;
  kelasGantiSubjek: string;
  kelasGantiGuru: string;
}

export interface SvmWeeklyPdfInput {
  minggu: string;
  pensyarah: string;
  penyeliaPP1: string;
  slots: SvmDailySlot[];
}

export function generateRphSvmCombinedPdf(input: SvmWeeklyPdfInput): void {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 210mm
  const margin = 12;
  const contentWidth = pageWidth - margin * 2; // 186mm

  input.slots.forEach((slot, index) => {
    if (index > 0) {
      doc.addPage();
    }

    let y = 12;

    // Header
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text("KOLEJ VOKASIONAL KULIM", pageWidth / 2, y, { align: "center" });
    y += 5;
    doc.setFontSize(12);
    doc.text("RANCANGAN PENGAJARAN HARIAN (SVM)", pageWidth / 2, y, {
      align: "center",
    });
    y += 4;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text(
      `Slot ${index + 1} daripada ${input.slots.length} • Pensyarah: ${input.pensyarah}`,
      pageWidth / 2,
      y,
      { align: "center" }
    );
    y += 4;

    // Top Meta Box
    doc.setDrawColor(60);
    doc.setLineWidth(0.3);
    doc.rect(margin, y, contentWidth, 21);
    doc.line(margin, y + 7, margin + contentWidth, y + 7);
    doc.line(margin, y + 14, margin + contentWidth, y + 14);
    doc.line(margin + contentWidth / 2, y, margin + contentWidth / 2, y + 14);

    doc.setFontSize(8.5);
    // Row 1
    doc.setFont("helvetica", "bold");
    doc.text("MINGGU :", margin + 2, y + 4.8);
    doc.setFont("helvetica", "normal");
    doc.text(input.minggu, margin + 22, y + 4.8);

    doc.setFont("helvetica", "bold");
    doc.text("TARIKH :", margin + contentWidth / 2 + 2, y + 4.8);
    doc.setFont("helvetica", "normal");
    doc.text(slot.tarikh || "-", margin + contentWidth / 2 + 22, y + 4.8);

    // Row 2
    doc.setFont("helvetica", "bold");
    doc.text("HARI :", margin + 2, y + 11.8);
    doc.setFont("helvetica", "normal");
    doc.text(slot.hari || "-", margin + 22, y + 11.8);

    doc.setFont("helvetica", "bold");
    doc.text("MASA :", margin + contentWidth / 2 + 2, y + 11.8);
    doc.setFont("helvetica", "normal");
    doc.text(
      `${slot.masaMula || "-"} - ${slot.masaTamat || "-"}`,
      margin + contentWidth / 2 + 22,
      y + 11.8
    );

    // Row 3
    doc.setFont("helvetica", "bold");
    doc.text("KEHADIRAN :", margin + 2, y + 18.8);
    doc.setFont("helvetica", "normal");
    doc.text(
      `${slot.kehadiranHadir || "-"} / ${slot.kehadiranJumlah || "-"}`,
      margin + 26,
      y + 18.8
    );

    y += 23;

    // Helper to draw labeled box
    const drawRowBox = (label: string, value: string, minH: number) => {
      const labelColW = 52;
      const valLines = doc.splitTextToSize(
        value.trim() || "-",
        contentWidth - labelColW - 4
      );
      const neededH = Math.max(minH, valLines.length * 4 + 4);
      doc.rect(margin, y, contentWidth, neededH);
      doc.line(margin + labelColW, y, margin + labelColW, y + neededH);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8);
      const lblLines = doc.splitTextToSize(label, labelColW - 4);
      doc.text(lblLines, margin + 2, y + 4.8);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.2);
      doc.text(valLines, margin + labelColW + 2, y + 4.8);
      y += neededH;
    };

    drawRowBox("TAHUN / SEMESTER", slot.tahunSemester, 7.5);
    drawRowBox(
      "PROGRAM / KURSUS",
      `${slot.program}${slot.kursus ? ` — ${slot.kursus}` : ""}`,
      9
    );
    drawRowBox("TEMA (jika berkenaan)", slot.tema, 7.5);
    drawRowBox("TAJUK", slot.tajuk, 8);
    drawRowBox("STANDARD KANDUNGAN", slot.standardKandungan, 16);
    drawRowBox("STANDARD PEMBELAJARAN", slot.standardPembelajaran, 18);
    drawRowBox("BAHAN SUMBER PEMBELAJARAN", slot.bahanSumber, 16);
    drawRowBox("AKTIVITI / PROSES PEMBELAJARAN", slot.aktiviti, 28);

    // Reflection + Pentaksiran split box
    const reflH = 44;
    const splitX = margin + 105;
    doc.rect(margin, y, contentWidth, reflH);
    doc.line(splitX, y, splitX, y + reflH);

    // Left: Refleksi
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.text("REFLEKSI :", margin + 2, y + 4.8);
    doc.setFont("helvetica", "normal");
    const reflLines = doc.splitTextToSize(slot.refleksi || "-", 101);
    doc.text(reflLines, margin + 2, y + 9.5);

    // Right: Pentaksiran dan Penilaian
    doc.setFont("helvetica", "bold");
    doc.text("PENTAKSIRAN DAN PENILAIAN", splitX + 2, y + 4.8);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    const checks: [string, boolean][] = [
      ["Ujian / Peperiksaan", slot.pentaksiran.ujian],
      ["Amali / Eksperimen", slot.pentaksiran.amali],
      ["Latihan / Kerja Rumah", slot.pentaksiran.latihan],
      ["Lembaran Kerja", slot.pentaksiran.lembaranKerja],
      ["Pemerhatian", slot.pentaksiran.pemerhatian],
      ["Kuiz", slot.pentaksiran.kuiz],
      ["Lisan", slot.pentaksiran.lisan],
      [
        `Lain-lain${slot.pentaksiran.lainLainNyatakan ? `: ${slot.pentaksiran.lainLainNyatakan}` : ""}`,
        slot.pentaksiran.lainLain,
      ],
    ];
    checks.forEach(([lbl, val], idx) => {
      const cy = y + 9.2 + idx * 4.1;
      doc.text(`${val ? "[ / ]" : "[   ]"} ${lbl}`, splitX + 2, cy);
    });

    y += reflH;

    // Catatan + Kelas Ganti
    const catH = 22;
    doc.rect(margin, y, contentWidth, catH);
    doc.line(splitX, y, splitX, y + catH);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.text("CATATAN (Jika tiada PdPc) :", margin + 2, y + 4.5);
    doc.setFont("helvetica", "normal");
    const catLines = doc.splitTextToSize(slot.catatan || "-", 101);
    doc.text(catLines, margin + 2, y + 9);

    doc.setFont("helvetica", "bold");
    doc.text("KELAS GANTI", splitX + 2, y + 4.5);
    doc.setFont("helvetica", "normal");
    doc.text(`Masa: ${slot.kelasGantiMasa || "-"}`, splitX + 2, y + 9);
    doc.text(`Kelas: ${slot.kelasGantiTingkatan || "-"}`, splitX + 2, y + 13);
    doc.text(`Subjek: ${slot.kelasGantiSubjek || "-"}`, splitX + 2, y + 17);
    doc.text(`Guru Ganti: ${slot.kelasGantiGuru || "-"}`, splitX + 2, y + 21);

    y += catH + 6;

    // Semakan footer on last page
    if (index === input.slots.length - 1) {
      if (y > 258) {
        doc.addPage();
        y = 20;
      }
      doc.setDrawColor(60);
      doc.rect(margin, y, contentWidth, 24);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      doc.text("SEMAKAN RANCANGAN PELAJARAN HARIAN", margin + 3, y + 5.5);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.text(`Nama Pensyarah : ${input.pensyarah}`, margin + 3, y + 11.5);
      doc.text(`Nama Penyemak (PP1) : ${input.penyeliaPP1}`, margin + 3, y + 16.5);
      doc.text("Tarikh Semakan : ____________________", margin + 3, y + 21.5);
      doc.text(
        "Tandatangan Penyemak : ____________________",
        margin + 108,
        y + 21.5
      );
    }
  });

  const safeName = (input.pensyarah || "Pensyarah").replace(/[^a-zA-Z0-9]+/g, "_");
  const safeMinggu = input.minggu.replace(/[^a-zA-Z0-9]+/g, "_");
  doc.save(`RPH_SVM_${safeMinggu}_${safeName}.pdf`);
}
