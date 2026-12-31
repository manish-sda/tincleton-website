import type { Metadata } from "next";
import { projectId } from "@/lib/sanity";
import { Studio } from "./studio";

export const metadata: Metadata = { title: "Content editor", robots: { index: false, follow: false } };

export default function StudioPage() {
  if (!projectId) return <p className="p-10">The content editor isn’t connected yet. Add NEXT_PUBLIC_SANITY_PROJECT_ID to the environment variables.</p>;
  return <Studio />;
}
