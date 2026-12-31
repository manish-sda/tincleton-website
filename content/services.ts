import type { Service } from "./types";

/** Built-in copy, taken from the WordPress site. A Sanity document with the same slug overrides it. */
export const services: Service[] = [
  {
    slug: "solar-installation",
    title: "Solar Installation",
    seoTitle: "Solar Installation Dorset | From £3,999 | Tincleton Solar",
    seoDescription:
      "Professional solar installation in Dorset for homes and businesses. Starter package from £3,999 incl. 2kW system, monitoring & warranty. Request a quote.",
    eyebrow: "Areas We Service",
    lead: "A solar system should be built to last and supported to perform.",
    intro:
      "At Tincleton, we combine precision installation with ongoing care, ensuring every system operates with efficiency, stability, and long-term reliability. It's a complete approach designed to protect your investment, maximise performance, and keep your solar system supported throughout its life.",
    benefits: [
      { title: "Long-term savings", text: "Reduce energy costs consistently over the years with reliable solar performance." },
      { title: "Quick installation", text: "Fast, hassle-free setup with minimal disruption to your routine." },
      { title: "Future-ready technology", text: "Built to adapt with evolving energy needs and innovations." },
      { title: "Sustainable energy", text: "Switch to clean, renewable power and reduce your carbon footprint." },
    ],
    pitch: {
      before: "Stop",
      highlight: "overpaying",
      after: "for energy",
      text: "Switch to solar and take control of your electricity costs with a system built for maximum output and real savings.",
      badgeTitle: "Top – Solar Provider",
      badgeText: "In Dorset 2025",
    },
    standards: {
      eyebrow: "Committed to",
      title: "Better standards",
      text: "We don’t compromise on quality. Every component, every partner, and every installation is carefully selected to ensure your solar system performs at its best, lasts longer, and delivers reliable, efficient energy along with real, long-term value you can trust.",
    },
    steps: [
      { title: "Say Hello", text: "Tell us what you’re looking for." },
      { title: "We Do the Math", text: "Smart planning, clear pricing." },
      { title: "We Get to Work", text: "Installed fast, clean and right." },
      { title: "You Save Big", text: "Lower bills start rolling in." },
    ],
  },
];
