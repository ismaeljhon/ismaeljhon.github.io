import type { Experience } from "@/types/portfolio";

// From the "FullStack Developer - Ismael Jhon Jalbuna Jr" resume (Dec 2026).
export const experience: Experience[] = [
  {
    id: "freelance",
    role: "Full-Stack Developer",
    company: "Freelance",
    period: "Sep 2026 — Present",
    summary:
      "Leading the conversion of a client's prototype into a production-ready business management platform for small creative agencies, and maintaining client e-commerce platforms.",
    highlights: [
      "Chose the stack and AI tooling, and architected a Next.js frontend and NestJS API on PostgreSQL, hosted on Cloudways Velocity.",
      "Built client and lead management, project and task management, proposals with secure client acceptance links, and invoicing with Stripe card payments.",
      "Created a booking system with staff availability, an appointment calendar, confirmation emails and automated reminders.",
      "Maintain, optimize and extend client WordPress, WooCommerce, Shopify and BigCommerce platforms.",
    ],
    needsConfirmation: false,
  },
  {
    id: "digitalhalos",
    role: "Senior Web Developer",
    company: "DigitalHalos Limited",
    period: "May 2025 — Aug 2026",
    summary:
      "Developed and maintained custom websites and e-commerce solutions on WordPress, WooCommerce, Shopify and BigCommerce, from planning through deployment.",
    highlights: [
      "Built custom WordPress themes, plugins and scripts for client-specific functionality.",
      "Integrated the Guesty property management system with WordPress booking platforms using REST APIs and webhooks.",
      "Led complex migrations, platform upgrades and e-commerce implementations while preserving data integrity.",
      "Built custom applications with JavaScript, Vue.js and TypeScript where a CMS wasn't enough.",
    ],
    needsConfirmation: false,
  },
  {
    id: "inriver",
    role: "Software Developer (Frontend)",
    company: "Inriver Philippines",
    period: "Feb 2021 — May 2025",
    summary: "Frontend development on a product information management (PIM) platform used by enterprise customers.",
    highlights: [
      "Built an internal monitoring tool with Vue 3, Vite and TypeScript to track triggered ETL requests.",
      "Co-developed a CMS administration tool used by hundreds of users to manage product information daily.",
      "Embedded a Vue application into the existing C#-based PIM system and modernized legacy JavaScript libraries.",
      "Built an interactive taxonomy viewer for visualizing product information relationships.",
    ],
    needsConfirmation: false,
  },
  {
    id: "bickert",
    role: "Systems/IT Specialist",
    company: "Bickert Management Inc.",
    period: "Jun 2019 — Feb 2021",
    summary: "Handled both software development and IT infrastructure for internal teams.",
    highlights: [
      "Built and maintained a Vue.js and Electron desktop app for project time tracking, integrated with Zoho Projects.",
      "Automated internal business workflows with Zoho applications.",
      "Maintained and improved the company website on Zoho Sites.",
    ],
    needsConfirmation: false,
  },
  {
    id: "dash10",
    role: "Web Developer",
    company: "Dash10 Managed Services Inc.",
    period: "May 2017 — Jun 2019",
    summary: "Developed and maintained lead-generation and e-commerce websites for clients across many industries.",
    highlights: [
      "Built custom WordPress themes and plugins for client requirements.",
      "Maintained and extended sites on WordPress, WooCommerce, Shopify and the company's Zest CMS.",
      "Worked with international teams to estimate and plan projects.",
    ],
    needsConfirmation: false,
  },
  {
    id: "nextbpo",
    role: "Front-end Developer",
    company: "Next BPO Solutions",
    period: "Dec 2015 — May 2017",
    summary: "Turned UI/UX designs and mockups into responsive, production-ready lead-generation and e-commerce websites.",
    highlights: [
      "Created custom WordPress scripts and integrations for third-party software.",
      "Provided ongoing maintenance, bug fixes and performance improvements.",
    ],
    needsConfirmation: false,
  },
  {
    id: "21pos",
    role: "PHP Developer",
    company: "21POS Inc.",
    period: "Apr 2015 — Dec 2015",
    summary: "Developed and launched the company's e-commerce website on PrestaShop.",
    highlights: [
      "Converted Photoshop designs into responsive HTML/CSS websites.",
      "Supported senior developers on high-priority projects and launch deadlines.",
    ],
    needsConfirmation: false,
  },
  {
    id: "hp-outsourcing",
    role: "Junior Web Developer",
    company: "HP Outsourcing Inc.",
    period: "Jul 2013 — Mar 2015",
    summary: "Started my career building PHP/MySQL and WordPress websites.",
    highlights: [
      "Translated UI designs into functional pages with HTML, JavaScript, AJAX and JSON.",
      "Maintained existing websites with bug fixes and new features.",
    ],
    needsConfirmation: false,
  },
];
