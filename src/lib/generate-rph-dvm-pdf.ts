import { jsPDF } from "jspdf";

export interface DvmLessonPlanInput {
  programme: string;
  course: string;
  semester: string;
  code: string;
  tahun: string;
  credit: string;
  week: string;
  courseContent: string;
  practicalWork: string;
  f2fLectures: string;
  f2fPractical: string;
  f2fTutorial: string;
  f2fAssessment: string;
  nonF2fAssignment: string;
  nonF2fSelfLearning: string;
  nonF2fTestPrep: string;
  reflection: string;
  statusChecks: {
    mesyuaratKursus: boolean;
    programKolej: boolean;
    aktivitiLuar: boolean;
    cutiRehatSakit: boolean;
    pembelajaranDalamTalian: boolean;
  };
  pensyarah: string;
  penyeliaPP1: string;
}

export function generateRphDvmPdf(data: DvmLessonPlanInput): void {
  // Landscape A4 matching BKT-03-03a Lesson Plan
  const doc = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 297mm
  const margin = 12;

  // Top-left Form Code
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("BKT-03-03a", margin, 12);

  // Header Institution Info (Center)
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("KEMENTERIAN PENDIDIKAN MALAYSIA", pageWidth / 2, 13, { align: "center" });
  doc.text("KOLEJ VOKASIONAL KULIM", pageWidth / 2, 17.5, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.text("JALAN JUNJONG, 09000 KULIM, KEDAH DARUL AMAN", pageWidth / 2, 22, {
    align: "center",
  });
  doc.text("No Tel: 04-4905432   No Faks: 04-4952660", pageWidth / 2, 26, {
    align: "center",
  });

  // Document Title
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Lesson Plan", pageWidth / 2, 33, { align: "center" });

  // Metadata Row 1 & 2
  doc.setFontSize(9);
  const metaY1 = 40;
  const metaY2 = 45.5;

  doc.setFont("helvetica", "bold");
  doc.text("Programme :", margin, metaY1);
  doc.setFont("helvetica", "normal");
  doc.text(data.programme.toUpperCase(), margin + 24, metaY1);

  doc.setFont("helvetica", "bold");
  doc.text("Course :", margin, metaY2);
  doc.setFont("helvetica", "normal");
  doc.text(data.course.toUpperCase(), margin + 24, metaY2);

  doc.setFont("helvetica", "bold");
  doc.text("Semester :", 150, metaY1);
  doc.setFont("helvetica", "normal");
  doc.text(data.semester, 170, metaY1);

  doc.setFont("helvetica", "bold");
  doc.text("Code :", 150, metaY2);
  doc.setFont("helvetica", "normal");
  doc.text(data.code.toUpperCase(), 170, metaY2);

  doc.setFont("helvetica", "bold");
  doc.text("Tahun :", 220, metaY1);
  doc.setFont("helvetica", "normal");
  doc.text(data.tahun, 236, metaY1);

  doc.setFont("helvetica", "bold");
  doc.text("Credit :", 220, metaY2);
  doc.setFont("helvetica", "normal");
  doc.text(data.credit, 236, metaY2);

  // Table Geometry
  const tableTop = 51;
  const tableWidth = pageWidth - margin * 2; // 273mm
  const headerH = 12;
  const bodyH = 112;

  const colWeek = 14;
  const colContent = 98;
  const colF2fSub = 15; // 4 cols = 60mm
  const colNonF2fSub = 15; // 3 cols = 45mm
  const colReflection = tableWidth - (colWeek + colContent + colF2fSub * 4 + colNonF2fSub * 3); // 56mm

  const xWeek = margin;
  const xContent = xWeek + colWeek;
  const xF2f = xContent + colContent;
  const xNonF2f = xF2f + colF2fSub * 4;
  const xReflection = xNonF2f + colNonF2fSub * 3;

  // Draw outer table border
  doc.setDrawColor(40);
  doc.setLineWidth(0.35);
  doc.rect(margin, tableTop, tableWidth, headerH + bodyH);

  // Header horizontal split for F2F / Non-F2F
  doc.line(xF2f, tableTop + 5.5, xReflection, tableTop + 5.5);
  doc.line(margin, tableTop + headerH, margin + tableWidth, tableTop + headerH);

  // Vertical dividers
  doc.line(xContent, tableTop, xContent, tableTop + headerH + bodyH);
  doc.line(xF2f, tableTop, xF2f, tableTop + headerH + bodyH);
  doc.line(xNonF2f, tableTop, xNonF2f, tableTop + headerH + bodyH);
  doc.line(xReflection, tableTop, xReflection, tableTop + headerH + bodyH);

  // Sub-column vertical dividers
  for (let i = 1; i < 4; i++) {
    doc.line(
      xF2f + colF2fSub * i,
      tableTop + 5.5,
      xF2f + colF2fSub * i,
      tableTop + headerH + bodyH
    );
  }
  for (let i = 1; i < 3; i++) {
    doc.line(
      xNonF2f + colNonF2fSub * i,
      tableTop + 5.5,
      xNonF2f + colNonF2fSub * i,
      tableTop + headerH + bodyH
    );
  }

  // Header Labels
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.text("Week", xWeek + colWeek / 2, tableTop + 7.5, { align: "center" });
  doc.text("Course Content", xContent + colContent / 2, tableTop + 7.5, {
    align: "center",
  });
  doc.text("F2F Interaction", xF2f + (colF2fSub * 4) / 2, tableTop + 4, {
    align: "center",
  });
  doc.text("Non F2F Interaction", xNonF2f + (colNonF2fSub * 3) / 2, tableTop + 4, {
    align: "center",
  });
  doc.text("Reflection", xReflection + colReflection / 2, tableTop + 7.5, {
    align: "center",
  });

  doc.setFontSize(6.5);
  const f2fLabels = ["Lectures", "Practical", "Tutorial", "Assessment"];
  f2fLabels.forEach((lbl, idx) => {
    doc.text(lbl, xF2f + colF2fSub * idx + colF2fSub / 2, tableTop + 9.8, {
      align: "center",
    });
  });

  const nonF2fLabels = ["Assignment", "Self Learning", "Test Prep"];
  nonF2fLabels.forEach((lbl, idx) => {
    doc.text(lbl, xNonF2f + colNonF2fSub * idx + colNonF2fSub / 2, tableTop + 9.8, {
      align: "center",
    });
  });

  // Body Content
  const bodyTop = tableTop + headerH;

  // Week
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text(data.week, xWeek + colWeek / 2, bodyTop + 8, { align: "center" });

  // Course Content & Practical Work
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  const contentLines = doc.splitTextToSize(
    data.courseContent || "-",
    colContent - 5
  );
  doc.text(contentLines, xContent + 2.5, bodyTop + 6);

  if (data.practicalWork.trim()) {
    const practicalStartY = Math.min(
      bodyTop + 12 + contentLines.length * 4,
      bodyTop + bodyH - 25
    );
    doc.setFont("helvetica", "bold");
    doc.text("Topics of Practical Work:", xContent + 2.5, practicalStartY);
    doc.setFont("helvetica", "normal");
    const pLines = doc.splitTextToSize(data.practicalWork, colContent - 5);
    doc.text(pLines, xContent + 2.5, practicalStartY + 4.5);
  }

  // Interaction Hours
  doc.setFontSize(8.5);
  const hours = [
    data.f2fLectures,
    data.f2fPractical,
    data.f2fTutorial,
    data.f2fAssessment,
  ];
  hours.forEach((val, idx) => {
    if (val) {
      doc.text(val, xF2f + colF2fSub * idx + colF2fSub / 2, bodyTop + 8, {
        align: "center",
      });
    }
  });

  const nonF2fHours = [
    data.nonF2fAssignment,
    data.nonF2fSelfLearning,
    data.nonF2fTestPrep,
  ];
  nonF2fHours.forEach((val, idx) => {
    if (val) {
      doc.text(val, xNonF2f + colNonF2fSub * idx + colNonF2fSub / 2, bodyTop + 8, {
        align: "center",
      });
    }
  });

  // Reflection (Top Half)
  const reflSplitY = bodyTop + 56;
  doc.line(xReflection, reflSplitY, margin + tableWidth, reflSplitY);
  doc.setFontSize(8);
  const reflLines = doc.splitTextToSize(
    data.reflection || "-",
    colReflection - 4
  );
  doc.text(reflLines, xReflection + 2, bodyTop + 6);

  // Status Rows (Bottom Half of Reflection column)
  const statusItems: { label: string; checked: boolean }[] = [
    { label: "Mesyuarat / Kursus", checked: data.statusChecks.mesyuaratKursus },
    { label: "Program Kolej", checked: data.statusChecks.programKolej },
    { label: "Aktiviti Luar", checked: data.statusChecks.aktivitiLuar },
    { label: "Cuti Rehat / Cuti Sakit", checked: data.statusChecks.cutiRehatSakit },
    {
      label: "Pembelajaran Secara Dalam Talian",
      checked: data.statusChecks.pembelajaranDalamTalian,
    },
  ];

  const rowH = 9.5;
  doc.setFontSize(7);
  statusItems.forEach((item, idx) => {
    const y = reflSplitY + idx * rowH;
    doc.line(xReflection, y + rowH, margin + tableWidth, y + rowH);
    const mark = item.checked ? "[ / ]" : "[   ]";
    doc.text(`${mark} ${item.label}`, xReflection + 2, y + 6);
  });

  // Signature Section
  const sigY = tableTop + headerH + bodyH + 10;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.text("Tandatangan Pensyarah", margin, sigY);
  doc.text("Tandatangan Ketua Panitia/Unit/Jabatan", 195, sigY);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.text(
    `(${data.pensyarah || "............................................"})`,
    margin,
    sigY + 15
  );
  doc.text(
    `(${data.penyeliaPP1 || "............................................"})`,
    195,
    sigY + 15
  );

  const safeName = (data.pensyarah || "Pensyarah").replace(/[^a-zA-Z0-9]+/g, "_");
  const safeCode = (data.code || "DVM").replace(/[^a-zA-Z0-9]+/g, "_");
  doc.save(`RPH_DVM_${data.week}_${safeCode}_${safeName}.pdf`);
}
