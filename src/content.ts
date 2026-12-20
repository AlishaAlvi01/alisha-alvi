export type ProjectLinks = {
  github?: string;
  demo?: string;
};

export type ProjectGroup = "whatsapp" | "apps" | "ops";

export type Project = {
  id: string;
  title: string;
  oneLiner: string;
  problem: string;
  built: string;
  result: string;
  stack: string[];
  openSource: boolean;
  links: ProjectLinks;
  group: ProjectGroup;
};

export type Room = {
  id: string;
  name: string;
  role: string;
  period?: string;
  intro?: string;
  projects: Project[];
};

export type Experience = {
  id: string;
  name: string;
  role: string;
  period?: string;
  summary: string;
};

export type Service = {
  title: string;
  description: string;
};

export type Profile = {
  name: string;
  title: string;
  pitch: string;
  email: string;
  linkedin: string;
  github: string;
  cv: string;
};

export const profile: Profile = {
  name: "Alisha Alvi",
  title: "Operations & AI Automation Engineer",
  pitch:
    "I design operational systems and AI agents — WhatsApp bots, Airtable ERPs, and custom apps — that take manual work off busy teams.",
  email: "alishaalvi745@gmail.com",
  linkedin: "https://linkedin.com/in/alisha-alvie",
  github: "https://github.com/AlishaAlvi01",
  cv: "/Alisha-Alvi-CV.pdf",
};

export const services: Service[] = [
  {
    title: "WhatsApp AI agents",
    description:
      "Bots that answer questions, collect details and hand off to humans.",
  },
  {
    title: "Airtable systems and ERPs",
    description:
      "Order, task and inventory systems built around how teams already work.",
  },
  {
    title: "CRM and sales automation",
    description:
      "Pipelines, commissions and customer updates without the busywork.",
  },
  {
    title: "Custom web and Android apps",
    description: "Portals and field apps for sales, production and workers.",
  },
  {
    title: "Production scheduling and optimisation",
    description:
      "Assign hundreds of tasks by skill and availability, with rollback.",
  },
];

export const projectGroups: { id: ProjectGroup; label: string }[] = [
  { id: "whatsapp", label: "WhatsApp & AI agents" },
  { id: "apps", label: "Apps & portals" },
  { id: "ops", label: "Ops systems" },
];

