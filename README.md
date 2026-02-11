# DermaDetect

Research-first landing and demo UI for the DermaDetect project.

## Setup

1. Install dependencies:
   `npm install`

2. Run the dev server:
   `npm run dev`

## Build & Start

- `npm run build`
- `npm run start`

## Mock API Contract

POST `/api/analyze`

Request:
- `image` (multipart/form-data)
- `metadata` (optional JSON string)

Response:
```
{
  "predicted_class": "...",
  "confidence": 0.xx,
  "top_probabilities": [
    {"label":"...", "probability":0.xx}
  ],
  "model_name":"DermaDetect Hybrid CNN-ViT v1"
}
```

## Real Inference Integration

Replace `app/api/analyze/route.ts` with a real inference handler or proxy.
Add TODOs where your model service will be called.
