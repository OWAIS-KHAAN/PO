export type Project = {
  number: string;
  name: string;
  category: string;
  stack: string[];
  description: string;
  color: string;
};

export const projects: Project[] = [
  {
    number: "01",
    name: "Business CRM System",
    category: "Web platform",
    stack: ["React", "Python FastAPI", "PostgreSQL"],
    description: "A CRM for customer records, sales pipeline tracking, follow-up reminders, and invoicing, with role-based dashboards and daily and monthly reports.",
    color: "mint",
  },
  {
    number: "02",
    name: "School ERP & Management System",
    category: "Education platform",
    stack: ["Flutter", "React", "Firebase"],
    description: "An ERP for admissions, fees, attendance, timetables, exams, and report cards, with admin, teacher, and parent modules plus SMS and WhatsApp notifications.",
    color: "blue",
  },
  {
    number: "03",
    name: "Food Delivery Application",
    category: "Mobile application",
    stack: ["Flutter", "REST APIs"],
    description: "Customer and rider apps with live order tracking, online payments, promo codes, and a restaurant administration panel.",
    color: "orange",
  },
  {
    number: "04",
    name: "Business Automation Bots",
    category: "Automation",
    stack: ["Python", "Telegram API", "WhatsApp API"],
    description: "Automated daily sales, stock, and order updates for business owners, replacing manual reporting.",
    color: "violet",
  },
];
