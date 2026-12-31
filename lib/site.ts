/** Business facts used across the site. Change them here only. */
export const site = {
  name: "Tincleton Solar",
  legalName: "Tincleton Solar Systems Ltd",
  url: "https://tincleton.co.uk",
  email: "info@tincleton.co.uk",
  phone: { display: "+44 (0)1305 848709", href: "tel:+441305848709", e164: "+441305848709" },
  address: {
    street: "The Granary, Ilsington Farm",
    locality: "Tincleton",
    region: "Dorset",
    postcode: "DT2 8QW",
    country: "GB",
  },
} as const;

/** False until launch: hides the site from Google and allows sample content. */
export const isLive = process.env.NEXT_PUBLIC_SITE_LIVE === "true";

type NavLink = { label: string; href: string; children?: NavLink[] };

export const nav: NavLink[] = [
  {
    label: "Services",
    href: "/services/",
    children: [
      { label: "Solar Installation", href: "/services/solar-installation/" },
      { label: "Solar System Inspection & Investigation Service", href: "/services/solar-system-inspection-investigation-service/" },
      { label: "Solar System Maintenance", href: "/services/solar-system-maintenance/" },
      { label: "Solar System Performance & Asset Management", href: "/services/solar-system-performance-asset-management/" },
      { label: "Solar System Repair", href: "/services/solar-system-repair/" },
      { label: "Electrical Installations", href: "https://neraelectrics.co.uk" },
      { label: "Battery Installation", href: "/services/battery-installation/" },
      { label: "Electric Vehicle Charging", href: "/services/electric-vehicle-charging/" },
    ],
  },
  {
    label: "About Tincleton Solar",
    href: "/about/",
    children: [
      { label: "FAQ", href: "/faq/" },
      { label: "Blog", href: "/blog/" },
    ],
  },
  { label: "Contact", href: "/contact/", children: [{ label: "Request a Quote", href: "/book-online/" }] },
];

/** Pages that exist on WordPress but are not rebuilt yet. Delete a line when its page is built. */
export const pendingPages: Record<string, string> = {
  services: "Services",
  "services/solar-system-inspection-investigation-service": "Solar System Inspection & Investigation Service",
  "services/solar-system-maintenance": "Solar System Maintenance",
  "services/solar-system-performance-asset-management": "Solar System Performance & Asset Management",
  "services/solar-system-repair": "Solar System Repair",
  "services/battery-installation": "Battery Installation",
  "services/electric-vehicle-charging": "Electric Vehicle Charging",
  about: "About Tincleton Solar",
  "about/terms-conditions": "Terms & Conditions",
  "about/privacy-policy": "Privacy Policy",
  testimonials: "Testimonials",
  faq: "FAQ",
  blog: "Blog",
  contact: "Contact",
  "book-online": "Book Online",
};
