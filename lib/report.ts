import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import type { ReportPayload } from "./types";
import { LESIONS, LESION_MAP } from "./lesions";
import { LESION_DETAILS } from "./lesionDetails";
import { INDIA_CANCER_CENTERS } from "./careCenters";
import { formatPercent } from "./utils";

const DISCLAIMER =
  "This tool provides an AI-assisted screening result and is not a medical diagnosis. Always consult a qualified dermatologist for clinical evaluation and treatment decisions.";

type Color = ReturnType<typeof rgb>;

const COLORS = {
  text: rgb(0.1, 0.1, 0.12),
  muted: rgb(0.45, 0.47, 0.5),
  accent: rgb(0.0, 0.48, 1.0),
  border: rgb(0.9, 0.905, 0.92),
  card: rgb(0.975, 0.978, 0.985),
  header: rgb(0.955, 0.965, 0.99),
  disclaimer: rgb(1, 0.97, 0.94)
};

export async function buildReportPdf({
  prediction,
  patient,
  imageDataUrl
}: ReportPayload): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const page1 = pdfDoc.addPage([595.28, 841.89]);
  const page2 = pdfDoc.addPage([595.28, 841.89]);

  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const margin = 34;
  const contentW = page1.getWidth() - margin * 2;
  const sectionGap = 10;
  const bodySize = 8.2;
  const bodyLineHeight = 9.2;
  const headingSize = 8.2;
  const headingLineHeight = 9.6;
  const reportId = new Date(prediction.timestamp).getTime().toString(36).toUpperCase();
  const predictedLabel =
    LESION_MAP[prediction.predictedClass]?.label || prediction.predictedClass;
  const details = LESION_DETAILS[prediction.predictedClass];
  const topThree = [...prediction.probs]
    .sort((a, b) => b.p - a.p)
    .slice(0, 3);
  const orderedProbs = LESIONS.map((lesion) => {
    const match = prediction.probs.find((item) => item.class === lesion.id);
    return {
      class: lesion.id,
      label: lesion.label,
      p: match?.p ?? 0
    };
  });
  const appointmentPrep = [
    "Bring a timeline of changes (when you first noticed it, how it evolved).",
    "List current medications and any past skin treatments.",
    "Take clear photos if the lesion changes between visits.",
    "Write down questions so nothing is missed during the visit."
  ];
  const hospitalPrep = [
    "Call ahead to confirm clinic hours and required documents.",
    "Bring any previous biopsy/pathology reports if available.",
    "Carry a list of medications and allergies.",
    "Ask if you need a referral for dermatology or oncology."
  ];

  const textWidth = (text: string, size: number, bold = false) =>
    (bold ? fontBold : font).widthOfTextAtSize(text, size);

  const drawText = (
    page: typeof page1,
    text: string,
    x: number,
    y: number,
    size: number,
    bold = false,
    color: Color = COLORS.text
  ) => {
    page.drawText(text, {
      x,
      y,
      size,
      font: bold ? fontBold : font,
      color
    });
  };

  const wrapText = (text: string, maxWidth: number, size: number) => {
    const words = text.split(/\s+/);
    const lines: string[] = [];
    let current = "";
    for (const word of words) {
      const test = current ? `${current} ${word}` : word;
      const widthAtSize = font.widthOfTextAtSize(test, size);
      if (widthAtSize > maxWidth && current) {
        lines.push(current);
        current = word;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  };

  const countLines = (text: string, maxWidth: number, size: number) =>
    wrapText(text, maxWidth, size).length;

  const countListLines = (items: string[], maxWidth: number, size: number) =>
    items.reduce((sum, item) => sum + wrapText(item, maxWidth - 10, size).length, 0);

  const drawHeader = (
    page: typeof page1,
    subtitle: string
  ): number => {
    const { width, height } = page.getSize();
    const headerHeight = 60;
    page.drawRectangle({
      x: 0,
      y: height - headerHeight,
      width,
      height: headerHeight,
      color: COLORS.header
    });
    page.drawCircle({
      x: margin,
      y: height - headerHeight / 2,
      size: 10,
      color: COLORS.accent
    });
    drawText(page, "DermaDetect", margin + 18, height - 32, 18, true);
    drawText(page, subtitle, margin + 18, height - 48, 9, false, COLORS.muted);
    drawText(
      page,
      "Report ID",
      width - margin - textWidth("Report ID", 9),
      height - 32,
      9,
      false,
      COLORS.muted
    );
    drawText(
      page,
      reportId,
      width - margin - textWidth(reportId, 11, true),
      height - 48,
      11,
      true
    );
    return height - headerHeight - 12;
  };

  const drawCard = (
    page: typeof page1,
    yTop: number,
    height: number,
    fill: Color = COLORS.card
  ) => {
    page.drawRectangle({
      x: margin,
      y: yTop - height,
      width: contentW,
      height,
      color: fill,
      borderColor: COLORS.border,
      borderWidth: 0.5
    });
  };

  const drawSectionTitle = (
    page: typeof page1,
    title: string,
    x: number,
    y: number,
    lineEndX = margin + contentW - 16
  ) => {
    drawText(page, title, x, y, 11, true);
    page.drawLine({
      start: { x, y: y - 6 },
      end: { x: lineEndX, y: y - 6 },
      thickness: 0.5,
      color: COLORS.border
    });
  };

  const drawBulletList = (
    page: typeof page1,
    items: string[],
    x: number,
    y: number,
    maxWidth: number,
    size = bodySize,
    lineHeight = bodyLineHeight,
    maxLines?: number
  ) => {
    let cursor = y;
    let lineCount = 0;
    for (const item of items) {
      const lines = wrapText(item, maxWidth - 10, size);
      for (let i = 0; i < lines.length; i += 1) {
        if (maxLines !== undefined && lineCount >= maxLines) {
          return cursor;
        }
        const prefix = i === 0 ? "- " : "  ";
        drawText(page, `${prefix}${lines[i]}`, x, cursor, size, false, COLORS.muted);
        cursor -= lineHeight;
        lineCount += 1;
      }
    }
    return cursor;
  };

  const formatDateTime = (iso: string) => new Date(iso).toLocaleString();

  let cursorY = drawHeader(page1, "AI-assisted screening report");

  const summaryHeight = 160;
  drawCard(page1, cursorY, summaryHeight);
  drawSectionTitle(page1, "Screening summary", margin + 16, cursorY - 20);
  const summaryTop = cursorY - 42;
  const leftW = contentW * 0.6;
  const rightW = contentW - leftW - 32;
  const rightX = margin + 16 + leftW + 16;

  drawText(page1, "Predicted class", margin + 16, summaryTop, 9, false, COLORS.muted);
  drawText(page1, predictedLabel, margin + 16, summaryTop - 20, 16, true);
  const descLines = wrapText(details.overview, leftW, 9).slice(0, 3);
  descLines.forEach((line, index) => {
    drawText(page1, line, margin + 16, summaryTop - 40 - index * 12, 9, false, COLORS.muted);
  });
  drawText(
    page1,
    `Confidence: ${formatPercent(prediction.confidence)}`,
    margin + 16,
    cursorY - summaryHeight + 24,
    10,
    true
  );
  drawText(
    page1,
    "Higher confidence does not equal diagnosis.",
    margin + 16,
    cursorY - summaryHeight + 10,
    8,
    false,
    COLORS.muted
  );

  drawText(page1, "Top probabilities", rightX, summaryTop, 9, false, COLORS.muted);
  topThree.forEach((item, index) => {
    const label = LESION_MAP[item.class]?.label || item.class;
    const y = summaryTop - 18 - index * 22;
    drawText(page1, label, rightX, y, 9);
    const percent = formatPercent(item.p);
    drawText(
      page1,
      percent,
      rightX + rightW - textWidth(percent, 9),
      y,
      9,
      false,
      COLORS.muted
    );
    page1.drawRectangle({
      x: rightX,
      y: y - 8,
      width: rightW,
      height: 4,
      color: COLORS.border
    });
    page1.drawRectangle({
      x: rightX,
      y: y - 8,
      width: rightW * item.p,
      height: 4,
      color: COLORS.accent
    });
  });
  cursorY -= summaryHeight + sectionGap;

  const patientHeight = 120;
  drawCard(page1, cursorY, patientHeight);
  drawSectionTitle(page1, "Patient and image", margin + 16, cursorY - 20);
  const patientTop = cursorY - 42;
  const patientLeftW = contentW * 0.62;
  const patientRightX = margin + 16 + patientLeftW + 16;
  const patientRightW = contentW - 32 - patientLeftW - 16;

  const patientLines = [
    `Name: ${patient?.name || "Not provided"}`,
    `Age: ${patient?.age || "Not provided"}`,
    `Gender: ${patient?.gender || "Not provided"}`,
    `Notes: ${patient?.notes || "Not provided"}`
  ];
  patientLines.forEach((line, index) => {
    drawText(page1, line, margin + 16, patientTop - index * 14, 9);
  });

  page1.drawRectangle({
    x: patientRightX,
    y: cursorY - patientHeight + 32,
    width: patientRightW,
    height: 88,
    color: COLORS.header,
    borderColor: COLORS.border,
    borderWidth: 0.5
  });
  if (imageDataUrl) {
    const { bytes, mime } = parseDataUrl(imageDataUrl);
    const image =
      mime === "image/png"
        ? await pdfDoc.embedPng(bytes)
        : await pdfDoc.embedJpg(bytes);
    const maxThumb = 76;
    const scale = Math.min(maxThumb / image.width, maxThumb / image.height);
    const w = image.width * scale;
    const h = image.height * scale;
    const thumbX = patientRightX + (patientRightW - w) / 2;
    const thumbY = cursorY - patientHeight + 38 + (maxThumb - h) / 2;
    page1.drawImage(image, { x: thumbX, y: thumbY, width: w, height: h });
  } else {
    drawText(
      page1,
      "No image provided",
      patientRightX + 10,
      patientTop - 10,
      9,
      false,
      COLORS.muted
    );
  }
  cursorY -= patientHeight + sectionGap;

  const metaHeight = 90;
  drawCard(page1, cursorY, metaHeight);
  drawSectionTitle(page1, "Report details", margin + 16, cursorY - 20);
  const metaTop = cursorY - 42;
  drawText(page1, `Model: ${prediction.modelName}`, margin + 16, metaTop, 9, false, COLORS.muted);
  drawText(page1, `Generated: ${formatDateTime(prediction.timestamp)}`, margin + 16, metaTop - 14, 9, false, COLORS.muted);
  drawText(page1, "Screening classes: 7 (HAM10000-style)", margin + 16, metaTop - 28, 9, false, COLORS.muted);
  drawText(page1, `Report ID: ${reportId}`, margin + 16, metaTop - 42, 9, false, COLORS.muted);
  cursorY -= metaHeight + sectionGap;

  const guideGap = 16;
  const guideColW = (contentW - 32 - guideGap) / 2;
  const guideX = [margin + 16, margin + 16 + guideColW + guideGap];
  const guidanceLinesLeft = countListLines(details.whenToSeekCare, guideColW, bodySize);
  const guidanceLinesRight = countListLines(appointmentPrep, guideColW, bodySize);
  const guidanceHeight =
    44 + headingLineHeight + Math.max(guidanceLinesLeft, guidanceLinesRight) * bodyLineHeight + 12;
  drawCard(page1, cursorY, guidanceHeight);
  drawSectionTitle(page1, "Quick guidance", margin + 16, cursorY - 20);
  const guideTop = cursorY - 42;
  drawText(page1, "Seek urgent care if", guideX[0], guideTop, headingSize, true);
  drawBulletList(
    page1,
    details.whenToSeekCare,
    guideX[0],
    guideTop - 12,
    guideColW,
    bodySize,
    bodyLineHeight,
    6
  );
  drawText(page1, "Prepare for your visit", guideX[1], guideTop, headingSize, true);
  drawBulletList(
    page1,
    appointmentPrep,
    guideX[1],
    guideTop - 12,
    guideColW,
    bodySize,
    bodyLineHeight,
    6
  );
  cursorY -= guidanceHeight + sectionGap;

  const disclaimerLinesCount = Math.min(
    countLines(DISCLAIMER, contentW - 32, bodySize),
    3
  );
  const disclaimerHeight = 44 + disclaimerLinesCount * bodyLineHeight + 10;
  drawCard(page1, cursorY, disclaimerHeight, COLORS.disclaimer);
  const disclaimerTitleY = cursorY - 20;
  const disclaimerTextStart = cursorY - 40;
  drawSectionTitle(page1, "Medical disclaimer", margin + 16, disclaimerTitleY);
  const disclaimerLines = wrapText(DISCLAIMER, contentW - 32, bodySize).slice(0, 3);
  disclaimerLines.forEach((line, index) => {
    drawText(
      page1,
      line,
      margin + 16,
      disclaimerTextStart - index * bodyLineHeight,
      bodySize,
      false,
      COLORS.muted
    );
  });

  page1.drawLine({
    start: { x: margin, y: margin + 10 },
    end: { x: margin + contentW, y: margin + 10 },
    thickness: 0.5,
    color: COLORS.border
  });
  drawText(page1, "DermaDetect Report v1.4", margin, margin, 9, false, COLORS.muted);
  const footerRight1 = `Generated ${formatDateTime(prediction.timestamp)}`;
  drawText(
    page1,
    footerRight1,
    margin + contentW - textWidth(footerRight1, 9),
    margin,
    9,
    false,
    COLORS.muted
  );

  const colGap = 16;
  const colW = (contentW - 32 - colGap) / 2;
  const colX = [margin + 16, margin + 16 + colW + colGap];

  let cursorY2 = drawHeader(page2, "Clinical details and care guidance");
  const sectionTopOffset = 44;
  const cardBottomPadding = 12;
  const rowGap = 6;

  const overviewLineCount = Math.min(
    countLines(details.overview, contentW - 32, bodySize),
    6
  );
  const overviewHeight = overviewLineCount * bodyLineHeight;
  const row1LinesLeft = countListLines(details.commonSigns, colW, bodySize);
  const row1LinesRight = countListLines(details.riskFactors, colW, bodySize);
  const row1Height = headingLineHeight + Math.max(row1LinesLeft, row1LinesRight) * bodyLineHeight;
  const row2LinesLeft = countListLines(details.whenToSeekCare, colW, bodySize);
  const row2LinesRight = countListLines(details.diagnosticEvaluation, colW, bodySize);
  const row2Height = headingLineHeight + Math.max(row2LinesLeft, row2LinesRight) * bodyLineHeight;
  const understandingContentHeight = overviewHeight + rowGap + row1Height + rowGap + row2Height;
  const understandingHeight =
    sectionTopOffset + understandingContentHeight + cardBottomPadding;

  drawCard(page2, cursorY2, understandingHeight);
  drawSectionTitle(page2, "Understanding the detected lesion", margin + 16, cursorY2 - 20);
  const understandTop = cursorY2 - sectionTopOffset;
  const overviewLines = wrapText(details.overview, contentW - 32, bodySize).slice(0, 6);
  overviewLines.forEach((line, index) => {
    drawText(
      page2,
      line,
      margin + 16,
      understandTop - index * bodyLineHeight,
      bodySize,
      false,
      COLORS.muted
    );
  });
  let sectionCursor = understandTop - overviewLines.length * bodyLineHeight - rowGap;
  drawText(page2, "Common signs", colX[0], sectionCursor, headingSize, true);
  drawBulletList(page2, details.commonSigns, colX[0], sectionCursor - headingLineHeight, colW);
  drawText(page2, "Risk factors", colX[1], sectionCursor, headingSize, true);
  drawBulletList(page2, details.riskFactors, colX[1], sectionCursor - headingLineHeight, colW);
  const row1End = sectionCursor - row1Height;
  const nextRow = row1End - rowGap;
  drawText(page2, "When to seek care", colX[0], nextRow, headingSize, true);
  drawBulletList(
    page2,
    details.whenToSeekCare,
    colX[0],
    nextRow - headingLineHeight,
    colW
  );
  drawText(page2, "How doctors confirm", colX[1], nextRow, headingSize, true);
  drawBulletList(
    page2,
    details.diagnosticEvaluation,
    colX[1],
    nextRow - headingLineHeight,
    colW
  );
  cursorY2 -= understandingHeight + sectionGap;

  const treatLines = countListLines(details.treatment, colW, bodySize);
  const followLines = countListLines(details.followUp, colW, bodySize);
  const manageRow1Height = headingLineHeight + Math.max(treatLines, followLines) * bodyLineHeight;
  const selfLines = countListLines(details.selfCare, colW, bodySize);
  const questionLines = countListLines(details.questions, colW, bodySize);
  const manageRow2Height = headingLineHeight + Math.max(selfLines, questionLines) * bodyLineHeight;
  const managementContentHeight = manageRow1Height + rowGap + manageRow2Height;
  const managementHeight = sectionTopOffset + managementContentHeight + cardBottomPadding;

  drawCard(page2, cursorY2, managementHeight);
  drawSectionTitle(page2, "Treatment and follow-up", margin + 16, cursorY2 - 20);
  const manageTop = cursorY2 - sectionTopOffset;
  drawText(page2, "Treatment options", colX[0], manageTop, headingSize, true);
  drawBulletList(page2, details.treatment, colX[0], manageTop - headingLineHeight, colW);
  drawText(page2, "Follow-up & monitoring", colX[1], manageTop, headingSize, true);
  drawBulletList(page2, details.followUp, colX[1], manageTop - headingLineHeight, colW);
  const manageRow1End = manageTop - manageRow1Height;
  const bottomRow = manageRow1End - rowGap;
  drawText(page2, "Self-care and prevention", colX[0], bottomRow, headingSize, true);
  drawBulletList(page2, details.selfCare, colX[0], bottomRow - headingLineHeight, colW);
  drawText(page2, "Questions to ask your doctor", colX[1], bottomRow, headingSize, true);
  drawBulletList(page2, details.questions, colX[1], bottomRow - headingLineHeight, colW);
  cursorY2 -= managementHeight + sectionGap;

  const halfW = (contentW - 12) / 2;
  const centerLines = INDIA_CANCER_CENTERS.map(
    (center) => `${center.name} - ${center.city}`
  );
  const mid = Math.ceil(centerLines.length / 2);
  const hospitalLeft = centerLines.slice(0, mid);
  const hospitalRight = centerLines.slice(mid);
  const hospitalLinesLeft = countListLines(hospitalLeft, (halfW - 32) / 2, bodySize);
  const hospitalLinesRight = countListLines(hospitalRight, (halfW - 32) / 2, bodySize);
  const hospitalContentHeight =
    headingLineHeight + Math.max(hospitalLinesLeft, hospitalLinesRight) * bodyLineHeight;
  const hospitalCardHeight = sectionTopOffset + hospitalContentHeight + cardBottomPadding;

  const probRowHeight = bodyLineHeight + 6;
  const probCardHeight =
    sectionTopOffset + orderedProbs.length * probRowHeight + cardBottomPadding;

  const sharedBottomHeight = Math.max(hospitalCardHeight, probCardHeight);

  page2.drawRectangle({
    x: margin,
    y: cursorY2 - hospitalCardHeight,
    width: halfW,
    height: sharedBottomHeight,
    color: COLORS.card,
    borderColor: COLORS.border,
    borderWidth: 0.5
  });
  page2.drawRectangle({
    x: margin + halfW + 12,
    y: cursorY2 - probCardHeight,
    width: halfW,
    height: sharedBottomHeight,
    color: COLORS.card,
    borderColor: COLORS.border,
    borderWidth: 0.5
  });

  const bottomTitleY = cursorY2 - 20;
  const bottomContentTop = cursorY2 - sectionTopOffset;
  drawSectionTitle(
    page2,
    "Hospitals in India",
    margin + 16,
    bottomTitleY,
    margin + halfW - 16
  );
  const hospitalColW = (halfW - 32) / 2;
  const hospitalColX = margin + 16;
  const hospitalLeftEnd = drawBulletList(
    page2,
    hospitalLeft,
    hospitalColX,
    bottomContentTop,
    hospitalColW,
    bodySize,
    bodyLineHeight
  );
  const hospitalRightEnd = drawBulletList(
    page2,
    hospitalRight,
    hospitalColX + hospitalColW + 16,
    bottomContentTop,
    hospitalColW,
    bodySize,
    bodyLineHeight
  );

  const hospitalBottom = Math.min(hospitalLeftEnd, hospitalRightEnd);
  const cardBottomY = cursorY2 - sharedBottomHeight + cardBottomPadding;
  const prepLines = countListLines(hospitalPrep, halfW - 24, bodySize);
  const prepHeight = headingLineHeight + prepLines * bodyLineHeight;
  const prepStart = hospitalBottom - 8;
  if (prepStart - prepHeight > cardBottomY) {
    drawText(page2, "Before you visit", hospitalColX, prepStart, headingSize, true);
    drawBulletList(
      page2,
      hospitalPrep,
      hospitalColX,
      prepStart - headingLineHeight,
      halfW - 24,
      bodySize,
      bodyLineHeight
    );
  }

  const probsX = margin + halfW + 28;
  drawSectionTitle(
    page2,
    "Class probabilities",
    probsX,
    bottomTitleY,
    probsX + halfW - 16
  );
  const probsTop = bottomContentTop;
  orderedProbs.forEach((item, index) => {
    const labelY = probsTop - index * probRowHeight;
    const barY = labelY - 6;
    const percent = formatPercent(item.p);
    page2.drawRectangle({
      x: probsX,
      y: barY,
      width: halfW - 32,
      height: 3,
      color: COLORS.border
    });
    page2.drawRectangle({
      x: probsX,
      y: barY,
      width: (halfW - 32) * item.p,
      height: 3,
      color: COLORS.accent
    });
    drawText(page2, item.label, probsX, labelY, bodySize);
    drawText(
      page2,
      percent,
      probsX + halfW - 24 - textWidth(percent, bodySize),
      labelY,
      bodySize,
      false,
      COLORS.muted
    );
  });

  page2.drawLine({
    start: { x: margin, y: margin + 8 },
    end: { x: margin + contentW, y: margin + 8 },
    thickness: 0.5,
    color: COLORS.border
  });
  drawText(page2, "DermaDetect Report v1.4", margin, margin, 9, false, COLORS.muted);
  const footerRight2 = `Generated ${formatDateTime(prediction.timestamp)}`;
  drawText(
    page2,
    footerRight2,
    margin + contentW - textWidth(footerRight2, 9),
    margin,
    9,
    false,
    COLORS.muted
  );

  return pdfDoc.save();
}

function parseDataUrl(dataUrl: string): { bytes: Uint8Array; mime: string } {
  const match = dataUrl.match(/^data:(image\/\w+);base64,(.*)$/);
  if (!match) {
    throw new Error("Invalid image data URL.");
  }
  const mime = match[1];
  const base64 = match[2];
  const bytes = Uint8Array.from(Buffer.from(base64, "base64"));
  return { bytes, mime };
}
