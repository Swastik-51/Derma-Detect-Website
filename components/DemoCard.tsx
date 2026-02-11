"use client";

import { useEffect, useState } from "react";
import type { PredictionResult } from "@/lib/types";
import { LESION_MAP, LESIONS } from "@/lib/lesions";

type Result = PredictionResult;

export default function DemoCard() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);
  const [now, setNow] = useState<string>("");
  const [patient, setPatient] = useState({
    name: "",
    age: "",
    gender: "",
    notes: ""
  });

  const handleAnalyze = async () => {
    if (!file) return;
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("image", file);
      formData.append("metadata", JSON.stringify(patient));

      const res = await fetch("/api/analyze", {
        method: "POST",
        body: formData
      });
      const data = await res.json();
      setResult(data);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    if (!result) return;
    let imageDataUrl: string | undefined;
    if (file) {
      imageDataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(new Error("Failed to read image"));
        reader.readAsDataURL(file);
      });
    }

    const res = await fetch("/api/report", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prediction: result,
        patient,
        imageDataUrl
      })
    });

    if (!res.ok) {
      return;
    }

    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "dermadetect-report.pdf";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleRemove = () => {
    setFile(null);
    setResult(null);
  };

  useEffect(() => {
    setNow(new Date().toLocaleString());
  }, []);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl shadow-[0_24px_60px_rgba(5,8,16,0.45)]">
        <div className="rounded-2xl border border-white/10 bg-white/4 p-6 backdrop-blur-md">
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="h-40 w-40 rounded-2xl border border-white/10 bg-black/30 p-2 shadow-inner">
              {file ? (
                <img
                  alt="Uploaded preview"
                  className="h-full w-full rounded-xl object-cover"
                  src={URL.createObjectURL(file)}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-xs text-[color:var(--muted)]">
                  Upload preview
                </div>
              )}
            </div>
            <div className="text-xs text-[color:var(--muted)]">
              {file ? (
                <>
                  {file.name} • {(file.size / 1024).toFixed(0)} KB
                </>
              ) : (
                <>Drag & drop or browse a JPG/PNG image.</>
              )}
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              <label className="btn-secondary cursor-pointer">
                Browse image
                <input
                  type="file"
                  accept="image/png,image/jpeg"
                  className="hidden"
                  onChange={(event) =>
                    setFile(event.target.files?.[0] || null)
                  }
                />
              </label>
              <button
                className="btn-secondary"
                type="button"
                onClick={handleRemove}
                disabled={!file}
              >
                Remove image
              </button>
              <button
                className="btn-primary"
                onClick={handleAnalyze}
                disabled={!file || loading}
              >
                {loading ? "Analyzing..." : "Analyze"}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between text-xs text-[color:var(--muted)]">
          <span className="font-semibold uppercase tracking-[0.2em]">
            Optional patient info
          </span>
          <span>Included in PDF only</span>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[color:var(--muted)]">
              Patient name
            </p>
            <input
              className="input"
              placeholder="Jane Doe"
              value={patient.name}
              onChange={(event) =>
                setPatient((prev) => ({ ...prev, name: event.target.value }))
              }
            />
          </div>
          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[color:var(--muted)]">
              Age
            </p>
            <input
              className="input"
              placeholder="45"
              value={patient.age}
              onChange={(event) =>
                setPatient((prev) => ({ ...prev, age: event.target.value }))
              }
            />
          </div>
          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[color:var(--muted)]">
              Gender
            </p>
            <input
              className="input"
              placeholder="Male"
              value={patient.gender}
              onChange={(event) =>
                setPatient((prev) => ({ ...prev, gender: event.target.value }))
              }
            />
          </div>
          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[color:var(--muted)]">
              Notes
            </p>
            <input
              className="input"
              placeholder="Include any relevant notes"
              value={patient.notes}
              onChange={(event) =>
                setPatient((prev) => ({ ...prev, notes: event.target.value }))
              }
            />
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl shadow-[0_24px_60px_rgba(5,8,16,0.45)]">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold">Results</span>
          <span
            className="text-xs text-[color:var(--muted)]"
            suppressHydrationWarning
          >
            {now || "—"}
          </span>
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/4 p-3 backdrop-blur-md">
          <div className="h-12 w-12 rounded-xl border border-white/10 bg-black/30 shadow-inner" />
          <div>
            <p className="text-xs text-[color:var(--muted)]">Predicted</p>
            <p className="text-base font-semibold">
              {result ? LESION_MAP[result.predictedClass].label : "No result yet"}
            </p>
            <p className="text-xs text-[color:var(--muted)]">
              {result
                ? LESION_MAP[result.predictedClass].description
                : "Run an analysis to generate a mock prediction."}
            </p>
          </div>
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[color:var(--muted)]">Confidence</span>
            <span>
              {result ? `${Math.round(result.confidence * 100)}%` : "0%"}
            </span>
          </div>
        <div className="mt-2 h-2 rounded-full bg-white/10">
            <div
              className="h-2 rounded-full bg-[color:var(--primary)]"
              style={{
                width: result ? `${result.confidence * 100}%` : "0%"
              }}
            />
          </div>
        </div>

        <div className="mt-5">
          <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--muted)]">
            Top probabilities
          </p>
          <div className="mt-3 space-y-3 text-xs">
            {(result?.probs || [])
              .slice()
              .sort((a, b) => b.p - a.p)
              .slice(0, 3)
              .map((item) => (
                <div key={item.class} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span>{LESION_MAP[item.class].label}</span>
                    <span>{Math.round(item.p * 100)}%</span>
                  </div>
                <div className="h-2 rounded-full bg-white/10">
                    <div
                      className="h-2 rounded-full bg-[color:var(--primary)]"
                      style={{ width: `${item.p * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            {!result ? (
              <p className="text-[color:var(--muted)]">
                {LESIONS.map((item) => item.label).join(", ")}
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-3 text-xs text-[color:var(--muted)] backdrop-blur-md">
          Model: {result?.modelName || "DermaDetect Mock v1"}
        </div>

        <button
          className="btn-primary mt-5 w-full"
          type="button"
          onClick={handleDownload}
          disabled={!result}
        >
          Download PDF Report
        </button>
      </div>
    </div>
  );
}