const faisalSilkProjects: Project[] = [
  {
    id: "leo",
    title: "Leo, customer WhatsApp bot",
    oneLiner:
      "Answers catalogue questions, takes voice notes and collects custom-order details before handing off to sales.",
    problem:
      "Sales leads spent hours answering product and price questions and gathering custom-order details by hand.",
    built:
      "A WhatsApp bot that answers product and price questions from the catalogue, understands voice notes, collects event date, budget and reference pictures for custom orders, then hands the chat to a sales lead.",
    result:
      "Customers get instant answers; sales leads receive structured custom-order chats ready to close.",
    stack: ["Cloudflare Workers", "WhatsApp Cloud API", "Groq", "Whisper"],
    openSource: false,
    links: {},
    group: "whatsapp",
  },
  {
    id: "payment-ledger",
    title: "Payment ledger bot",
    oneLiner:
      "Staff forward a bank transfer screenshot; a vision model logs it to the right ledger after one-tap confirmation.",
    problem:
      "Staff manually read bank transfer screenshots and typed payments into the wrong ledger too often.",
    built:
      "A WhatsApp flow where staff forward a transfer screenshot; a vision model reads it, finds the right account and logs it to one of five ledgers after a one-tap confirmation.",
    result:
      "Payments land in the correct ledger with a single confirmation instead of manual entry.",
    stack: ["Cloudflare Workers", "Groq vision", "Airtable API"],
    openSource: false,
    links: {},
    group: "whatsapp",
  },
  {
    id: "sop-assistant",
    title: "SOP assistant",
    oneLiner:
      "Staff ask role-specific SOP questions on WhatsApp; new SOPs can be added by text or voice.",
    problem:
      "Staff could not quickly find the right procedure for their role among growing SOP documents.",
    built:
      "A WhatsApp assistant that answers from the SOP documents for each role. New SOPs can be added by text or voice note and are checked for contradictions.",
    result:
      "Faster answers from documented procedures, with an open-source codebase others can reuse.",
    stack: ["Cloudflare Workers", "KV", "Groq", "Google Docs API"],
    openSource: true,
    links: { github: "https://github.com/AlishaAlvi01" },
    group: "whatsapp",
  },
  {
    id: "customer-portal",
    title: "Customer Portal",
    oneLiner:
      "Customers sign in with an emailed code to see orders, invoices, payments and production updates.",
    problem:
      "The existing Glide portal no longer fit how customers needed to track orders and payments.",
    built:
      "A portal where customers sign in with an emailed code and see their orders, invoices, payments and production updates, and can leave feedback.",
    result: "Replaced the Glide portal with a custom self-service experience.",
    stack: ["Cloudflare Workers", "Airtable API"],
    openSource: false,
    links: {},
    group: "apps",
  },
  {
    id: "sales-app",
    title: "Sales App (CRM and POS)",
    oneLiner:
      "Android app for sales leads to manage customers, orders, invoices and payments with admin approval.",
    problem:
      "Sales leads needed a mobile way to manage customers and payments with admin oversight.",
    built:
      "An Android CRM and POS app for managing customers, orders, invoices and payments, with admin approval for each payment.",
    result:
      "Sales leads run the full order and payment flow on Android with controlled approvals.",
    stack: ["React", "Capacitor", "Airtable"],
    openSource: false,
    links: {},
    group: "apps",
  },
  {
    id: "tasks-app",
    title: "Tasks App",
    oneLiner:
      "Android app where order leads, workshop staff and outside providers see and update production tasks.",
    problem:
      "Order leads, workshop staff and outside service providers lacked a shared view of production tasks.",
    built:
      "An Android app where everyone sees and updates production tasks, unlocked with a fingerprint.",
    result:
      "Production tasks stay in sync across internal teams and outside providers.",
    stack: ["React", "Capacitor", "Airtable"],
    openSource: false,
    links: {},
    group: "apps",
  },
  {
    id: "karigar-app",
    title: "Karigar worker app",
    oneLiner:
      "Workers clock in and out, check wages and their ledger, and share receipts in English or Urdu.",
    problem:
      "Workers needed a simple way to track attendance, wages and receipts on their own phones.",
    built:
      "A worker app for clocking in and out, checking wages and the ledger, and sharing receipts, in English or Urdu.",
    result:
      "Workers manage attendance and wages from their phones without relying on paper or middlemen.",
    stack: ["React", "TypeScript", "Capacitor", "Cloudflare Workers"],
    openSource: false,
    links: {},
    group: "apps",
  },
  {
    id: "production-manager",
    title: "Production Manager app",
    oneLiner:
      "Gantt chart of all production with dependency arrows and drag to reschedule.",
    problem:
      "Production schedules spanning many dependent tasks were hard to see and adjust.",
    built:
      "A Gantt chart of all production with dependency arrows and drag-to-reschedule.",
    result: "A clear production timeline that can be adjusted visually in one place.",
    stack: ["React", "Vite", "Tailwind"],
    openSource: false,
    links: {},
    group: "apps",
  },
  {
    id: "scheduler",
    title: "Production scheduler",
    oneLiner:
      "Assigns 400+ open tasks to workshop staff by skill and availability, with snapshot and rollback.",
    problem:
      "Hundreds of open tasks had to be assigned by skill and availability without a safe way to undo mistakes.",
    built:
      "A scheduler that assigns 400+ open tasks by skill and availability, with snapshot and rollback, run from an Airtable button.",
    result:
      "Automated assignment of hundreds of tasks with a rollback path if a run goes wrong.",
    stack: ["Python", "Google OR-Tools CP-SAT", "GitHub Actions"],
    openSource: false,
    links: {},
    group: "ops",
  },
  {
    id: "oms",
    title: "Order management system",
    oneLiner:
      "About 100 active orders and 2,000+ tasks with AI-generated task chains and payment checks before dispatch.",
    problem:
      "Roughly 100 active orders and 2,000+ tasks needed structured production chains and dispatch controls.",
    built:
      "An order management system with AI-generated production task chains, payment checks before dispatch and role-based views.",
    result:
      "Orders move through production with clearer ownership and payment-gated dispatch.",
    stack: ["Airtable scripting and automations"],
    openSource: false,
    links: {},
    group: "ops",
  },
  {
    id: "crm-automations",
    title: "CRM and sales automations",
    oneLiner:
      "Custom CRM, commission tracker, WhatsApp production updates, booking flow and review collection.",
    problem:
      "CRM updates, commissions, customer messaging and reviews required heavy manual work.",
    built:
      "A custom CRM, a commission tracker, WhatsApp messages when production steps finish, a booking flow and review collection.",
    result:
      "About 95% less manual commission entry, plus automated customer updates and booking.",
    stack: ["Airtable", "Kommo API", "Make", "n8n"],
    openSource: false,
    links: {},
    group: "ops",
  },
];

export const featuredWork: Room = {
  id: "faisal-silk",
  name: "Faisal Silk",
  role: "Digital Operations & Systems Lead",
  period: "Aug 2024 to Present",
  intro:
    "A made-to-order bridal brand with a team of 20+ and 100+ orders a month. I built and run its internal systems.",
  projects: faisalSilkProjects,
};

export const otherExperience: Experience[] = [
  {
    id: "tabir",
    name: "Tabir Academy",
    role: "Social Media Manager",
    summary:
      "Built content strategy, coordinated across teams, and grew audience across platforms.",
  },
  {
    id: "illinois-tech",
    name: "Illinois Tech",
    role: "Social Media Intern",
    summary:
      "Grew a new account from 0 to 100+ followers and helped a five-person team on a brand revamp.",
  },
  {
    id: "freelance",
    name: "Freelance",
    role: "Website revamp",
    summary:
      "Redesigned and refreshed a client website for clearer messaging and a cleaner layout.",
  },
];

export function getProject(projectId: string): Project | undefined {
  return featuredWork.projects.find((project) => project.id === projectId);
}
