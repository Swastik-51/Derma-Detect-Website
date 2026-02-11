export const LESIONS = [
  {
    id: "AKIEC",
    label: "Actinic Keratoses / intraepithelial carcinoma",
    description: "Precancerous lesions caused by sun damage."
  },
  {
    id: "BCC",
    label: "Basal Cell Carcinoma",
    description: "Common skin cancer arising from basal cells."
  },
  {
    id: "BKL",
    label: "Benign Keratosis",
    description: "Non-cancerous growths such as seborrheic keratoses."
  },
  {
    id: "DF",
    label: "Dermatofibroma",
    description: "Benign fibrous nodule, often firm and small."
  },
  {
    id: "MEL",
    label: "Melanoma",
    description: "Potentially aggressive malignancy of melanocytes."
  },
  {
    id: "NV",
    label: "Melanocytic Nevus",
    description: "Common mole composed of melanocytes."
  },
  {
    id: "VASC",
    label: "Vascular Lesion",
    description: "Lesions involving blood vessels, often red or purple."
  }
] as const;

export type LesionId = (typeof LESIONS)[number]["id"];

export const LESION_MAP = Object.fromEntries(
  LESIONS.map((lesion) => [
    lesion.id,
    { label: lesion.label, description: lesion.description }
  ])
) as Record<LesionId, { label: string; description: string }>;
