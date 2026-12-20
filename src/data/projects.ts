export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  description: string;
  image: string;
  imageAlt: string;
  liveUrl: string;
  repoUrl: string;
  tech: string[];
  featured: boolean;
};

/**
 * All portfolio project content lives here.
 * Add, remove or reorder projects in this array to update the Work section.
 */
export const projects: Project[] = [
  {
    slug: "kizuna",
    title: "Kizuna",
    category: "E-commerce · Client work",
    year: "2026",
    description:
      "A launch site for a new charm-bracelet brand. Soft editorial design, a waitlist that collects real leads and a build-your-own-bracelet flow.",
    image: "/images/projects/kizuna.png",
    imageAlt:
      "Kizuna homepage with the headline “Keep the connection.” on a soft pink background, above a waitlist form.",
    liveUrl: "https://kizuna-phi.vercel.app",
    repoUrl: "https://github.com/hannan95/Kizuna",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Drizzle", "Resend"],
    featured: true,
  },
  {
    slug: "stride",
    title: "Stride",
    category: "E-commerce",
    year: "2026",
    description:
      "A complete online storefront for a small-run sneaker label. Eight silhouettes, ten sizes each, customer accounts, a cart and Stripe checkout.",
    image: "/images/projects/stride.png",
    imageAlt:
      "Stride homepage with a dark hero, the headline “Built for the miles you haven't run yet.” and a running shoe on a concrete block.",
    liveUrl: "https://stride-six-roan.vercel.app",
    repoUrl: "https://github.com/hannan95/Stride",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe", "Drizzle", "Better Auth"],
    featured: true,
  },
  {
    slug: "run-for-education",
    title: "Run for Education",
    category: "Campaign · Non-profit",
    year: "2026",
    description:
      "A campaign website for a nationwide charity run in Pakistan. Runners can choose a race pack, register, donate to TCF and get answers before race day.",
    image: "/images/projects/run-for-education.png",
    imageAlt:
      "Run for Education homepage with a dark hero, bold white headline and bright green Register Now button.",
    liveUrl: "https://run-for-education-website.vercel.app",
    repoUrl: "https://github.com/hannan95/run-for-education-website",
    tech: ["React", "Vite", "Prisma", "JavaScript"],
    featured: false,
  },
  {
    slug: "weather-dashboard",
    title: "Weather Dashboard",
    category: "Web app",
    year: "2026",
    description:
      "A bold, responsive weather app with city search, current location, hourly and weekly forecasts, plus a clear day-to-night visual mood.",
    image: "/images/projects/weather.png",
    imageAlt:
      "Weather dashboard on a bright cyan background showing London at 12°, a search bar and an hourly forecast strip.",
    liveUrl: "https://dynamic-weather-dashboard-gamma.vercel.app",
    repoUrl: "https://github.com/hannan95/dynamic-weather-dashboard",
    tech: ["JavaScript", "HTML", "CSS", "WeatherAPI"],
    featured: false,
  },
  {
    slug: "barbershop",
    title: "Cherry & Lavender",
    category: "Barbershop · Frontend",
    year: "2026",
    description:
      "A neighbourhood barbershop site: services and prices, barber profiles, a gallery, opening hours that show if the shop is open now, and a booking section.",
    image: "/images/projects/barbershop.png",
    imageAlt:
      "Cherry & Lavender barbershop homepage with the headline “Sharp cuts, soft edges.” beside a photo of a barber chair in a lavender-toned shop.",
    liveUrl: "https://barber-shop-hannan95.vercel.app",
    repoUrl: "https://github.com/hannan95/BarberShop",
    tech: ["HTML", "CSS", "JavaScript", "Vite"],
    featured: false,
  },
  {
    slug: "hiking-website",
    title: "Hiking Website",
    category: "Landing page · Early work",
    year: "2024",
    description:
      "A hiking guide landing page with scroll-driven animations. I built it in 2024 while learning web development from scratch, with no help from AI.",
    image: "/images/projects/hiking-website.png",
    imageAlt:
      "Hiking website hero with the MNTN logo and a hiker on a green mountain ridge under grey clouds.",
    liveUrl: "https://hikingwebsitefrontend.vercel.app",
    repoUrl: "https://github.com/hannan95/Hiking_Website_frontend",
    tech: ["HTML", "CSS", "JavaScript", "GSAP"],
    featured: false,
  },
];
