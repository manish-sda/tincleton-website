import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Button } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found | Tincleton Solar", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="wrap grid min-h-[50vh] content-center justify-items-start gap-5 py-20">
        <h1 className="title">Page not found</h1>
        <p>The page may have moved. Try the menu above, or go back to the homepage.</p>
        <Button href="/" bolt={false}>Go to homepage</Button>
      </main>
      <Footer />
    </>
  );
}
