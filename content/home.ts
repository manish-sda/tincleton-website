import type { ImageKey } from "@/lib/images";
import { shopUrl } from "@/lib/site";
import type { Faq, Step } from "./types";

export const trustPoints = [
  { title: "15+ Years Strong", text: "Experience You Can Trust" },
  { title: "No Hidden Costs", text: "Clear, Honest Pricing" },
  { title: "100% Service Assurance", text: "Guaranteed Service Quality" },
  { title: "Advanced Equipment", text: "Built for Precision" },
];

export type ServiceCard = { title: string; href: string; image: ImageKey };

export const serviceCards: ServiceCard[] = [
  { title: "Plug-in Solar", href: shopUrl, image: "svcPlugIn" },
  { title: "Electrical Installations", href: "https://neraelectrics.co.uk", image: "svcElectrical" },
  { title: "Solar System Inspection & Investigation Service", href: "/services/solar-system-inspection-investigation-service/", image: "svcInspection" },
  { title: "Solar Installation", href: "/services/solar-installation/", image: "svcInstallation" },
  { title: "Solar System Repair", href: "/services/solar-system-repair/", image: "svcRepair" },
  { title: "Solar System Performance & Asset Management", href: "/services/solar-system-performance-asset-management/", image: "svcPerformance" },
  { title: "Solar System Maintenance", href: "/services/solar-system-maintenance/", image: "svcMaintenance" },
  { title: "Electric Vehicle Charging", href: "/services/electric-vehicle-charging/", image: "svcEv" },
  { title: "Battery Installation", href: "/services/battery-installation/", image: "svcBattery" },
];

/** Shown under "Explore other services" on each service page, most relevant first. */
const related: Record<string, string[]> = {
  "solar-installation": ["Plug-in Solar", "Battery Installation", "Solar System Maintenance"],
  "solar-system-repair": ["Solar System Inspection & Investigation Service", "Solar System Maintenance", "Solar System Performance & Asset Management"],
  "solar-system-maintenance": ["Solar System Performance & Asset Management", "Solar System Repair", "Solar System Inspection & Investigation Service"],
  "solar-system-inspection-investigation-service": ["Solar System Repair", "Solar System Maintenance", "Solar System Performance & Asset Management"],
  "solar-system-performance-asset-management": ["Solar System Maintenance", "Solar System Inspection & Investigation Service", "Battery Installation"],
  "battery-installation": ["Solar Installation", "Electric Vehicle Charging", "Plug-in Solar"],
  "electric-vehicle-charging": ["Solar Installation", "Battery Installation", "Electrical Installations"],
};

export function relatedServices(slug: string): ServiceCard[] {
  const picked = (related[slug] ?? []).flatMap((title) => serviceCards.find((c) => c.title === title) ?? []);
  return picked.length ? picked : serviceCards.filter((c) => c.href !== `/services/${slug}/`).slice(0, 3);
}

export const steps: Step[] = [
  { title: "Say Hello", text: "Got a requirement? We’re all ears and solutions." },
  { title: "Know the Cost", text: "No surprises, no hidden cost. Just a clear, upfront estimate." },
  { title: "Sit Back", text: "Our team handles the heavy lifting while you relax." },
  { title: "Enjoy the Result", text: "Smooth, clean, and exactly how it should be done right." },
];

export const reasons: Step[] = [
  { title: "Quality Workmanship", text: "Attention to detail that ensures long-lasting results." },
  { title: "Certified Experts", text: "Skilled professionals delivering precision and safety every time." },
  { title: "Customer-First Approach", text: "We listen, understand, and tailor solutions to your needs." },
  { title: "Satisfaction Guaranteed", text: "We don’t leave until the job is done right." },
];

export const faqs: Faq[] = [
  { question: "Is solar energy expensive to install?", answer: "The initial setup is an investment, but it pays off over time through reduced electricity bills. With savings and incentives, solar becomes highly cost-effective." },
  { question: "How long do solar panels last?", answer: "Most solar panels last 25–30 years or more, with consistent performance and minimal maintenance." },
  { question: "What maintenance do solar panels require?", answer: "Very little. Occasional cleaning and routine checks are enough to keep them running efficiently." },
  { question: "Will solar work during power cuts?", answer: "Standard systems shut off during outages for safety, but with battery backup, you can still have power when the grid goes down." },
  { question: "How much can I save with solar?", answer: "Savings vary based on usage, but most users see a significant reduction in electricity bills over time." },
];
