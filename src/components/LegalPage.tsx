import Script from "next/script";
import NavLight from "@/components/NavLight";
import Footer from "@/components/Footer";

/* Legal page layout (privacy notice, booking terms). */
export default function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="page">
      <NavLight />
      <main className="wrap legal">
        <h1>{title}</h1>
        {children}
      </main>
      <Footer />
      <Script src="/js/site.js" strategy="afterInteractive" />
      <Script src="/js/menu.js" strategy="afterInteractive" />
    </div>
  );
}
