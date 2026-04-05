export const products = [
  {
    id: 1,
    name: "Pioneer P3502 Hybrid Seeds",
    brand: "Pioneer",
    category: "Seeds",
    description: "High-yield hybrid seeds for wheat, perfect for Rabi season. Drought-resistant with excellent grain quality.",
    price: "₹1,200/kg",
    available: true,
    crops: ["wheat", "गेहूं"],
    image: "/products/seeds-wheat.jpg"
  },
  {
    id: 2,
    name: "Pioneer Maize Seeds P3396",
    brand: "Pioneer",
    category: "Seeds",
    description: "Premium quality maize seeds with high germination rate. Best suited for Kharif season planting.",
    price: "₹850/kg",
    available: true,
    crops: ["maize", "corn", "मक्का"],
    image: "/products/seeds-maize.jpg"
  },
  {
    id: 3,
    name: "Pioneer Mustard Seeds 45S46",
    brand: "Pioneer",
    category: "Seeds",
    description: "High oil content mustard variety. Early maturing with strong disease resistance.",
    price: "₹680/kg",
    available: true,
    crops: ["mustard", "सरसों"],
    image: "/products/seeds-mustard.jpg"
  },
  {
    id: 4,
    name: "Crystal NPK 19:19:19",
    brand: "Crystal",
    category: "Fertilizers",
    description: "Balanced water-soluble fertilizer for all crops. Promotes vegetative growth and root development.",
    price: "₹450/bag",
    available: true,
    crops: ["wheat", "rice", "maize", "mustard", "vegetables", "गेहूं", "धान", "मक्का"],
    image: "/products/fertilizer-npk.jpg"
  },
  {
    id: 5,
    name: "Crystal Zinc Sulphate",
    brand: "Crystal",
    category: "Fertilizers",
    description: "Essential micronutrient fertilizer. Prevents zinc deficiency in rice and wheat crops.",
    price: "₹320/bag",
    available: true,
    crops: ["rice", "wheat", "maize", "धान", "गेहूं"],
    image: "/products/fertilizer-zinc.jpg"
  },
  {
    id: 6,
    name: "Crystal DAP Fertilizer",
    brand: "Crystal",
    category: "Fertilizers",
    description: "Di-ammonium phosphate for strong root development. Essential for Rabi crop preparation.",
    price: "₹1,350/bag",
    available: true,
    crops: ["wheat", "mustard", "potato", "गेहूं", "सरसों", "आलू"],
    image: "/products/fertilizer-dap.jpg"
  },
  {
    id: 7,
    name: "Bayer Confidor Insecticide",
    brand: "Bayer",
    category: "Pesticides",
    description: "Systemic insecticide for sucking pests. Controls aphids, jassids, and whiteflies effectively.",
    price: "₹520/bottle",
    available: true,
    crops: ["cotton", "vegetables", "wheat", "rice", "कपास", "सब्ज़ियाँ"],
    image: "/products/pesticide-confidor.jpg"
  },
  {
    id: 8,
    name: "Bayer Nativo Fungicide",
    brand: "Bayer",
    category: "Pesticides",
    description: "Broad-spectrum fungicide for sheath blight and leaf spot diseases. Dual mode of action.",
    price: "₹780/bottle",
    available: true,
    crops: ["rice", "wheat", "vegetables", "धान", "गेहूं"],
    image: "/products/pesticide-nativo.jpg"
  },
  {
    id: 9,
    name: "Bayer Solomon Insecticide",
    brand: "Bayer",
    category: "Pesticides",
    description: "Advanced insecticide combining two active ingredients. Excellent for stem borer and BPH control in rice.",
    price: "₹650/bottle",
    available: true,
    crops: ["rice", "sugarcane", "धान", "गन्ना"],
    image: "/products/pesticide-solomon.jpg"
  },
  {
    id: 10,
    name: "Hand Sprayer (16L)",
    brand: "Generic",
    category: "Tools",
    description: "Heavy-duty manual knapsack sprayer with brass nozzle. Ideal for pesticide and fertilizer application.",
    price: "₹1,800",
    available: true,
    crops: [],
    image: "/products/tool-sprayer.jpg"
  },
  {
    id: 11,
    name: "Soil Testing Kit",
    brand: "Generic",
    category: "Tools",
    description: "Complete soil analysis kit to test pH, nitrogen, phosphorus, and potassium levels in your field.",
    price: "₹950",
    available: true,
    crops: [],
    image: "/products/tool-soilkit.jpg"
  },
  {
    id: 12,
    name: "Pruning Secateurs",
    brand: "Generic",
    category: "Tools",
    description: "Sharp stainless steel pruning shears for trimming branches. Ergonomic grip for comfortable use.",
    price: "₹350",
    available: true,
    crops: [],
    image: "/products/tool-pruner.jpg"
  }
];

export const categories = ["All", "Seeds", "Fertilizers", "Pesticides", "Tools"];

export const crops = [
  "Wheat (गेहूं)", "Rice (धान)", "Maize (मक्का)", "Mustard (सरसों)",
  "Cotton (कपास)", "Sugarcane (गन्ना)", "Potato (आलू)", "Vegetables (सब्ज़ियाँ)"
];
