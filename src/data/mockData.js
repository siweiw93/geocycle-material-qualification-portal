export const materialProfiles = [
  {
    id: "GMP-1042",
    company: "Black Rock",
    province: "Nova Scotia",
    technicalContact: "Maya Chen",
    email: "maya.chen@blackrock.example",
    material: "Recycled Asphalt Shingles",
    volume: "10,000 tons",
    facility: "Brookfield",
    status: "Lab Review",
    risk: "Medium",
    riskFlag: "Quality Review Required",
    lastUpdated: "2026-07-07",
    missing: ["Lab sample confirmation"],
    shipping: {
      hazardClass: "N/A",
      unId: "N/A",
      packingGroup: "N/A",
      containerType: "End Dump Trailer",
      quantity: "10,000 tons/year",
      frequency: "Weekly"
    },
    regulatory: ["CEPA Regulated Waste"],
    composition: [
      ["Asphalt binder", 32, 25, 38, "%"],
      ["Fiberglass mat", 18, 15, 22, "%"],
      ["Mineral granules", 50, 45, 58, "%"]
    ],
    physical: {
      phases: "1",
      color: "Dark gray",
      liquid: "0%",
      sludge: "0%",
      solid: "100%",
      powder: "0%",
      gas: "0%",
      specificGravity: "1.35",
      density: "620 kg/m3",
      ash: "14.8%",
      flashPoint: ">93 C",
      boilingPoint: "N/A",
      calorificValue: "18.4 MJ/kg",
      heatedOnArrival: "No"
    },
    documents: [
      ["SDS", "Uploaded", "SDS_BlackRock.pdf"],
      ["Lab Report", "Uploaded", "Lab_July.pdf"],
      ["Photos", "Uploaded", "Shingles_Photos.zip"],
      ["Composition Attachment", "Missing", "-"]
    ],
    lab: {
      heatValue: "18.4 MJ/kg",
      moisture: "6.2%",
      chlorine: "0.24%",
      status: "In Progress",
      notes: "Chlorine acceptable. Awaiting confirmation sample from generator."
    },
    history: [
      ["2026-07-01", "Submitted", "Customer submitted digital profile."],
      ["2026-07-03", "Sales Review", "Sales checked commercial fit."],
      ["2026-07-07", "Lab Review", "Lab requested confirmation sample."]
    ]
  },
  {
    id: "GMP-1038",
    company: "REM Group",
    province: "Quebec",
    technicalContact: "Jean Tremblay",
    email: "jtremblay@rem.example",
    material: "Mixed Plastics",
    volume: "5,000 tons",
    facility: "St-Constant",
    status: "Approved",
    risk: "Low",
    riskFlag: "Low Risk",
    lastUpdated: "2026-07-05",
    missing: [],
    shipping: {
      hazardClass: "N/A",
      unId: "N/A",
      packingGroup: "N/A",
      containerType: "Walking Floor",
      quantity: "5,000 tons/year",
      frequency: "Bi-weekly"
    },
    regulatory: [],
    composition: [
      ["Polyethylene", 60, 50, 70, "%"],
      ["Polypropylene", 30, 20, 40, "%"],
      ["Trace fines", 10, 5, 15, "%"]
    ],
    physical: {
      phases: "1",
      color: "Mixed color",
      liquid: "0%",
      sludge: "0%",
      solid: "100%",
      powder: "0%",
      gas: "0%",
      specificGravity: "0.91",
      density: "360 kg/m3",
      ash: "5.5%",
      flashPoint: "N/A",
      boilingPoint: "N/A",
      calorificValue: "26.7 MJ/kg",
      heatedOnArrival: "No"
    },
    documents: [
      ["SDS", "Uploaded", "SDS_REM.pdf"],
      ["Lab Report", "Uploaded", "Lab_REM.pdf"],
      ["Photos", "Uploaded", "REM_Photos.zip"],
      ["Composition Attachment", "Uploaded", "Composition.xlsx"]
    ],
    lab: {
      heatValue: "26.7 MJ/kg",
      moisture: "4.1%",
      chlorine: "0.18%",
      status: "Completed",
      notes: "Approved for co-processing. Low chlorine and strong calorific value."
    },
    history: [
      ["2026-06-20", "Submitted", "Customer submitted profile."],
      ["2026-06-27", "Plant Approval", "Trial plan accepted."],
      ["2026-07-05", "Approved", "Final approval issued."]
    ]
  },
  {
    id: "GMP-1029",
    company: "Seed Canada Partner",
    province: "Ontario",
    technicalContact: "Avery Patel",
    email: "apatel@seedpartner.example",
    material: "Expired Seeds",
    volume: "20,000 tons",
    facility: "Bath",
    status: "Plant Approval",
    risk: "Medium",
    riskFlag: "Regulatory Review Required",
    lastUpdated: "2026-07-06",
    missing: ["Plant unloading plan"],
    shipping: {
      hazardClass: "N/A",
      unId: "N/A",
      packingGroup: "N/A",
      containerType: "Bulk Hopper",
      quantity: "20,000 tons/year",
      frequency: "Monthly"
    },
    regulatory: ["Pesticides/Herbicides"],
    composition: [
      ["Seed meal", 78, 70, 84, "%"],
      ["Moisture", 12, 8, 16, "%"],
      ["Packaging residue", 10, 5, 14, "%"]
    ],
    physical: {
      phases: "1",
      color: "Tan",
      liquid: "0%",
      sludge: "0%",
      solid: "90%",
      powder: "10%",
      gas: "0%",
      specificGravity: "0.72",
      density: "420 kg/m3",
      ash: "8.2%",
      flashPoint: "N/A",
      boilingPoint: "N/A",
      calorificValue: "15.8 MJ/kg",
      heatedOnArrival: "No"
    },
    documents: [
      ["SDS", "Uploaded", "Seed_SDS.pdf"],
      ["Lab Report", "Uploaded", "Seed_Lab.pdf"],
      ["Photos", "Missing", "-"],
      ["Composition Attachment", "Uploaded", "Seed_Composition.xlsx"]
    ],
    lab: {
      heatValue: "15.8 MJ/kg",
      moisture: "11.0%",
      chlorine: "0.12%",
      status: "Completed",
      notes: "Material acceptable pending plant storage and unloading review."
    },
    history: [
      ["2026-06-28", "Submitted", "Profile submitted."],
      ["2026-07-02", "Lab Review", "Lab completed standard screen."],
      ["2026-07-06", "Plant Approval", "Sent to Bath plant team."]
    ]
  },
  {
    id: "GMP-1017",
    company: "WeWorld Waste",
    province: "Ontario",
    technicalContact: "Jordan Lewis",
    email: "jlewis@weworld.example",
    material: "C&D Material",
    volume: "8,500 tons",
    facility: "Brookfield",
    status: "More Info Needed",
    risk: "Missing SDS",
    riskFlag: "Missing SDS",
    lastUpdated: "2026-07-04",
    missing: ["SDS", "Detailed composition", "Photos"],
    shipping: {
      hazardClass: "N/A",
      unId: "N/A",
      packingGroup: "N/A",
      containerType: "Roll-off Bin",
      quantity: "8,500 tons/year",
      frequency: "On demand"
    },
    regulatory: ["Asbestos"],
    composition: [
      ["Wood", 45, 35, 55, "%"],
      ["Gypsum", 25, 15, 32, "%"],
      ["Mixed fines", 30, 20, 40, "%"]
    ],
    physical: {
      phases: "1",
      color: "Mixed gray/brown",
      liquid: "0%",
      sludge: "0%",
      solid: "95%",
      powder: "5%",
      gas: "0%",
      specificGravity: "1.10",
      density: "520 kg/m3",
      ash: "18.5%",
      flashPoint: "N/A",
      boilingPoint: "N/A",
      calorificValue: "12.1 MJ/kg",
      heatedOnArrival: "No"
    },
    documents: [
      ["SDS", "Missing", "-"],
      ["Lab Report", "Missing", "-"],
      ["Photos", "Missing", "-"],
      ["Composition Attachment", "Missing", "-"]
    ],
    lab: {
      heatValue: "Pending",
      moisture: "Pending",
      chlorine: "Pending",
      status: "Waiting for Sample",
      notes: "Cannot proceed until SDS and sample package are received."
    },
    history: [
      ["2026-07-01", "Submitted", "Partial profile received."],
      ["2026-07-04", "More Info Needed", "Sales requested SDS and photos."]
    ]
  }
];

