import type { ImageKey } from "./images";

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
  // These open each network's homepage, as on the old site. Replace with Tincleton's own profiles.
  social: [
    { name: "Instagram", icon: "instagram", href: "https://www.instagram.com/" },
    { name: "Yelp", icon: "yelp", href: "https://www.yelp.com/" },
    { name: "Facebook", icon: "facebook", href: "https://www.facebook.com/" },
  ],
} as const;

/** False until launch: hides the site from Google. */
export const isLive = process.env.NEXT_PUBLIC_SITE_LIVE === "true";

export type NavChild = { label: string; href: string; text?: string; image?: ImageKey };
/** The Shopify shop for plug-in solar. */
export const shopUrl = "https://pluginsolar.tincleton.co.uk/";

type NavLink = { label: string; href: string; mega?: boolean; children: NavChild[] };

export const nav: NavLink[] = [
  {
    label: "Services",
    href: "/services/",
    mega: true,
    children: [
      { label: "Plug-in Solar", href: shopUrl, text: "Buy online from our shop", image: "svcPlugIn" },
      { label: "Solar Installation", href: "/services/solar-installation/", text: "New systems for homes and businesses", image: "svcInstallation" },
      { label: "Solar System Repair", href: "/services/solar-system-repair/", text: "Fault finding, wiring and inverters", image: "svcRepair" },
      { label: "Solar System Maintenance", href: "/services/solar-system-maintenance/", text: "Cleaning, servicing and checks", image: "svcMaintenance" },
      { label: "Inspection & Investigation", href: "/services/solar-system-inspection-investigation-service/", text: "Find out why output has dropped", image: "svcInspection" },
      { label: "Performance & Asset Management", href: "/services/solar-system-performance-asset-management/", text: "Monitoring to protect your investment", image: "svcPerformance" },
      { label: "Battery Installation", href: "/services/battery-installation/", text: "Store spare solar energy for later", image: "svcBattery" },
      { label: "Electric Vehicle Charging", href: "/services/electric-vehicle-charging/", text: "Chargers for home and work", image: "svcEv" },
      { label: "Electrical Installations", href: "https://neraelectrics.co.uk", text: "With our partner, NERA Electrical", image: "svcElectrical" },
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
