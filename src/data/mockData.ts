import { 
  ServiceItem, 
  FabricSwatch, 
  IndustryItem, 
  ProcessStep, 
  WhyChooseUsItem, 
  StatItem, 
  TestimonialItem 
} from '../types';

export const STATS_DATA: StatItem[] = [
  {
    number: "20+",
    label: "Years Experience",
    subtitle: "Over two decades of crafting institutional excellence",
    iconName: "Award"
  },
  {
    number: "1000+",
    label: "Projects Delivered",
    subtitle: "Across schools, hospitals & corporate enterprises",
    iconName: "CheckCircle2"
  },
  {
    number: "100%",
    label: "Commitment to Quality",
    subtitle: "Strict multi-stage inspection for every order",
    iconName: "ShieldCheck"
  },
  {
    number: "B2B",
    label: "Institutional Specialists",
    subtitle: "Tailored bulk production & dedicated account management",
    iconName: "Building2"
  }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "uniform-manufacturing",
    title: "Uniform Manufacturing",
    description: "Professional uniforms designed for schools, hospitals, and corporate organizations built for daily elegance and durability.",
    iconName: "Scissors",
    category: "manufacturing",
    features: [
      "Precision custom fitting & tailored patterning",
      "Reinforced stress seams for high-frequency wear",
      "Colormatch embroidery & branded crest integration",
      "Strict quality control at every assembly step"
    ],
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "fabric-sourcing",
    title: "Fabric Sourcing",
    description: "Reliable sourcing solutions based on customer specifications and specific operational requirements.",
    iconName: "Layers",
    category: "sourcing",
    features: [
      "Direct mill access for competitive volume pricing",
      "Colorfastness & shrink-proof lab testing certification",
      "Specialty technical fabrics (Antimicrobial, Flame-retardant)",
      "Custom shade dyeing matching exact brand identity"
    ],
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "bulk-orders",
    title: "Bulk Institutional Orders",
    description: "Efficient, scalable production for organizations requiring large-scale, ongoing uniform solutions.",
    iconName: "Boxes",
    category: "bulk",
    features: [
      "Dedicated production lines for 500+ unit batches",
      "Staggered seasonal dispatch schedules",
      "Individual name-tagged & size-sorted packaging",
      "Consistent re-order availability year-round"
    ],
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "customized-solutions",
    title: "Customized Solutions",
    description: "Tailored apparel solutions developed according to each organization's unique branding and operational needs.",
    iconName: "Sparkles",
    category: "custom",
    features: [
      "3D mockup design & prototype sampling",
      "Ergonomic design adaptations for active roles",
      "Specialized pocketing & accessory loops",
      "Exclusive fabric blends developed per specification"
    ],
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=1200&q=80"
  }
];

