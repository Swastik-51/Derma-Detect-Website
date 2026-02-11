import { NextResponse } from "next/server";
import { buildReportPdf } from "@/lib/report";
import type { ReportPayload } from "@/lib/types";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = (await request.json()) as ReportPayload;

  if (!body?.prediction) {
    return NextResponse.json(
      { error: "Prediction payload is required." },
      { status: 400 }
    );
  }

  const pdfBytes = await buildReportPdf(body);

  return new NextResponse(pdfBytes, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": "attachment; filename=dermadetect-report.pdf"
    }
  });
}
