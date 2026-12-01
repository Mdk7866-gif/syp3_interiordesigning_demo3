export const studio = {
  name: "Form & Field Studio",
  shortName: "Form & Field",
  location: "Ahmedabad, India",
  phoneDisplay: "+91 85112 74216",
  phoneTel: "+918511274216",
  whatsappUrl: `https://wa.me/918511274216?text=${encodeURIComponent("Hello Form & Field Studio, I would like to discuss an interior design project.")}`,
  founded: "2014",
};

export const founder = {
  name: "Neel Vora",
  role: "Founder & Principal Architect",
  bio: "Founded Form & Field in Ahmedabad with a simple idea: a well-made space should feel natural to the people who use it. Neel leads the studio’s design direction and guides each project from its first sketch through delivery.",
  image: "/images/about/neel-vora.webp",
};

export const navigation = [
  { label: "Projects", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Awards", href: "/awards" },
] as const;

export const socialLinks = [
  {
    platform: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/formandfield.studio/",
  },
  {
    platform: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/formandfield.studio/",
  },
  {
    platform: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/form-field-studio/",
  },
] as const;

export const services = [
  {
    number: "01",
    title: "Interior architecture",
    description:
      "A clear spatial plan, thoughtful circulation and a strong architectural idea—built around the way you live or work.",
    includes: ["Space planning", "Interior architecture", "Lighting concepts"],
  },
  {
    number: "02",
    title: "Residential interiors",
    description:
      "Layered, personal homes that balance lasting materials with the rituals and rhythms of everyday life.",
    includes: ["Homes & apartments", "Material palettes", "Bespoke joinery"],
  },
  {
    number: "03",
    title: "Workplaces & hospitality",
    description:
      "Distinctive environments for teams and guests, shaped by a clear sense of place and purpose.",
    includes: ["Workspaces", "Boutique hospitality", "Guest experience"],
  },
  {
    number: "04",
    title: "Renovation & renewal",
    description:
      "A considered second life for existing spaces, preserving what matters while making room for what is next.",
    includes: ["Existing-space reviews", "Phased improvements", "Finish upgrades"],
  },
  {
    number: "05",
    title: "Project delivery",
    description:
      "Design intent carried carefully through documentation, coordination and the details of the final installation.",
    includes: ["Design documentation", "Consultant coordination", "Site reviews"],
  },
];

export const team = [
  {
    name: "Mira Shah",
    role: "Senior Interior Designer",
    bio: "Develops the studio’s material palettes and interior details, from the first sample board to the last fitting.",
    image: "/images/about/mira-shah.webp",
  },
  {
    name: "Ira Desai",
    role: "Interior Designer",
    bio: "Shapes calm, practical rooms through close attention to light, colour and everyday routines.",
    image: "/images/about/ira-desai.webp",
  },
  {
    name: "Kabir Patel",
    role: "Project Lead",
    bio: "Coordinates consultants and site teams to keep delivery aligned with the agreed design.",
    image: "/images/about/kabir-patel.webp",
  },
  {
    name: "Aanya Rao",
    role: "Materials Consultant",
    bio: "Researches finishes and natural materials, helping each project find a coherent, durable palette.",
    image: "/images/about/aanya-rao.webp",
  },
];

export const awards = [
  {
    year: "2024",
    name: "Realty+ AADF Awards",
    recognition: "Best Residential Architectural Design of the Year",
    project: "Terracotta Screen House · Maninagar, Ahmedabad",
    image: "/images/awards/aadf-2024.webp",
    source: "https://prashantparmar.com/awards/realty-aadf-awards-2024/",
  },
  {
    year: "2023",
    name: "A Legacy of Achievement",
    recognition: "Eight architectural accolades and awards",
    project: "A year of recognised architecture and interior design",
    image: "/images/awards/legacy-of-achievement-2023.webp",
    source:
      "https://prashantparmar.com/awards/a-legacy-of-achievement-8-architectural-accolades-awards-in-2023/",
  },
  {
    year: "2023",
    name: "Mera Makaan, Meri Shaan",
    recognition: "National Winner",
    project: "National design competition",
    image: "/images/awards/mera-makaan-meri-shaan-2023.webp",
    source:
      "https://prashantparmar.com/awards/mera-makaan-meri-shaan-competition-2023/",
  },
  {
    year: "2023",
    name: "Spaciux Design Awards",
    recognition: "Silver Award · Residential Architecture",
    project: "The Narrow House",
    image: "/images/awards/spaciux-silver-2023.webp",
    source: "https://prashantparmar.com/awards/11529-2/",
  },
  {
    year: "2023",
    name: "A’ Design Award & Competition",
    recognition: "Awarded for The Shaded House",
    project: "The Shaded House",
    image: "/images/awards/a-design-awards-2023.webp",
    source: "https://prashantparmar.com/awards/adesign-awards-2023/",
  },
  {
    year: "2023",
    name: "Architect’s WOW Awards",
    recognition: "Excellence in Architectural Designing of Cultural Complexes",
    project: "Cultural complexes",
    image: "/images/awards/architects-wow-2023.webp",
    source: "https://prashantparmar.com/awards/architects-wow-awards-2023/",
  },
  {
    year: "2023",
    name: "Realty+ Excellence Awards",
    recognition: "Recognition for The Narrow House",
    project: "The Narrow House",
    image: "/images/awards/realty-plus-2023.webp",
    source: "https://prashantparmar.com/awards/realty-plus-excellence-awards-2023/",
  },
  {
    year: "2023",
    name: "ET Realty Conclave Awards",
    recognition: "The Narrow House in Ahmedabad",
    project: "Residential architecture",
    image: "/images/awards/et-realty-conclave-2023.webp",
    source: "https://prashantparmar.com/awards/et-realty-conclave-awards-2023/",
  },
  {
    year: "2022",
    name: "Spaciux Design Awards",
    recognition: "Platinum Award · Residential Architecture",
    project: "Residential architecture",
    image: "/images/awards/spaciux-platinum-2022.webp",
    source: "https://prashantparmar.com/awards/11529/",
  },
] as const;

export const testimonials = [
  { name: "Rajkamal Bhandari", image: "/images/testimonials/rajkamal-bhandari.webp" },
  { name: "Sabarmati Bungalow", image: "/images/testimonials/sabarmati-bungalow.webp" },
  { name: "Vandanben", image: "/images/testimonials/vandanben.webp" },
  { name: "Bhavyabhai", image: "/images/testimonials/bhavyabhai.webp" },
  { name: "Zignuts", image: "/images/testimonials/zignuts.webp" },
  { name: "Nishant Soni", image: "/images/testimonials/nishant-soni.webp" },
  { name: "Salimbhai", image: "/images/testimonials/salimbhai.webp" },
  { name: "Ajaybhai", image: "/images/testimonials/ajaybhai.webp" },
  { name: "Viola", image: "/images/testimonials/viola.webp" },
  { name: "Nileshbhai", image: "/images/testimonials/nileshbhai.webp" },
] as const;
