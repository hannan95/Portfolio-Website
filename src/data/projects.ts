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
    slug: "food-app",
    title: "FoodApp",
    category: "Web app",
    year: "2026",
    description:
      "A React recipe finder that pulls from a food API. Search for a dish, then read the ingredients, time, servings and step-by-step method.",
    image: "/images/projects/food-app.png",
    imageAlt:
      "FoodApp recipe page with a search field and a recipe card for a roasted pepper, spinach and feta pizza.",
    liveUrl: "https://hannan95.github.io/Food-App-react/",
    repoUrl: "https://github.com/hannan95/Food-App-react",
    tech: ["React", "JavaScript", "REST API", "CSS"],
    featured: false,
  },
];
