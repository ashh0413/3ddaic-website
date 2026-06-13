import {
  Boxes,
  Building2,
  CarFront,
  Factory,
  GraduationCap,
  Layers3,
  Microscope,
  PackageCheck,
  Ruler,
  ScanLine,
  Settings2,
  Sparkles,
  Upload,
  WandSparkles,
} from "lucide-react";

export const navigation = [
  { label: "Services", href: "/services" },
  { label: "Materials", href: "/materials" },
  { label: "Education", href: "/education" },
  { label: "Contact", href: "/contact" },
];

export const partnerNames = ["NORTHSTAR", "VECTOR", "AXIOM", "KINETIC", "FORMA"];

export const metrics = [
  { value: "98.7%", label: "On-time delivery" },
  { value: "±0.1 mm", label: "Production tolerance" },
  { value: "24 hr", label: "Typical lead time" },
];

export const services = [
  {
    number: "01",
    title: "FDM 3D Printing",
    description:
      "Durable, dimensionally accurate parts built in engineering-grade thermoplastics — PLA, ABS, PETG, ASA, and TPU.",
    detail: "Functional parts · Clean finish",
    icon: Layers3,
  },
  {
    number: "02",
    title: "Custom Products",
    description:
      "Personalised keychains, NFC tags, gifts, and practical custom-made products printed to order.",
    detail: "Personalised · Made to order",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Rapid Prototyping",
    description:
      "Validate fit, form, and function quickly with expert guidance from file to finished part.",
    detail: "Fast iteration · DFM support",
    icon: WandSparkles,
  },
  {
    number: "04",
    title: "CAD & Design",
    description:
      "Turn your idea into a manufacturable 3D model with hands-on design support, then print it in-house.",
    detail: "Modeling · Optimisation",
    icon: WandSparkles,
  },
];

export const materials = [
  {
    code: "PLA",
    name: "PLA",
    category: "Everyday polymer",
    description:
      "Crisp detail and vivid colours — perfect for keychains, models, gifts, and display parts.",
    stats: [
      ["Detail", "High"],
      ["Finish", "Smooth"],
      ["Strength", "Good"],
    ],
    tone: "#D9D9D9",
  },
  {
    code: "ABS",
    name: "ABS",
    category: "Tough engineering",
    description:
      "Impact-resistant and heat-tolerant for functional parts that need to take a knock.",
    stats: [
      ["Strength", "High"],
      ["Heat", "High"],
      ["Finish", "Matte"],
    ],
    tone: "#3A3A3A",
  },
  {
    code: "PETG",
    name: "PETG",
    category: "Durable all-rounder",
    description:
      "Strong, slightly flexible, and chemical-resistant — great for brackets and housings.",
    stats: [
      ["Strength", "High"],
      ["Flex", "Some"],
      ["Finish", "Glossy"],
    ],
    tone: "#C98A3A",
  },
  {
    code: "ASA",
    name: "ASA",
    category: "UV / outdoor",
    description:
      "Weather- and UV-resistant for parts that live outdoors without fading or going brittle.",
    stats: [
      ["UV", "Excellent"],
      ["Heat", "High"],
      ["Finish", "Matte"],
    ],
    tone: "#8A8A8A",
  },
  {
    code: "TPU",
    name: "Flexible TPU",
    category: "Elastomer",
    description:
      "Rubber-like flexibility for seals, grips, protective parts, and flexible mechanisms.",
    stats: [
      ["Shore", "95A"],
      ["Finish", "Soft touch"],
      ["Flex", "Very high"],
    ],
    tone: "#4B4B4B",
  },
];

export const processSteps = [
  {
    title: "Upload model",
    description: "Securely upload your STEP, STL, or 3MF file.",
    icon: Upload,
  },
  {
    title: "Configure print",
    description: "Choose material, finish, quantity, and lead time.",
    icon: Settings2,
  },
  {
    title: "Receive quote",
    description: "Get transparent pricing and expert DFM feedback.",
    icon: ScanLine,
  },
  {
    title: "Production",
    description: "Your parts are printed, finished, and inspected.",
    icon: Factory,
  },
  {
    title: "Delivery",
    description: "Track your order from our floor to your door.",
    icon: PackageCheck,
  },
];

