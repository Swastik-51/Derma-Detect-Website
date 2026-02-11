import type { PredictionResult, Prob } from "./types";
import { LESIONS } from "./lesions";

export function mockPredict(): PredictionResult {
  const probs: Prob[] = [
    { class: "MEL", p: 0.42 },
    { class: "NV", p: 0.18 },
    { class: "BKL", p: 0.12 },
    { class: "BCC", p: 0.1 },
    { class: "AKIEC", p: 0.08 },
    { class: "DF", p: 0.06 },
    { class: "VASC", p: 0.04 }
  ];

  return {
    predictedClass: "MEL",
    confidence: 0.42,
    probs,
    modelName: "DermaDetect Mock v1",
    timestamp: new Date().toISOString()
  };
}

export async function forwardPredict(
  file: File,
  inferenceUrl: string
): Promise<PredictionResult> {
  const formData = new FormData();
  formData.append("image", file, file.name);

  const response = await fetch(inferenceUrl, {
    method: "POST",
    body: formData
  });

  if (!response.ok) {
    throw new Error("Inference server returned an error.");
  }

  const data = (await response.json()) as PredictionResult;

  if (!data?.predictedClass || !data?.probs || data.probs.length !== LESIONS.length) {
    throw new Error("Inference response is missing required fields.");
  }

  return {
    ...data,
    timestamp: data.timestamp || new Date().toISOString()
  };
}
