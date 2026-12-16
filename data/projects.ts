import type { Project } from "@/types/portfolio";

// Contributions come from the "Portfolio Websites" doc. Projects intentionally have no `url`, so no live links are shown.

/** Screenshot paths under /public/images/projects, named `<slug>-desktop.webp` / `<slug>-mobile.webp`. */
const shots = (slug: string, { desktop = true, mobile = true } = {}) => ({
  desktop: desktop ? `/images/projects/${slug}-desktop.webp` : undefined,
  mobile: mobile ? `/images/projects/${slug}-mobile.webp` : undefined,
});

type Details = { url?: string; contribution?: string; technologies?: string[]; previews?: Project["previews"] | null };

/** `previews: null` means no screenshots yet, so the device frames show their placeholder. */
const website = (slug: string, name: string, { technologies = ["WordPress"], previews, ...rest }: Details = {}): Project => ({
  slug,
  name,
  description: "WordPress website.",
  category: "WordPress",
  technologies,
  previews: previews === null ? undefined : (previews ?? shots(slug)),
  quest: { title: "Build and Customize WordPress Websites" },
  ...rest,
});

const store = (slug: string, name: string, { technologies = ["WordPress", "WooCommerce"], previews, ...rest }: Details = {}): Project => ({
  slug,
  name,
  description: technologies.includes("WooCommerce") ? "WooCommerce website." : "E-commerce website.",
  category: technologies.includes("WooCommerce") ? "WooCommerce" : "E-commerce",
  technologies,
  previews: previews === null ? undefined : (previews ?? shots(slug)),
  quest: { title: "Develop Custom E-commerce Experiences" },
  ...rest,
});

