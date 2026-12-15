export type AccentColor =
  | "teal"
  | "mint"
  | "coral"
  | "saffron"
  | "sky"
  | "walnut";

export type ProjectLinks = {
  github?: string;
  demo?: string;
};

export type Screenshot = {
  src: string;
  alt: string;
};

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
  screenshots: Screenshot[];
};

export type Room = {
  id: string;
  name: string;
  role: string;
  period?: string;
  accent: AccentColor;
  intro?: string;
  projects: Project[];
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
  title: "AI Automation Engineer",
  pitch:
    "I build WhatsApp bots, AI agents and custom apps that take manual work off busy teams.",
  email: "alishaalvi745@gmail.com",
  linkedin: "https://linkedin.com/in/alisha-alvie",
  github: "https://github.com/AlishaAlvi01",
  cv: "/Alisha-Alvi-CV.pdf",
};

export const services: Service[] = [
  {
    title: "WhatsApp AI agents",
    description: "Bots that answer questions, collect details and hand off to humans.",
  },
  {
    title: "Airtable systems and ERPs",
    description: "Order, task and inventory systems built around how teams already work.",
  },
  {
    title: "CRM and sales automation",
    description: "Pipelines, commissions and customer updates without the busywork.",
  },
  {
    title: "Custom web and Android apps",
    description: "Portals and field apps for sales, production and workers.",
  },
  {
    title: "Production scheduling and optimisation",
    description: "Assign hundreds of tasks by skill and availability, with rollback.",
  },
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
    screenshots: [
      { src: "/projects/leo/1.webp", alt: "Leo WhatsApp bot conversation" },
    ],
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
    screenshots: [
      {
        src: "/projects/payment-ledger/1.webp",
        alt: "Payment ledger bot confirmation flow",
      },
    ],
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
    screenshots: [
      { src: "/projects/sop-assistant/1.webp", alt: "SOP assistant WhatsApp answers" },
    ],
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
    screenshots: [
      { src: "/projects/customer-portal/1.webp", alt: "Customer portal order view" },
    ],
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
    screenshots: [
      { src: "/projects/sales-app/1.webp", alt: "Sales app customer and order screens" },
    ],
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
    screenshots: [
      { src: "/projects/tasks-app/1.webp", alt: "Tasks app production task list" },
    ],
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
    screenshots: [
      { src: "/projects/karigar-app/1.webp", alt: "Karigar worker app attendance screen" },
    ],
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
    screenshots: [
      {
        src: "/projects/production-manager/1.webp",
        alt: "Production Manager Gantt chart",
      },
    ],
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
    screenshots: [
      { src: "/projects/scheduler/1.webp", alt: "Production scheduler assignment output" },
    ],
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
    screenshots: [
      { src: "/projects/oms/1.webp", alt: "Order management system dashboard" },
    ],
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
    screenshots: [
      {
        src: "/projects/crm-automations/1.webp",
        alt: "CRM and sales automation overview",
      },
    ],
  },
];

function todoProject(roomId: string): Project {
  return {
    id: "todo",
    title: "TODO",
    oneLiner: "Project details coming soon.",
    problem: "TODO",
    built: "TODO",
    result: "TODO",
    stack: ["TODO"],
    openSource: false,
    links: {},
    screenshots: [
      { src: `/projects/${roomId}/1.webp`, alt: `${roomId} project screenshot placeholder` },
    ],
  };
}

export const rooms: Room[] = [
  {
    id: "faisal-silk",
    name: "Faisal Silk",
    role: "Digital Operations & Systems Lead",
    period: "Aug 2024 to Present",
    accent: "teal",
    intro:
      "A made-to-order bridal brand with a team of 20+ and 100+ orders a month. I built and run its internal systems.",
    projects: faisalSilkProjects,
  },
  {
    id: "tabir",
    name: "Tabir Academy",
    role: "Social Media Manager",
    accent: "saffron",
    projects: [todoProject("tabir")],
  },
  {
    id: "accelerate",
    name: "Accelerate",
    role: "Intern",
    accent: "sky",
    projects: [todoProject("accelerate")],
  },
  {
    id: "freelance",
    name: "Freelance website revamp",
    role: "Freelance",
    accent: "coral",
    projects: [todoProject("freelance")],
  },
];

export function getRoom(roomId: string): Room | undefined {
  return rooms.find((room) => room.id === roomId);
}

export function getProject(
  roomId: string,
  projectId: string,
): Project | undefined {
  return getRoom(roomId)?.projects.find((project) => project.id === projectId);
}