export const companies = materialProfiles.map((profile, index) => ({
  id: `C-${index + 101}`,
  name: profile.company,
  province: profile.province,
  contact: profile.technicalContact,
  email: profile.email,
  profiles: index === 1 ? 3 : index === 2 ? 2 : 1,
  status: index === 1 ? "Active" : index === 3 ? "Needs Info" : "In Review",
  updated: profile.lastUpdated
}));

export const kpis = [
  ["Total Profiles", 42],
  ["Pending Review", 9],
  ["Lab Review", 6],
  ["Approved", 21]
];

export const dashboardStats = [
  ["Total Profiles", 42],
  ["Submitted", 11],
  ["Sales Review", 8],
  ["Waiting for Sample", 5],
  ["Lab Review", 6],
  ["Plant Approval", 4],
  ["Approved", 21],
  ["Rejected", 2]
];

export const recentActivity = [
  ["Black Rock", "Lab requested confirmation sample", "Today"],
  ["WeWorld Waste", "Missing SDS reminder drafted", "Today"],
  ["REM Group", "Approved for St-Constant", "Yesterday"],
  ["Seed Canada Partner", "Plant approval task assigned", "Yesterday"]
];

export const workflowColumns = [
  "Submitted",
  "Sales Review",
  "Waiting Sample",
  "Lab Review",
  "Plant Approval",
  "Approved",
  "Rejected"
];

export const aiResponses = {
  "Summarize Material": "This profile describes a high-volume alternative fuel stream with usable energy value. Key decision points are SDS completeness, chemistry results, plant handling fit, and regulatory exclusions.",
  "Find Missing Information": "Missing items found: SDS for WeWorld Waste, photos for Seed Canada Partner, and composition attachment for Black Rock.",
  "Flag Risk": "Risk flags: Missing SDS, asbestos checkbox selected, pesticide/herbicide checkbox selected, and lab review pending for asphalt shingles.",
  "Draft Reminder Email": "Draft: Hello, please upload the missing SDS and supporting photos so Geocycle can continue the material review workflow.",
  "Suggest Marketing Segment": "Suggested segments: construction and demolition recovery, plastics recycling, agricultural byproducts, and roofing recovery partners."
};
