export type CareCenter = {
  name: string;
  city: string;
  note?: string;
};

export const INDIA_CANCER_CENTERS: CareCenter[] = [
  {
    name: "Tata Memorial Hospital (Tata Memorial Centre)",
    city: "Mumbai, Maharashtra"
  },
  {
    name: "National Cancer Institute, AIIMS",
    city: "Jhajjar, Haryana"
  },
  {
    name: "Cancer Institute (WIA)",
    city: "Chennai, Tamil Nadu"
  },
  {
    name: "Regional Cancer Centre",
    city: "Thiruvananthapuram, Kerala"
  },
  {
    name: "Rajiv Gandhi Cancer Institute & Research Centre",
    city: "New Delhi, Delhi"
  },
  {
    name: "HCG Cancer Centre (HCG Oncology network)",
    city: "Bengaluru, Karnataka (and other cities)"
  },
  {
    name: "Homi Bhabha Cancer Hospital & Research Centre (TMC)",
    city: "New Chandigarh, Punjab"
  }
];
