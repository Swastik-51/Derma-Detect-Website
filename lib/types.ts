import type { LesionId } from "./lesions";

export type Prob = {
  class: LesionId;
  p: number;
};

export type PredictionResult = {
  predictedClass: LesionId;
  confidence: number;
  probs: Prob[];
  modelName: string;
  timestamp: string;
};

export type PatientInfo = {
  name?: string;
  age?: string;
  gender?: string;
  notes?: string;
};

export type ReportPayload = {
  prediction: PredictionResult;
  patient?: PatientInfo;
  imageDataUrl?: string;
};
