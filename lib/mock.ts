export const mockResponse = {
  predicted_class: "Melanoma",
  confidence: 0.84,
  top_probabilities: [
    { label: "Melanoma", probability: 0.84 },
    { label: "Basal Cell Carcinoma", probability: 0.1 },
    { label: "Benign Keratosis", probability: 0.06 }
  ],
  model_name: "DermaDetect Hybrid CNN-ViT v1"
};

export const lesionClasses = [
  "Actinic Keratoses / intraepithelial carcinoma",
  "Basal Cell Carcinoma",
  "Benign Keratosis",
  "Dermatofibroma",
  "Melanoma",
  "Melanocytic Nevus",
  "Vascular Lesion"
];
