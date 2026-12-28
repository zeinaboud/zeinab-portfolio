const navLinks = [
  {
    name: "Work",
    link: "#work",
  },
  {
    name: "About",
    link: "#about",
  },
  {
    name: "Experience",
    link: "#experience",
  },
  {
    name: "Skills",
    link: "#skills",
  },
];

// Listed twice so that the hero slider loops without a jump
const words = [
  { text: "Online Stores", imgPath: "/images/word-store.svg" },
  { text: "Booking Apps", imgPath: "/images/word-booking.svg" },
  { text: "Dashboards", imgPath: "/images/word-dashboard.svg" },
  { text: "SaaS Platforms", imgPath: "/images/word-saas.svg" },
  { text: "Online Stores", imgPath: "/images/word-store.svg" },
  { text: "Booking Apps", imgPath: "/images/word-booking.svg" },
  { text: "Dashboards", imgPath: "/images/word-dashboard.svg" },
  { text: "SaaS Platforms", imgPath: "/images/word-saas.svg" },
];

const about = {
  statement:
    "I’m a full stack developer working in JavaScript and TypeScript. I build interfaces with React, Next.js and Vue, and the APIs behind them with Node.js and NestJS. I work closely with clients to create efficient, scalable, and user-friendly solutions that solve real-world problems. Let’s work together to bring your ideas to life!",
  cards: [
    { icon: "frontend", title: "Frontend", tech: "React, Next.js, Vue" },
    { icon: "backend", title: "Backend", tech: "Node.js, NestJS" },
    { icon: "database", title: "Databases", tech: "PostgreSQL, Prisma" },
    { icon: "payments", title: "Payments", tech: "Stripe checkout" },
  ],
};

const techStackIcons = [
  {
    name: "React",
    modelPath: "/models/react_logo-transformed.glb",
    imgPath: "/images/tech/react.webp",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Next.js",
    modelPath: "/models/nextjs.glb",
    imgPath: "/images/tech/nextjs.webp",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "TypeScript",
    modelPath: "/models/typescript.glb",
    imgPath: "/images/tech/typescript.webp",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Tailwind CSS",
    modelPath: "/models/tailwindcss.glb",
    imgPath: "/images/tech/tailwindcss.webp",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Node.js",
    modelPath: "/models/node-transformed.glb",
    imgPath: "/images/tech/node.webp",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "NestJS",
    modelPath: "/models/nestjs.glb",
    imgPath: "/images/tech/nestjs.webp",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "PostgreSQL",
    modelPath: "/models/postgresql.glb",
    imgPath: "/images/tech/postgresql.webp",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Prisma",
    modelPath: "/models/prisma.glb",
    imgPath: "/images/tech/prisma.webp",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Three.js",
    modelPath: "/models/three.js-transformed.glb",
    imgPath: "/images/tech/three.webp",
    scale: 0.05,
    rotation: [0, 0, 0],
  },
  {
    name: "Git",
    modelPath: "/models/git-svg-transformed.glb",
    imgPath: "/images/tech/git.webp",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
];

const expCards = [
  {
    company: "Azora Property",
    initial: "A",
    title: "Full Stack Developer (Contract)",
    location: "Dubai, UAE (Onsite)",
    start: "Jul 2026",
    end: "Oct 2026",
    highlights: [
      "Rebuilt the company’s WordPress websites with Next.js, React, NestJS and PostgreSQL, and Payload CMS for the DXB-VIP website.",
      "Delivered admin dashboards that let the business team manage website content and data.",
      "Designed and developed a hotel booking system end to end: frontend, backend APIs and database.",
    ],
  },
  {
    company: "Kuwaitnet",
    initial: "K",
    title: "Full Stack Web Engineer",
    location: "Remote",
    start: "Oct 2024",
    end: "Jun 2026",
    highlights: [
      "Built enterprise web applications with React, Next.js and TypeScript, improving development efficiency by 25% with a modular component architecture.",
      "Cut API response times by 15% by optimizing REST APIs and PostgreSQL/Prisma queries.",
      "Integrated Stripe payments end to end and built secure login and permissions (JWT, RBAC).",
      "Developed an AI-powered chatbot, and streamlined CI/CD pipelines to ship features 20% faster.",
    ],
  },
  {
    company: "Lifesmile",
    initial: "L",
    title: "Full Stack Developer",
    location: "Dubai, UAE (Remote)",
    start: "Jan 2023",
    end: "Sep 2024",
    highlights: [
      "Developed core features of a production e-commerce platform using React, Next.js, TypeScript and Node.js.",
      "Built reusable UI components across product, cart and checkout pages, and improved page load times.",
      "Refactored REST API endpoints, reducing integration bugs.",
    ],
  },
  {
    company: "Yehia Najib Establishment",
    initial: "Y",
    title: "Front End Developer",
    location: "Syria",
    start: "Nov 2021",
    end: "Dec 2022",
    highlights: [
      "Developed responsive web interfaces using Vue.js, JavaScript, HTML5 and CSS3.",
      "Improved existing UI components for better performance and easier maintenance.",
    ],
  },
];

const socialImgs = [
  {
    name: "GitHub",
    imgPath: "/images/github.webp",
    invert: true, // the icon is black, the footer is dark
    link: "https://github.com/zeinaboud",
  },
  {
    name: "LinkedIn",
    imgPath: "/images/linkedin.png",
    link: "https://www.linkedin.com/in/zeinab-oudaimah-0a37263b3",
  },
];

export {
  words,
  about,
  expCards,
  socialImgs,
  techStackIcons,
  navLinks,
};