export const projects: Project[] = [
  {
    slug: "synergy-hub",
    name: "Synergy Hub",
    description: "Business management platform for creative agencies.",
    category: "Web Application",
    technologies: ["Next.js", "NestJS", "PostgreSQL"],
    contribution:
      "Led the conversion of a client's prototype into a production platform built with Next.js, NestJS and PostgreSQL: client and lead management with enquiry tracking from the website contact form, projects and tasks, bookings with reminders, proposals with secure accept links, Stripe invoicing with recurring invoices, a page editor, and roles and permissions.",
    quest: { title: "Build a Business Management Platform" },
  },
  {
    slug: "bamo",
    name: "BAMO",
    description: "Zoho-based fan engagement platform that connects bands with their fans.",
    category: "Web Application",
    technologies: ["Zoho", "Zoho Catalyst", "Vue 3", "Vuetify"],
    contribution:
      "Worked with the client's developer on band dashboards, attendees and events, and built and launched the radio link and fan consent message features.",
    quest: { title: "Build a Fan Engagement Platform" },
  },

  // Websites
  website("coast-yamba", "Coast Yamba", {
    technologies: ["WordPress", "Elementor"],
    contribution: "Built the homepage in Elementor from a PSD design.",
  }),
  website("mission-seashore", "Mission Seashore", {
    technologies: ["WordPress", "Gutenberg"],
    contribution: "Maintenance, troubleshooting and site speed optimizations.",
  }),
  website("seashore-academy", "Seashore Academy", {
    technologies: ["WordPress", "Elementor"],
    contribution: "Maintenance, troubleshooting and site speed optimizations.",
  }),
  website("blonde-ambition", "Blonde Ambition", {
    contribution: "Managed full-stack server maintenance and optimized large-scale file asset handling.",
  }),
  website("central-foundations", "Central Foundations", {
    contribution: "Maintenance, troubleshooting and site speed optimizations.",
  }),
  website("chfa", "Community Housing Funding Agency", {
    contribution: "Resolved critical site bugs and performed ongoing content optimizations.",
  }),
  website("creative-kitchens", "Creative Kitchens & Interiors", {
    contribution: "Optimized site performance and security through systematic plugin management.",
  }),
  website("friends-of-seashore", "Friends of Seashore", {
    technologies: ["WordPress", "Elementor"],
    contribution: "Maintenance, troubleshooting and site speed optimizations.",
  }),
  website("gemscott", "Gemscott", {
    contribution: "Programmed a custom map integration to show real estate property locations.",
  }),
  website("half-moon-bay-marina", "Half Moon Bay Marina", {
    contribution: "Handled technical updates and kept the site running without interruption for the marina's management.",
  }),
  website("linkup-plumbing", "Linkup Plumbing", {
    contribution: "Built the lead-generation website.",
  }),
  website("otahuhu-business-association", "Ōtāhuhu Business Association", {
    technologies: ["WordPress", "GeoDirectory", "ACF"],
    contribution: "Set up GeoDirectory for location-based listings with ACF to show custom fields on every listing, and wrote custom code to match the templates and UI to the client's requirements.",
  }),
  website("vines-estate", "Vines Estate", {
    contribution: "Built a custom floor plan slideshow and maintained core site functionality.",
  }),
  website("margay", "Margay", {
    technologies: ["WordPress", "Divi", "ACF", "Guesty"],
    previews: null,
    contribution: "Created inbound and outbound webhooks for real-time Guesty synchronization, and customized product pages with ACF and Divi for advanced filtering and accommodation displays.",
  }),
  website("enaybl", "Enaybl", {
    technologies: ["WordPress", "Elementor", "Gravity Forms"],
    previews: null,
    contribution: "Built a custom deposit bond calculator with Gravity Forms that sends the right documents and instructions to each customer.",
  }),
  website("funfitkidz", "Funfitkidz", {
    technologies: ["WordPress", "Elementor"],
    previews: null,
    contribution: "Built a custom enrollment form for parents and a custom checkout based on the chosen class schedules.",
  }),
  website("the-building-agency-nz", "The Building Agency NZ", { previews: null }),
  website("the-building-agency-au", "The Building Agency AU", { previews: null }),
  website("hyperlink", "Hyperlink A&L Enterprises", {
    technologies: ["WordPress", "WooCommerce"],
    contribution: "Built a custom WordPress theme and WooCommerce catalog for internet plans and computer retail with enquiry-based ordering, a proof-of-payment form that reads payment details from uploaded receipts, checks for duplicates and emails the billing team, and an admin handover guide for the client's team.",
  }),

  // WooCommerce
  store("a1-containers", "A1 Containers", {
    contribution: "Migrated and redesigned the storefront, including full content loading and infrastructure fixes.",
  }),
  store("award-plastics", "Award Plastics & Displays", {
    contribution: "Wrote Google Sheets functions to turn legacy CSV data into WooCommerce imports, migrated 1,000+ products with their attributes and variations, and built a custom made-to-order pricing calculator (colour, dimensions and file uploads).",
  }),
  store("first-aid-northland", "First Aid Northland", {
    contribution: "Led the website redesign and data migration from a legacy platform, and developed a booking system with participant forms linked to WooCommerce cart and order data.",
  }),
  store("auckland-pea-straw", "Auckland Pea Straw", {
    technologies: ["WordPress", "WooCommerce", "Divi"],
    previews: shots("auckland-pea-straw", { desktop: false }),
    contribution: "Engineered custom checkout upsells to raise average order value, revamped the whole storefront from Divi 4 to Divi 5, and designed custom invoice, packing slip and transactional email layouts.",
  }),
  store("jess-coate-fitness", "Jess Coate Fitness", {
    contribution: "Handled the technical migration and ongoing maintenance of a high-traffic fitness site, and designed email templates that change based on the products purchased.",
  }),
  store("pools-and-spas", "Pools & Spas", {
    contribution: "Built the e-commerce and enquiry website.",
  }),
  store("roar-pet-nz", "ROAR Pet NZ", {
    contribution: "Redesigned the site with a custom theme for a subscription-based model, and migrated products, historical orders and active subscriptions.",
  }),
  store("sassy-sadie", "Sassy Sadie", {
    contribution: "Provided ongoing maintenance, troubleshooting and site speed optimizations.",
  }),
  store("sovereignty-and-soul", "Sovereignty & Soul", {
    contribution: "Provided ongoing technical support focused on plugin security and performance.",
  }),
  store("auckland-copiers", "Auckland Copiers & Solutions", {
    contribution: "Kept the platform stable through regular core updates and proactive maintenance, and migrated the website from Cloudways to Crazy Domains hosting.",
  }),
  store("nz-saver", "NZ Saver", {
    previews: null,
    contribution: "Developed a custom insurance calculator to improve lead generation and user engagement.",
  }),
  store("ruku-blades", "Ruku Blades", {
    previews: null,
    contribution: "Performed the technical setup and initial site infrastructure development.",
  }),
  store("gbc-south", "GBC South", {
    previews: null,
    contribution: "Migrated a high-end brand from Webflow to a custom WooCommerce build.",
  }),
  store("ocean-hunter-trade", "Ocean Hunter Trade", {
    previews: null,
    contribution: "Set up a B2B wholesale platform and migrated all data from Zest to WooCommerce.",
  }),
  store("ocean-hunter", "Ocean Hunter", {
    previews: null,
    contribution: "Architected a custom mega menu and complex composite product packaging.",
  }),

  // E-commerce (Shopify and BigCommerce)
  store("contain-boutique", "Contain Boutique", {
    technologies: ["BigCommerce"],
    contribution: "Built a custom BigCommerce storefront and carried out the content migrations.",
  }),
  store("west-coast-surf-and-street", "West Coast Surf and Street", {
    technologies: ["BigCommerce"],
    contribution: "Migrated the store from WooCommerce to BigCommerce, and developed a custom responsive image slider widget for every device size.",
  }),
  store("bliss-gifts-and-baskets", "Bliss Gifts & Baskets", {
    technologies: ["Shopify"],
    contribution: "Modernizing the storefront through a phased redesign of the homepage, product and collection pages, and developed responsive HTML email marketing templates for customer retention.",
  }),
  store("englefield", "Englefield", {
    technologies: ["BigCommerce"],
    previews: null,
    contribution: "Delivered technical customizations and high-volume content updates.",
  }),
  store("kohler-nz", "Kohler NZ", {
    technologies: ["BigCommerce"],
    previews: null,
    contribution: "Website customizations and content edits.",
  }),
];
