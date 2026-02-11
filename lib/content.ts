export const positioning =
  "DermaDetect is a research-driven hybrid CNN-ViT system for preliminary skin lesion screening with deployment-aware model selection.";

export const heroHeadlines = [
  "DermaDetect - AI-assisted screening for skin lesion risk",
  "Hybrid CNN-ViT screening with deployability at the core",
  "Publication-grade modeling, product-ready screening interface"
];

export const heroSubheads = [
  "A hybrid CNN-Vision Transformer architecture optimized for local detail and global lesion reasoning.",
  "Model selection grounded in internal benchmarks and practical deployment constraints.",
  "Built for preliminary screening guidance - not a medical diagnosis."
];

export const abstract =
  "DermaDetect is an AI-powered system for preliminary skin cancer screening that prioritizes research rigor and deployability. The project focuses on model selection and deployment, evaluating transfer-learned CNN baselines against a custom hybrid CNN-Vision Transformer architecture. The proposed model combines four convolutional blocks (32 -> 64 -> 128 -> 256 channels) for local feature extraction with an eight-layer Transformer encoder for global lesion reasoning. In internal evaluation, a MobileNetV3 baseline achieved ~81% validation accuracy at ~32 MB but showed overfitting. The hybrid CNN-ViT model reached ~84% validation accuracy with minimal overfitting at ~19 MB, outperforming lightweight pretrained baselines in classification quality and deployability. The frontend delivers a research-focused interface for image upload and prediction display while clearly emphasizing that outputs are screening guidance only. A research paper describing the hybrid architecture is currently being authored, and ongoing work focuses on refining the deployment pipeline and strengthening evaluation protocols.";

export const contributions = [
  "Designed a custom CNN-ViT hybrid architecture that blends local texture extraction with global contextual reasoning.",
  "Benchmarked transfer-learned CNN baselines to guide deployment-ready model selection.",
  "Demonstrated an internal accuracy-size tradeoff favoring the hybrid model for real-world use.",
  "Integrated a research-first frontend experience that communicates model behavior and limitations.",
  "Established a deployment pathway with a compact ~19 MB model size.",
  "Initiated a formal research paper documenting the architecture and findings."
];

export const methodSteps = [
  "Data intake",
  "Preprocessing",
  "Hybrid CNN-ViT inference",
  "Result summarization",
  "Report generation"
];

export const architectureBlocks = [
  {
    title: "CNN Feature Extractor",
    detail: "4 blocks, channels 32 -> 64 -> 128 -> 256"
  },
  {
    title: "Transformer Encoder",
    detail: "8 layers for global lesion reasoning"
  },
  {
    title: "Classification Head",
    detail: "Outputs preliminary class prediction"
  }
];

export const resultsTable = [
  {
    model: "MobileNetV3 (transfer learning)",
    accuracy: "~81% validation accuracy",
    size: "~32 MB",
    notes: "Observed overfitting"
  },
  {
    model: "Hybrid CNN-ViT (proposed)",
    accuracy: "~84% validation accuracy",
    size: "~19 MB",
    notes: "Minimal overfitting"
  }
];

export const limitations = [
  "Preliminary screening only - not a medical diagnosis.",
  "Internal evaluation results; broader external validation is ongoing.",
  "Model selection focus; future work includes deeper deployment evaluation."
];

export const resumeBulletsAts = [
  "Built DermaDetect, a preliminary skin lesion screening system using a hybrid CNN-ViT model; achieved ~84% validation accuracy at ~19 MB in internal evaluation.",
  "Benchmarked transfer-learned CNN baselines (MobileNetV3 ~81% at ~32 MB) to guide deployability-driven model selection.",
  "Implemented a research-focused frontend for image upload, prediction display, and safety disclaimers."
];

export const resumeBulletsLab = [
  "Authored a deployment-aware hybrid CNN-ViT architecture that improves internal validation accuracy to ~84% while compressing model size to ~19 MB.",
  "Conducted baseline transfer-learning experiments (MobileNetV3 ~81%, ~32 MB) and documented overfitting dynamics to justify hybrid selection.",
  "Built a research-first UI that foregrounds model transparency and preliminary-screening limitations."
];

export const pitchScript =
  "DermaDetect is a research-first system for preliminary skin lesion screening, designed to balance scientific rigor with deployability. We benchmarked transfer-learned CNN baselines and observed a MobileNetV3 model reaching ~81% validation accuracy at ~32 MB but with overfitting. Our proposed hybrid CNN-ViT model combines four convolutional blocks for local feature extraction with an eight-layer Transformer encoder for global reasoning. The hybrid reaches ~84% validation accuracy with minimal overfitting and a ~19 MB footprint, making it better suited for deployment. The frontend delivers a professional, research-centric experience for image upload and prediction display, while clearly stating that outputs are screening guidance only. A research paper documenting the architecture is in progress, and ongoing work focuses on deployment evaluation and broader validation.";

export const positioningOneLine = positioning;