export const industries = [
  {
    title: "Automotive",
    description: "Fixtures, tooling, housings, and validation prototypes.",
    icon: CarFront,
    metric: "41% faster iteration",
  },
  {
    title: "Robotics",
    description: "Lightweight structures and complex functional assemblies.",
    icon: Boxes,
    metric: "Low-volume ready",
  },
  {
    title: "Education",
    description: "Durable teaching aids, research models, and student builds.",
    icon: GraduationCap,
    metric: "Campus programs",
  },
  {
    title: "Manufacturing",
    description: "Custom jigs, fixtures, guards, and replacement components.",
    icon: Factory,
    metric: "Factory-floor proven",
  },
  {
    title: "Architecture",
    description: "Detailed scale models with material and finish flexibility.",
    icon: Building2,
    metric: "Presentation quality",
  },
];

export const testimonials = [
  {
    quote:
      "Got a 3D-printed keychain from Lyndon, one for me and one for my friend and we're both obsessed. The quality is solid and it looks so clean. Huge respect to him for doing this at such a young age.",
    name: "Anjali Sharma",
    role: "Verified customer",
    initials: "AS",
    rating: 5,
  },
  {
    quote:
      "Super happy with my 3D print order. Lyndon absolutely nailed it. The quality is top-notch and the service was fast and affordable.",
    name: "Mercy Dourado",
    role: "Verified customer",
    initials: "MD",
    rating: 5,
  },
  {
    quote:
      "Lyndon who runs this is fantastic and very talented. Great fun stuff and also practical custom-made products from his 3D printers.",
    name: "Pratim Mukerjea",
    role: "Verified customer",
    initials: "PM",
    rating: 5,
  },
  {
    quote:
      "Incredible work. He took my ideas and turned them into a stunning 3D reality. Fast, professional and highly skilled.",
    name: "Mitesh Devsekar",
    role: "Verified customer",
    initials: "MD",
    rating: 5,
  },
  {
    quote:
      "Quick design and fast printing service. Fully recommend Lyndon for 3D printing in Goa.",
    name: "Pramod Divgi",
    role: "Verified customer",
    initials: "PD",
    rating: 5,
  },
  {
    quote:
      "I had customized NFC tags made and the quality and functionality exceeded expectations. Professional finish and excellent service.",
    name: "Craig Ferrao",
    role: "Verified customer",
    initials: "CF",
    rating: 5,
  },
  {
    quote: "Best 3D printing service in Goa.",
    name: "Reshma Naik",
    role: "Verified customer",
    initials: "RN",
    rating: 5,
  },
];

export const faqs = [
  {
    question: "What file formats do you accept?",
    answer:
      "STEP is preferred for the most accurate manufacturing review. We also accept STL, 3MF, OBJ, and SolidWorks part files.",
  },
  {
    question: "How quickly can you produce my parts?",
    answer:
      "Most prototype orders ship in 1–3 business days. Larger quantities, complex finishing, or specialist materials may require additional time.",
  },
  {
    question: "Can you help me choose a material?",
    answer:
      "Yes. Share the part’s mechanical, environmental, and cosmetic requirements and our engineers will recommend the most suitable process and material.",
  },
  {
    question: "Do you support production quantities?",
    answer:
      "Yes. We support bridge and low-volume production with documented process controls, repeatable finishing, and inspection reporting.",
  },
  {
    question: "Is my design data secure?",
    answer:
      "Files are encrypted in transit and at rest, access is tightly controlled, and mutual NDAs are available for sensitive projects.",
  },
];

export const capabilities = [
  { label: "ISO-aligned inspection", icon: Ruler },
  { label: "Engineering review", icon: Microscope },
  { label: "Secure file handling", icon: ScanLine },
];

// Work showcase. To publish a real project, set `image` to a file in /public
// (e.g. "/portfolio/keychain.jpg") — the card swaps the placeholder for the photo
// automatically. Leave `image` undefined to keep the "coming soon" placeholder.
export type PortfolioItem = {
  title: string;
  category: string;
  image?: string;
};

export const portfolio: PortfolioItem[] = [
  { title: "Wedding Cake Toppers", category: "Custom Product", image: "/portfolio/wedding-figurines.jpg" },
  { title: "Boat Concept Model", category: "Rapid Prototyping", image: "/portfolio/boat-prototype.jpg" },
  { title: "Helical Drive Gear", category: "Functional Part", image: "/portfolio/helical-gear.jpg" },
  { title: "Custom Pet Figurine", category: "Personalised Print", image: "/portfolio/dog-figurine.jpg" },
  { title: "Backlit Lithophane", category: "Concept Model", image: "/portfolio/lithophane.jpg" },
  { title: "QR Nameplate Batch", category: "Production Run", image: "/portfolio/nameplates-batch.jpg" },
];
