import type { SolidIconName } from "@/components/solid-icons";

export const enquiryTypes = ["Solar installation", "Battery storage", "EV charging", "Repair or maintenance", "Something else"] as const;

export const enquiryIcons: Record<(typeof enquiryTypes)[number], SolidIconName> = {
  "Solar installation": "solarPanel",
  "Battery storage": "batteryFull",
  "EV charging": "car",
  "Repair or maintenance": "wrench",
  "Something else": "dots",
};