export const FABRIC_CATALOG: FabricSwatch[] = [
  {
    id: "poly-viscose-suiting",
    name: "Royal Poly-Viscose Suiting",
    category: "Corporate & Executive",
    composition: "67% Polyester / 33% Viscose",
    gsm: 240,
    weave: "Twill Weave",
    durabilityScore: 9.8,
    breathability: "High Breathability",
    colorOptions: ["Navy Royal (#0A3D91)", "Charcoal Grey (#2D3748)", "Jet Black (#1A202C)", "Classic Beige (#D6C7B2)"],
    recommendedFor: ["Executive Chef Coats", "Hospitality Uniforms", "Corporate Trousers", "Formal Vests"],
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "antimicrobial-medical",
    name: "BioProtect Antimicrobial Poplin",
    category: "Healthcare & Labs",
    composition: "65% Poly / 35% Cotton + Silver-Ion Finish",
    gsm: 185,
    weave: "Plain Poplin",
    durabilityScore: 9.5,
    breathability: "Ultra-Breathable",
    colorOptions: ["Medical Blue (#2B6CB0)", "Surgical Green (#276749)", "Pure White (#FFFFFF)", "Soft Teal (#319795)"],
    recommendedFor: ["Surgical Scrubs", "Doctor Coats", "Nurse Tunics"],
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "cotton-drill-school",
    name: "Heavy-Duty Cotton Drill",
    category: "Education & Workwear",
    composition: "100% Combed Fine Cotton",
    gsm: 280,
    weave: "Heavy Drill Weave",
    durabilityScore: 9.9,
    breathability: "Medium-High",
    colorOptions: ["Deep Navy", "Forest Green", "Khaki Tan", "Maroon Crimson"],
    recommendedFor: ["School Shorts & Trousers", "Pinafores", "Technical Jackets"],
    image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "breathable-oxford",
    name: "Executive Oxford Cotton",
    category: "Corporate Shirts",
    composition: "80% Cotton / 20% Polyester",
    gsm: 160,
    weave: "Basket Weave",
    durabilityScore: 8.9,
    breathability: "Maximum Ventilation",
    colorOptions: ["Crisp Sky Blue", "Pure Pearl White", "French Blue Striped"],
    recommendedFor: ["Corporate Staff Shirts", "Hospitality Front Desk"],
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=600&q=80"
  }
];

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    id: "corporate",
    title: "Corporate & Hospitality (Chef Coats)",
    tagline: "Master executive chef coats & corporate hospitality uniforms engineered for perfection.",
    description: "Precision-tailored Executive Chef Coats, double-breasted culinary jackets, kitchen aprons, and hospitality front-line apparel crafted from stain-release, heat-resistant, and high-breathability premium fabrics.",
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1200&q=80",
    keyFeatures: [
      "Double-breasted Executive Chef Coats with piping trim & mandarin collar",
      "Underarm mesh ventilation & stain-release liquid barrier treatment",
      "Thermometer sleeve pockets & reinforced double-stitched stress seams",
      "Custom hospitality logo embroidery & corporate cresting"
    ],
    popularFabrics: ["BioProtect Chef Cotton", "Royal Poly-Viscose", "Lycra Stretch Twill"],
    iconName: "Briefcase"
  },
  {
    id: "healthcare",
    title: "Healthcare",
    tagline: "Comfortable, durable uniforms that support medical professionals.",
    description: "Antimicrobial scrubs, doctor lab coats, nurse tunics, and support staff uniforms designed for intense shift demands and easy laundering.",
    image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=800&q=80",
    keyFeatures: [
      "Silver-ion antimicrobial & fluid-resistant treatment",
      "Fade-resistant colors capable of high-temp industrial washes",
      "Ergonomic double-stitched utility pockets",
      "Lightweight, breathable stretch poplin construction"
    ],
    popularFabrics: ["BioProtect Poplin", "Flex-Poly Scrub Fabric", "Antimicrobial Twill"],
    iconName: "HeartPulse"
  },
  {
    id: "education",
    title: "Educational Institutions",
    tagline: "High-quality school uniforms built for everyday comfort & durability.",
    description: "Complete uniform solutions for kindergarten through senior secondary institutions, including blazers, pinafores, sports tees, and ties.",
    image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80",
    keyFeatures: [
      "Heavy-duty cotton drill designed for playground resilience",
      "Pilling-resistant and shrink-proof pre-shrunk fabrics",
      "Custom woven crests, neckties, and belt accessories",
      "Size-inclusive grading with adjustable elastic waistbands"
    ],
    popularFabrics: ["Heavy-Duty Cotton Drill", "Colorfast Poly-Cotton", "Pique Knit Cotton"],
    iconName: "GraduationCap"
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Contact Us",
    description: "Reach us through our website, WhatsApp, direct phone call, or Instagram.",
    details: ["Instant response within 2 business hours", "Dedicated B2B account consultant assigned"],
    iconName: "MessageSquarePhone"
  },
  {
    step: "02",
    title: "Requirement Discussion",
    description: "We understand your uniform requirements, quantity, budget, and project goals.",
    details: ["On-site measurement options for large teams", "Design style consultation & 3D mockups"],
    iconName: "ClipboardList"
  },
  {
    step: "03",
    title: "Fabric Selection",
    description: "Source fabrics according to your exact specifications and climate needs.",
    details: ["Physical fabric swatch kit delivered to your office", "Lab testing reports on GSM & colorfastness"],
    iconName: "Palette"
  },
  {
    step: "04",
    title: "Quotation",
    description: "Receive a transparent, all-inclusive, and highly competitive B2B quotation.",
    details: ["No hidden costs or unexpected charges", "Flexible tiered volume pricing for bulk orders"],
    iconName: "FileCheck"
  },
  {
    step: "05",
    title: "Production",
    description: "Expert manufacturing in state-of-the-art facilities with strict quality checks.",
    details: ["Precision automated cutting & master tailoring", "Multi-point inspection before packaging"],
    iconName: "Factory"
  },
  {
    step: "06",
    title: "Delivery",
    description: "Reliable and timely delivery of completed orders right to your doorstep.",
    details: ["Size-segregated individual packaging", "On-time guarantee with tracking updates"],
    iconName: "Truck"
  }
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: "experience",
    title: "20+ Years of Experience",
    description: "Two decades of specialized expertise in institutional apparel manufacturing and fabric science.",
    iconName: "ShieldAlert"
  },
  {
    id: "pricing",
    title: "Competitive Pricing",
    description: "Direct mill partnerships enable us to offer maximum quality at optimal wholesale rates.",
    iconName: "Coins"
  },
  {
    id: "quality",
    title: "Premium Quality Standards",
    description: "Strict ISO-aligned quality audits ensuring flawless stitching, color stability, and fit.",
    iconName: "CheckCircle2"
  },
  {
    id: "customization",
    title: "Customized Uniform Solutions",
    description: "Tailor-made designs created from scratch to match your exact corporate or institution brand identity.",
    iconName: "Sparkles"
  },
  {
    id: "fabric-sourcing",
    title: "Fabric Sourcing Experts",
    description: "We source specialty fabrics, custom dyes, and technical weaves based on client specifications.",
    iconName: "Layers"
  },
  {
    id: "support",
    title: "Reliable Customer Support",
    description: "Responsive, personal account managers to handle queries, adjustments, and re-orders.",
    iconName: "Headphones"
  },
  {
    id: "detail",
    title: "Attention to Detail",
    description: "From reinforced buttonholes to gold-thread embroidery, we never compromise on details.",
    iconName: "Eye"
  },
  {
    id: "craftsmanship",
    title: "Professional Craftsmanship",
    description: "Master tailors and skilled textile artisans dedicated to precision cutting and finishing.",
    iconName: "Scissors"
  },
  {
    id: "relationships",
    title: "Long-Term Business Relationships",
    description: "Trusted partners for over 100+ recurring corporate, medical, and educational institutions.",
    iconName: "Handshake"
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "rajadhani",
    companyName: "Rajadhani Group (4-Star Hotel)",
    location: "Thiruvananthapuram (TVM), Kerala",
    industry: "Hospitality & Corporate",
    quote: "Dreamz Fabrics & Garments has been supplying staff uniforms across our 4-star hotels, dining establishments, and corporate divisions in Trivandrum for years. The fabric durability, crisp tailoring, and elegant finish reflect our luxury standards perfectly.",
    contactPerson: "K. R. Nair",
    role: "General Manager - Hospitality Operations",
    logoText: "RAJADHANI",
    rating: 5
  },
  {
    id: "taj-trivandrum",
    companyName: "Taj Trivandrum",
    location: "Thiruvananthapuram (TVM), Kerala",
    industry: "Luxury 5-Star Hotel",
    quote: "Maintaining immaculate uniform aesthetics for front-desk, culinary, and housekeeping staff is vital at Taj. Dreamz provides high-thread-count custom tailored uniforms that handle intensive daily operations effortlessly.",
    contactPerson: "Anand Verma",
    role: "Director of Material Management",
    logoText: "TAJ TRIVANDRUM",
    rating: 5
  },
  {
    id: "estuary-poovar",
    companyName: "Estuary Island Poovar",
    location: "Poovar, Trivandrum (TVM), Kerala",
    industry: "Island Resort & Spa",
    quote: "For an eco-luxury island resort in Trivandrum, our resort wear and staff attire require specialized tropical cotton-blend fabrics that remain breathable and pristine. Dreamz delivered superior quality on time.",
    contactPerson: "Sudheesh Kumar",
    role: "Head of Resort Operations",
    logoText: "ESTUARY POOVAR",
    rating: 5
  },
  {
    id: "gokulam-grand",
    companyName: "Gokulam Grand Trivandrum",
    location: "Thiruvananthapuram (TVM), Kerala",
    industry: "5-Star Luxury Hotel & Conventions",
    quote: "From executive chef coats for culinary staff to specialized banquet uniforms, Dreamz Fabrics & Garments consistently meets our strict luxury hospitality specifications with pristine precision.",
    contactPerson: "R. Jayachandran",
    role: "Corporate Purchase Manager",
    logoText: "GOKULAM GRAND",
    rating: 5
  }
];

export const FAQ_DATA = [
  {
    question: "What is the minimum order quantity (MOQ) for uniform manufacturing?",
    answer: "Our standard minimum order quantity starts at 50 sets per style. However, for recurring institutional clients, we accommodate smaller replenishment orders as needed."
  },
  {
    question: "Can you source specific fabric shades to match our exact brand color guidelines?",
    answer: "Yes, absolutely! We offer custom shade dyeing based on Pantone codes or physical swatch samples to ensure 100% brand alignment."
  },
  {
    question: "Do you provide sample sets before full production begins?",
    answer: "Yes. Once the initial requirement discussion and quotation are approved, we fabricate pre-production sample uniforms for fit and quality sign-off."
  },
  {
    question: "How long does a typical bulk order take from design to delivery?",
    answer: "Standard production lead time ranges between 14 to 21 business days, depending on batch size and fabric customization requirements. Expedited timelines can be arranged for urgent requirements."
  }
];
