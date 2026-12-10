/**
 * Website design concepts shown in the gallery.
 * These are demo concepts with fictional brand names — not client projects.
 */

export const designCategories = [
  "All",
  "Business",
  "Portfolio",
  "Restaurant & Cafe",
  "E-commerce",
  "Education",
  "Healthcare",
  "Real Estate",
  "Personal",
] as const;

export type DesignCategory = Exclude<(typeof designCategories)[number], "All">;

export type ConceptIcon =
  | "briefcase"
  | "camera"
  | "coffee"
  | "bag"
  | "book"
  | "heart"
  | "home"
  | "pen";

export type DesignConcept = {
  slug: string;
  name: string;
  category: DesignCategory;
  description: string;
  icon: ConceptIcon;
  font: "sans" | "serif";
  heroVariant: "split" | "center" | "bold";
  radius: number;
  palette: {
    bg: string;
    surface: string;
    text: string;
    muted: string;
    primary: string;
    primaryText: string;
    accent: string;
    accent2: string;
  };
  nav: string[];
  eyebrow: string;
  headline: string;
  sub: string;
  cta: string;
  ctaSecondary: string;
  features: { title: string; text: string }[];
  itemsTitle: string;
  items: { title: string; meta: string; price?: string }[];
  closing: string;
};

export const designs: DesignConcept[] = [
  {
    slug: "meridian-consulting",
    name: "Meridian & Co.",
    category: "Business",
    description: "A calm, credible website for a consulting or service business with clear calls to action.",
    icon: "briefcase",
    font: "sans",
    heroVariant: "split",
    radius: 14,
    palette: {
      bg: "#F7F8FA",
      surface: "#FFFFFF",
      text: "#14213D",
      muted: "#5B6478",
      primary: "#1F4E8C",
      primaryText: "#FFFFFF",
      accent: "#D6E4F5",
      accent2: "#F2C14E",
    },
    nav: ["Services", "Approach", "Insights", "Contact"],
    eyebrow: "Business consulting",
    headline: "Practical strategy for growing businesses.",
    sub: "We help small and mid-sized teams plan clearly, operate efficiently and grow with confidence.",
    cta: "Book a call",
    ctaSecondary: "Our services",
    features: [
      { title: "Strategy", text: "Clear roadmaps built around your goals." },
      { title: "Operations", text: "Simpler processes that save time." },
      { title: "Growth", text: "Focused plans for sustainable results." },
    ],
    itemsTitle: "How we help",
    items: [
      { title: "Business planning", meta: "Workshops & roadmap" },
      { title: "Process review", meta: "Audit & recommendations" },
      { title: "Market research", meta: "Insights & positioning" },
    ],
    closing: "Let's talk about where your business is heading.",
  },
  {
    slug: "studio-okra-portfolio",
    name: "Studio Okra",
    category: "Portfolio",
    description: "A bold, image-first portfolio for designers, photographers and creative freelancers.",
    icon: "camera",
    font: "sans",
    heroVariant: "bold",
    radius: 4,
    palette: {
      bg: "#F4F1EC",
      surface: "#FFFFFF",
      text: "#111111",
      muted: "#6B6560",
      primary: "#111111",
      primaryText: "#F4F1EC",
      accent: "#E36414",
      accent2: "#C9D6C3",
    },
    nav: ["Work", "About", "Journal", "Say hi"],
    eyebrow: "Design & visual direction",
    headline: "Visual stories, carefully crafted.",
    sub: "An independent creative practice focused on identity, editorial and photography.",
    cta: "See the work",
    ctaSecondary: "About me",
    features: [
      { title: "Identity", text: "Logos and visual systems." },
      { title: "Editorial", text: "Layouts for print and screen." },
      { title: "Photography", text: "Product and lifestyle shoots." },
    ],
    itemsTitle: "Selected work",
    items: [
      { title: "Coastal Market", meta: "Identity" },
      { title: "Field Notes Vol. 2", meta: "Editorial" },
      { title: "Clay & Light", meta: "Photography" },
    ],
    closing: "Have a project in mind? Let's make something good.",
  },
  {
    slug: "olive-ember-cafe",
    name: "Olive & Ember",
    category: "Restaurant & Cafe",
    description: "A warm, appetizing site with menu highlights, opening hours and table reservations.",
    icon: "coffee",
    font: "serif",
    heroVariant: "center",
    radius: 18,
    palette: {
      bg: "#FBF6EE",
      surface: "#FFFFFF",
      text: "#3B2A20",
      muted: "#7E6A5C",
      primary: "#7A3E1D",
      primaryText: "#FFF8EF",
      accent: "#E9D5BC",
      accent2: "#8A9A5B",
    },
    nav: ["Menu", "Our Story", "Visit", "Reserve"],
    eyebrow: "Wood-fired kitchen & coffee bar",
    headline: "Slow food, warm company.",
    sub: "Seasonal plates, fresh bread every morning and coffee roasted just down the road.",
    cta: "Reserve a table",
    ctaSecondary: "View menu",
    features: [
      { title: "Fresh daily", text: "Bread and pastries baked every morning." },
      { title: "Local produce", text: "Ingredients from nearby farms." },
      { title: "Cozy space", text: "Perfect for brunch or a quiet dinner." },
    ],
    itemsTitle: "From the menu",
    items: [
      { title: "Ember Flatbread", meta: "Tomato, basil, mozzarella", price: "$14" },
      { title: "Harvest Bowl", meta: "Grains, roasted veg, tahini", price: "$12" },
      { title: "House Latte", meta: "Our signature blend", price: "$4" },
    ],
    closing: "Open daily from 8am. We'd love to have you.",
  },
  {
    slug: "kindred-goods-shop",
    name: "Kindred Goods",
    category: "E-commerce",
    description: "A clean online store layout with product highlights, categories and a smooth shopping feel.",
    icon: "bag",
    font: "sans",
    heroVariant: "split",
    radius: 20,
    palette: {
      bg: "#FFFFFF",
      surface: "#F6F4F1",
      text: "#1E1E1E",
      muted: "#6E6A66",
      primary: "#2E5E4E",
      primaryText: "#FFFFFF",
      accent: "#EADFD3",
      accent2: "#F4B6A6",
    },
    nav: ["Shop", "Collections", "About", "Cart (0)"],
    eyebrow: "New season collection",
    headline: "Everyday goods, thoughtfully made.",
    sub: "Handpicked home and lifestyle products designed to last — delivered to your door.",
    cta: "Shop now",
    ctaSecondary: "Collections",
    features: [
      { title: "Free shipping", text: "On orders over a set amount." },
      { title: "Easy returns", text: "Simple, hassle-free process." },
      { title: "Secure checkout", text: "Trusted payment options." },
    ],
    itemsTitle: "Bestsellers",
    items: [
      { title: "Linen Throw", meta: "Home", price: "$48" },
      { title: "Stoneware Mug", meta: "Kitchen", price: "$18" },
      { title: "Canvas Tote", meta: "Accessories", price: "$24" },
    ],
    closing: "Join the newsletter for early access to new drops.",
  },
  {
    slug: "brightleaf-academy",
    name: "Brightleaf Academy",
    category: "Education",
    description: "A friendly site for tutors, schools or online courses with course listings and enrollment.",
    icon: "book",
    font: "sans",
    heroVariant: "center",
    radius: 16,
    palette: {
      bg: "#F5F9F6",
      surface: "#FFFFFF",
      text: "#163126",
      muted: "#5A6E64",
      primary: "#2F8F5B",
      primaryText: "#FFFFFF",
      accent: "#D7EEDF",
      accent2: "#FFD166",
    },
    nav: ["Courses", "Tutors", "Pricing", "Enroll"],
    eyebrow: "Online & in-person classes",
    headline: "Learning that fits your life.",
    sub: "Small classes, patient tutors and flexible schedules for students of every level.",
    cta: "Browse courses",
    ctaSecondary: "Free trial class",
    features: [
      { title: "Small groups", text: "More attention for every student." },
      { title: "Flexible times", text: "Morning, evening and weekends." },
      { title: "Progress tracking", text: "Clear updates for parents." },
    ],
    itemsTitle: "Popular courses",
    items: [
      { title: "Math Foundations", meta: "Grades 6–8 · 10 weeks" },
      { title: "Creative Writing", meta: "All ages · 8 weeks" },
      { title: "Intro to Coding", meta: "Beginners · 12 weeks" },
    ],
    closing: "Start with a free trial class this week.",
  },
  {
    slug: "willow-family-clinic",
    name: "Willow Family Clinic",
    category: "Healthcare",
    description: "A reassuring, accessible clinic website with services, doctor info and appointment booking.",
    icon: "heart",
    font: "sans",
    heroVariant: "split",
    radius: 22,
    palette: {
      bg: "#F3F8FB",
      surface: "#FFFFFF",
      text: "#0F2A3A",
      muted: "#557083",
      primary: "#1B7A8C",
      primaryText: "#FFFFFF",
      accent: "#D3EBF0",
      accent2: "#B8E0C8",
    },
    nav: ["Services", "Doctors", "Patients", "Book"],
    eyebrow: "Family healthcare",
    headline: "Caring for every stage of life.",
    sub: "Friendly, unhurried care for adults and children — with easy online appointments.",
    cta: "Book appointment",
    ctaSecondary: "Our services",
    features: [
      { title: "Same-week visits", text: "Book online in minutes." },
      { title: "Family care", text: "Children, adults and seniors." },
      { title: "Clear guidance", text: "We take time to explain." },
    ],
    itemsTitle: "Our services",
    items: [
      { title: "General check-ups", meta: "All ages" },
      { title: "Child health", meta: "Vaccines & growth" },
      { title: "Wellness plans", meta: "Preventive care" },
    ],
    closing: "Need an appointment? We're here to help.",
  },
  {
    slug: "hearth-homes-realty",
    name: "Hearth Homes",
    category: "Real Estate",
    description: "An elegant property website with featured listings, search and agent contact.",
    icon: "home",
    font: "serif",
    heroVariant: "bold",
    radius: 12,
    palette: {
      bg: "#FAF8F5",
      surface: "#FFFFFF",
      text: "#22201C",
      muted: "#6F6A62",
      primary: "#3D4B3A",
      primaryText: "#FAF8F5",
      accent: "#E5DED2",
      accent2: "#C8A97E",
    },
    nav: ["Buy", "Rent", "Sell", "Contact"],
    eyebrow: "Homes & properties",
    headline: "Find a place that feels like home.",
    sub: "Curated listings, honest advice and a smooth process from first viewing to keys in hand.",
    cta: "Search homes",
    ctaSecondary: "Talk to an agent",
    features: [
      { title: "Curated listings", text: "Quality homes, verified details." },
      { title: "Local knowledge", text: "Guidance on every neighborhood." },
      { title: "Simple process", text: "Support at every step." },
    ],
    itemsTitle: "Featured homes",
    items: [
      { title: "Garden Cottage", meta: "3 bed · 2 bath", price: "$420k" },
      { title: "City Loft", meta: "2 bed · 1 bath", price: "$315k" },
      { title: "Lakeside House", meta: "4 bed · 3 bath", price: "$590k" },
    ],
    closing: "Ready to find your next home? Let's start the search.",
  },
  {
    slug: "jamie-notes-personal",
    name: "Jamie Rivers",
    category: "Personal",
    description: "A simple personal website or blog to share your story, writing, resume and links.",
    icon: "pen",
    font: "serif",
    heroVariant: "center",
    radius: 10,
    palette: {
      bg: "#FFFDF8",
      surface: "#FFFFFF",
      text: "#2A2622",
      muted: "#77706A",
      primary: "#5B4BC4",
      primaryText: "#FFFFFF",
      accent: "#ECE8FB",
      accent2: "#FFC9A8",
    },
    nav: ["About", "Writing", "Resume", "Contact"],
    eyebrow: "Writer & product designer",
    headline: "Hi, I'm Jamie. I write about design and life.",
    sub: "Notes on building things, learning in public and the small details that matter.",
    cta: "Read the blog",
    ctaSecondary: "About me",
    features: [
      { title: "Essays", text: "Long-form thoughts on design." },
      { title: "Notes", text: "Short ideas and learnings." },
      { title: "Projects", text: "Things I've been building." },
    ],
    itemsTitle: "Recent writing",
    items: [
      { title: "On designing slowly", meta: "Essay · 6 min read" },
      { title: "My simple workspace", meta: "Note · 3 min read" },
      { title: "Lessons from side projects", meta: "Essay · 8 min read" },
    ],
    closing: "Subscribe for a short letter once a month.",
  },
];

export const getDesign = (slug: string) => designs.find((d) => d.slug === slug);
