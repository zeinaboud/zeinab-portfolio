// To add a project, copy one entry and put its image in public/images/projects.
// `repo` and `live` are optional. Images fill the frame by default; set
// `background` to show the whole image on that colour instead.
export const projects = [
  {
    title: "Azora Property",
    category: "Real estate platform",
    description:
      "Website of a Dubai real estate company, rebuilt from WordPress. Visitors search projects across the UAE by location, type and budget, and the team manages the content from an admin dashboard.",
    tech: ["Next.js", "React", "NestJS", "PostgreSQL"],
    image: "/images/projects/azora-property.webp",
    live: "https://azora.property/",
  },
  {
    title: "DXB-VIP",
    category: "Corporate website",
    description:
      "Website of a Dubai business setup company, rebuilt from WordPress. It has service pages, a setup cost calculator, news and consultation requests, in English, French and Russian.",
    tech: ["Next.js", "React", "Payload CMS"],
    image: "/images/projects/dxb-vip.webp",
    live: "https://dxb-vip.com/",
  },
  {
    title: "UAE Hotel Booking",
    category: "Booking platform",
    description:
      "Guests search UAE hotels by location and dates, compare rooms, book a stay and pay online. It includes an AI booking assistant and an interactive 3D landing scene.",
    tech: ["Next.js", "TypeScript", "Prisma", "Stripe", "Three.js"],
    image: "/images/projects/hotel-booking.webp",
    live: "https://hotel-booking-nextjs16.vercel.app/",
    repo: "https://github.com/zeinaboud/hotel_booking_nextjs16",
  },
  {
    title: "Perfume Store",
    category: "Online store",
    description:
      "A perfume shop where customers search products, browse by category, save favourites and fill a cart.",
    tech: ["Vue", "Pinia", "Tailwind CSS"],
    image: "/images/projects/perfume-store.webp",
    background: "#FFEFDB",
    live: "https://zeinaboud.github.io/perfumes-store/#/",
    repo: "https://github.com/zeinaboud/perfumes-store",
  },
  {
    title: "YC Directory",
    category: "Startup directory",
    description:
      "Entrepreneurs publish their startup pitches, and visitors search, browse and read them by category.",
    tech: ["Next.js", "TypeScript", "Sanity", "NextAuth"],
    image: "/images/projects/yc-directory.webp",
    background: "#FFE7EB",
    live: "https://yz-directory.vercel.app/",
    repo: "https://github.com/zeinaboud/YZ_Directory",
  },
  {
    title: "This Portfolio",
    category: "Personal website",
    description:
      "The site you are on now. It has an animated WebGL background, interactive 3D skill icons, scroll animations and a working contact form, and it adapts to phones, tablets and desktops.",
    tech: ["React", "Three.js", "GSAP", "Tailwind CSS"],
    image: "/images/projects/portfolio.webp",
    repo: "https://github.com/zeinaboud/zeinab-portfolio",
  },
];
