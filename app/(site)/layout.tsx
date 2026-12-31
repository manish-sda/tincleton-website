import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { NavProgress, PageTransition } from "@/components/page-transition";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only z-[60] rounded bg-ink p-4 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
      <NavProgress />
      <Header />
      <main id="main"><PageTransition>{children}</PageTransition></main>
      <Footer />
    </>
  );
}
