export type Service = {
  id: string;
  title: (typeof import("./site").serviceOptions)[number];
  description: string;
  items: string[];
  details: string;
  timeline: string;
  tint: "sage" | "sky" | "peach" | "sand";
};

export const services: Service[] = [
  {
    id: "web",
    title: "Website Development",
    description: "Fast, modern and mobile-friendly websites that look great and are easy to manage.",
    items: ["Business websites", "Portfolio websites", "E-commerce websites", "Landing pages", "Custom websites"],
    details:
      "We plan the structure with you, design the look, then build it with modern, SEO-friendly technology. You get a responsive site, basic on-page SEO, a contact form and guidance on updating your content.",
    timeline: "Typical timeline: 1–4 weeks",
    tint: "sage",
  },
  {
    id: "mobile",
    title: "Mobile App Development",
    description: "Clean, user-friendly mobile apps built around what your users actually need.",
    items: ["Android applications", "iOS applications", "Custom mobile solutions"],
    details:
      "We start with a simple, focused first version — mapping screens and user flows before writing code. Cross-platform development helps keep costs down while delivering a smooth experience on both Android and iOS.",
    timeline: "Typical timeline: 4–12 weeks",
    tint: "sky",
  },
  {
    id: "content",
    title: "Content Creation",
    description: "Scroll-stopping social content that keeps your brand consistent and engaging.",
    items: ["Social media posts", "Reels and short videos", "Promotional content", "Product creatives"],
    details:
      "We create on-brand posts, short videos and promotional visuals — as one-off pieces or a monthly content pack — so your channels stay active without taking up all your time.",
    timeline: "One-off pieces or monthly packs",
    tint: "peach",
  },
  {
    id: "branding",
    title: "Branding & Digital Services",
    description: "A clear, memorable identity and the essentials to help people find you online.",
    items: ["Logo and brand identity", "Social media creatives", "Basic SEO", "Google Business Profile optimization"],
    details:
      "From a logo and color palette to a simple brand guide, we help you look consistent everywhere. We can also set up or improve your Google Business Profile and cover basic SEO so local customers can find you.",
    timeline: "Typical timeline: 1–3 weeks",
    tint: "sand",
  },
];
